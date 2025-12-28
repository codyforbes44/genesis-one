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

// Extract user ID from JWT authorization header
async function extractUserIdFromAuth(authHeader: string | null, supabaseUrl: string, supabaseServiceKey: string): Promise<string | null> {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }

  try {
    const token = authHeader.replace('Bearer ', '');
    const supabaseClient = createClient(supabaseUrl, supabaseServiceKey);
    const { data: { user }, error } = await supabaseClient.auth.getUser(token);
    
    if (error || !user) {
      console.log('Could not extract user from token:', error?.message);
      return null;
    }

    return user.id;
  } catch (error) {
    console.error('Error extracting user from auth:', error);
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
    
    // Try to extract authenticated user from request
    const authHeader = req.headers.get('authorization');
    const userId = await extractUserIdFromAuth(authHeader, supabaseUrl, supabaseServiceKey);
    
    if (!userId) {
      // No authenticated user - return error requiring authentication
      return new Response(
        JSON.stringify({ 
          error: 'Authentication required',
          message: 'You must be logged in to verify a wallet. Please sign in first.',
          verified: false
        }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('Linking wallet verification to user:', userId);
    
    // Check if this wallet is already verified by another user
    const { data: existingVerification } = await supabase
      .from('blockchain_verifications')
      .select('user_id')
      .eq('wallet_address', address.toLowerCase())
      .eq('verified', true)
      .single();

    if (existingVerification && existingVerification.user_id !== userId) {
      return new Response(
        JSON.stringify({ 
          error: 'Wallet already linked',
          message: 'This wallet is already verified by another account.',
          verified: false
        }),
        { status: 409, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }
    
    // Store the verification record with actual user_id
    const { error: verificationError } = await supabase
      .from('blockchain_verifications')
      .upsert({
        wallet_address: address.toLowerCase(),
        signature,
        message,
        verified: true,
        verified_at: new Date().toISOString(),
        user_id: userId
      }, {
        onConflict: 'wallet_address'
      });
    
    if (verificationError) {
      console.error('Failed to store verification:', verificationError);
      return new Response(
        JSON.stringify({ 
          error: 'Failed to store verification',
          details: verificationError.message,
          verified: false
        }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Also update the user's profile with the wallet address
    const { error: profileError } = await supabase
      .from('profiles')
      .update({ wallet_address: address.toLowerCase() })
      .eq('user_id', userId);

    if (profileError) {
      console.log('Could not update profile wallet address:', profileError.message);
      // Continue - verification was successful even if profile update failed
    }
    
    return new Response(
      JSON.stringify({ 
        success: true, 
        verified: true,
        address: address.toLowerCase(),
        user_id: userId,
        message: 'Wallet verified and linked to your account successfully.'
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
