import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { service, endpoint, params } = await req.json();
    
    console.log('Blockchain query request:', { service, endpoint, params });

    // Example implementations for different services
    switch (service) {
      case 'quicknode': {
        const QUICKNODE_URL = Deno.env.get('QUICKNODE_API_KEY');
        if (!QUICKNODE_URL) {
          throw new Error('QuickNode not configured');
        }
        
        const response = await fetch(QUICKNODE_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            jsonrpc: '2.0',
            id: 1,
            method: endpoint,
            params: params || []
          })
        });
        
        const data = await response.json();
        return new Response(JSON.stringify(data), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
      }

      case 'solana': {
        const SOLANA_RPC_URL = Deno.env.get('SOLANA_RPC_URL') || 'https://api.mainnet-beta.solana.com';
        
        const response = await fetch(SOLANA_RPC_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            jsonrpc: '2.0',
            id: 1,
            method: endpoint,
            params: params || []
          })
        });
        
        const data = await response.json();
        return new Response(JSON.stringify(data), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
      }

      case 'ethereum': {
        const ETHEREUM_RPC_URL = Deno.env.get('ETHEREUM_RPC_URL') || 'https://eth.llamarpc.com';
        
        const response = await fetch(ETHEREUM_RPC_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            jsonrpc: '2.0',
            id: 1,
            method: endpoint,
            params: params || []
          })
        });
        
        const data = await response.json();
        return new Response(JSON.stringify(data), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
      }

      case 'dexscreener': {
        const DEXSCREENER_API_KEY = Deno.env.get('DEXSCREENER_API_KEY');
        const headers: Record<string, string> = { 'Content-Type': 'application/json' };
        
        if (DEXSCREENER_API_KEY) {
          headers['Authorization'] = `Bearer ${DEXSCREENER_API_KEY}`;
        }
        
        const response = await fetch(`https://api.dexscreener.com/latest/dex/${endpoint}`, {
          method: 'GET',
          headers
        });
        
        const data = await response.json();
        return new Response(JSON.stringify(data), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
      }

      case 'jupiter': {
        const JUPITER_API_KEY = Deno.env.get('JUPITER_API_KEY');
        const headers: Record<string, string> = { 'Content-Type': 'application/json' };
        
        if (JUPITER_API_KEY) {
          headers['Authorization'] = `Bearer ${JUPITER_API_KEY}`;
        }
        
        const response = await fetch(`https://quote-api.jup.ag/v6/${endpoint}`, {
          method: 'GET',
          headers
        });
        
        const data = await response.json();
        return new Response(JSON.stringify(data), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
      }

      case 'coingecko': {
        const COINGECKO_API_KEY = Deno.env.get('COINGECKO_API_KEY');
        const headers: Record<string, string> = { 'Content-Type': 'application/json' };
        
        if (COINGECKO_API_KEY) {
          headers['x-cg-pro-api-key'] = COINGECKO_API_KEY;
        }
        
        const baseUrl = COINGECKO_API_KEY 
          ? 'https://pro-api.coingecko.com/api/v3'
          : 'https://api.coingecko.com/api/v3';
        
        const response = await fetch(`${baseUrl}/${endpoint}`, {
          method: 'GET',
          headers
        });
        
        const data = await response.json();
        return new Response(JSON.stringify(data), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
      }

      default:
        return new Response(
          JSON.stringify({ 
            error: 'Unsupported service',
            available: ['quicknode', 'solana', 'ethereum', 'dexscreener', 'jupiter', 'coingecko']
          }),
          { 
            status: 400, 
            headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
          }
        );
    }
  } catch (error) {
    console.error('Blockchain query error:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});
