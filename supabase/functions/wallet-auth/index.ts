import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Ethereum signature verification using ecrecover
async function verifySignature(message: string, signature: string, expectedAddress: string): Promise<boolean> {
  try {
    // Import ethers for signature verification
    const { ethers } = await import('https://esm.sh/ethers@6.13.4');
    
    // Recover the address from the signature
    const recoveredAddress = ethers.verifyMessage(message, signature);
    
    console.log('Expected address:', expectedAddress);
    console.log('Recovered address:', recoveredAddress);
    
    return recoveredAddress.toLowerCase() === expectedAddress.toLowerCase();
  } catch (error) {
    console.error('Signature verification error:', error);
    return false;
  }
}

// Parse the authentication message to extract timestamp
function parseAuthMessage(message: string): { wallet: string; timestamp: number } | null {
  try {
    const walletMatch = message.match(/Wallet:\s*(0x[a-fA-F0-9]{40})/);
    const timestampMatch = message.match(/Timestamp:\s*(\d+)/);
    
    if (!walletMatch || !timestampMatch) {
      return null;
    }
    
    return {
      wallet: walletMatch[1],
      timestamp: parseInt(timestampMatch[1], 10)
    };
  } catch {
    return null;
  }
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { message, signature, address } = await req.json();
    
    console.log('Wallet auth request:', { address, messageLength: message?.length });
    
    // Validate input
    if (!message || !signature || !address) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields: message, signature, address' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }
    
    // Validate address format
    if (!/^0x[a-fA-F0-9]{40}$/.test(address)) {
      return new Response(
        JSON.stringify({ error: 'Invalid Ethereum address format' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }
    
    // Parse and validate message
    const parsedMessage = parseAuthMessage(message);
    if (!parsedMessage) {
      return new Response(
        JSON.stringify({ error: 'Invalid authentication message format' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }
    
    // Check timestamp is within 5 minutes
    const now = Date.now();
    const messageAge = now - parsedMessage.timestamp;
    const maxAge = 5 * 60 * 1000; // 5 minutes
    
    if (messageAge > maxAge) {
      return new Response(
        JSON.stringify({ error: 'Authentication message expired. Please try again.' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }
    
    // Verify the wallet address matches the message
    if (parsedMessage.wallet.toLowerCase() !== address.toLowerCase()) {
      return new Response(
        JSON.stringify({ error: 'Address mismatch in message' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }
    
    // Verify the signature
    const isValid = await verifySignature(message, signature, address);
    
    if (!isValid) {
      return new Response(
        JSON.stringify({ error: 'Invalid signature' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }
    
    console.log('Signature verified successfully for address:', address);
    
    // Create Supabase admin client
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);
    
    // Store the verification record
    const { error: verificationError } = await supabase
      .from('blockchain_verifications')
      .insert({
        wallet_address: address.toLowerCase(),
        signature,
        message,
        verified: true,
        verified_at: new Date().toISOString(),
        user_id: '00000000-0000-0000-0000-000000000000' // Placeholder - will be updated when linked to user
      });
    
    if (verificationError) {
      console.error('Failed to store verification:', verificationError);
      // Continue anyway - verification was successful
    }
    
    return new Response(
      JSON.stringify({ 
        success: true, 
        verified: true,
        address: address.toLowerCase(),
        message: 'Wallet verified successfully. You can now link this wallet to your account.'
      }),
      { 
        status: 200, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
    
  } catch (error: unknown) {
    console.error('Wallet auth error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return new Response(
      JSON.stringify({ error: 'Internal server error', details: errorMessage }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
