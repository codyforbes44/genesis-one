import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Genesis One testnet RPC endpoint
const GENESIS_ONE_RPC = Deno.env.get('GENESIS_ONE_RPC_URL') || 'https://rpc.testnet.genesisone.org';

interface JsonRpcRequest {
  jsonrpc: string;
  id: number;
  method: string;
  params?: unknown[];
}

async function queryGenesisNode(method: string, params: unknown[] = []): Promise<unknown> {
  console.log(`Querying Genesis One node: ${method}`, params);
  
  const request: JsonRpcRequest = {
    jsonrpc: '2.0',
    id: 1,
    method,
    params
  };

  const response = await fetch(GENESIS_ONE_RPC, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request)
  });

  if (!response.ok) {
    throw new Error(`RPC request failed: ${response.status}`);
  }

  const data = await response.json();
  
  if (data.error) {
    throw new Error(data.error.message || 'RPC error');
  }

  return data.result;
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { action, params } = await req.json();
    
    console.log('Blockchain query request:', { action, params });

    let result: unknown;

    switch (action) {
      // Genesis One specific endpoints
      case 'getLatestBlock': {
        result = await queryGenesisNode('chain_getHeader');
        break;
      }

      case 'getBlock': {
        const { blockNumber } = params || {};
        result = await queryGenesisNode('chain_getBlockHash', [blockNumber]);
        if (result) {
          const blockData = await queryGenesisNode('chain_getBlock', [result]);
          result = blockData;
        }
        break;
      }

      case 'getBlockByHash': {
        const { hash } = params || {};
        result = await queryGenesisNode('chain_getBlock', [hash]);
        break;
      }

      case 'getRecentBlocks': {
        const { count = 10 } = params || {};
        const header = await queryGenesisNode('chain_getHeader') as { number: string };
        const latestBlockNum = parseInt(header?.number || '0', 16);
        
        const blocks = [];
        for (let i = 0; i < Math.min(count, 20); i++) {
          const blockNum = latestBlockNum - i;
          if (blockNum < 0) break;
          
          try {
            const hash = await queryGenesisNode('chain_getBlockHash', [blockNum]);
            if (hash) {
              const block = await queryGenesisNode('chain_getBlock', [hash]);
              blocks.push({
                number: blockNum,
                hash,
                ...(block as object)
              });
            }
          } catch (e) {
            console.error(`Failed to fetch block ${blockNum}:`, e);
          }
        }
        result = blocks;
        break;
      }

      case 'getTransaction': {
        const { hash } = params || {};
        result = await queryGenesisNode('author_pendingExtrinsics');
        // Try to find in pending or look up by hash
        break;
      }

      case 'getRecentTransactions': {
        const { count = 15 } = params || {};
        // Get recent blocks and extract extrinsics
        const header = await queryGenesisNode('chain_getHeader') as { number: string };
        const latestBlockNum = parseInt(header?.number || '0', 16);
        
        const transactions: unknown[] = [];
        for (let i = 0; i < 5 && transactions.length < count; i++) {
          const blockNum = latestBlockNum - i;
          if (blockNum < 0) break;
          
          try {
            const hash = await queryGenesisNode('chain_getBlockHash', [blockNum]);
            if (hash) {
              const block = await queryGenesisNode('chain_getBlock', [hash]) as {
                block?: { extrinsics?: unknown[] }
              };
              if (block?.block?.extrinsics) {
                for (const ext of block.block.extrinsics) {
                  transactions.push({
                    blockNumber: blockNum,
                    blockHash: hash,
                    extrinsic: ext
                  });
                  if (transactions.length >= count) break;
                }
              }
            }
          } catch (e) {
            console.error(`Failed to fetch transactions from block ${blockNum}:`, e);
          }
        }
        result = transactions;
        break;
      }

      case 'getAccountInfo': {
        const { address } = params || {};
        if (!address) {
          throw new Error('Address is required');
        }
        const accountData = await queryGenesisNode('system_account', [address]);
        result = accountData;
        break;
      }

      case 'getBalance': {
        const { address } = params || {};
        if (!address) {
          throw new Error('Address is required');
        }
        const accountData = await queryGenesisNode('system_account', [address]) as {
          data?: { free?: string; reserved?: string }
        };
        result = {
          free: accountData?.data?.free || '0',
          reserved: accountData?.data?.reserved || '0',
          total: (BigInt(accountData?.data?.free || '0') + BigInt(accountData?.data?.reserved || '0')).toString()
        };
        break;
      }

      case 'getNetworkStats': {
        const [header, chain, peers, health] = await Promise.all([
          queryGenesisNode('chain_getHeader'),
          queryGenesisNode('system_chain'),
          queryGenesisNode('system_peers'),
          queryGenesisNode('system_health')
        ]);
        
        result = {
          latestBlock: header,
          chain,
          peers,
          health
        };
        break;
      }

      case 'getChainInfo': {
        const [chain, name, version, properties] = await Promise.all([
          queryGenesisNode('system_chain'),
          queryGenesisNode('system_name'),
          queryGenesisNode('system_version'),
          queryGenesisNode('system_properties')
        ]);
        
        result = { chain, name, version, properties };
        break;
      }

      case 'getPendingTransactions': {
        result = await queryGenesisNode('author_pendingExtrinsics');
        break;
      }

      // Legacy service support for backward compatibility
      case 'legacyQuery': {
        const { service, endpoint, legacyParams } = params || {};
        
        switch (service) {
          case 'solana': {
            const SOLANA_RPC_URL = Deno.env.get('SOLANA_RPC_URL') || 'https://api.mainnet-beta.solana.com';
            const response = await fetch(SOLANA_RPC_URL, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                jsonrpc: '2.0',
                id: 1,
                method: endpoint,
                params: legacyParams || []
              })
            });
            result = await response.json();
            break;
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
                params: legacyParams || []
              })
            });
            result = await response.json();
            break;
          }

          default:
            throw new Error(`Unsupported legacy service: ${service}`);
        }
        break;
      }

      default:
        return new Response(
          JSON.stringify({ 
            error: 'Unsupported action',
            available: [
              'getLatestBlock', 'getBlock', 'getBlockByHash', 'getRecentBlocks',
              'getTransaction', 'getRecentTransactions', 'getPendingTransactions',
              'getAccountInfo', 'getBalance', 'getNetworkStats', 'getChainInfo',
              'legacyQuery'
            ]
          }),
          { 
            status: 400, 
            headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
          }
        );
    }

    console.log('Query result:', JSON.stringify(result).slice(0, 500));

    return new Response(JSON.stringify({ success: true, data: result }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('Blockchain query error:', error);
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});
