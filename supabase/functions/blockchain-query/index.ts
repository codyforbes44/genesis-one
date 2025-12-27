import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Chain-specific RPC endpoints
const GENESIS_ONE_RPC = Deno.env.get('GENESIS_ONE_RPC_URL') || 'https://rpc.testnet.genesisone.org';
const QUICKNODE_ETH_RPC = Deno.env.get('QUICKNODE_ETH_RPC_URL') || '';

type ChainType = 'ethereum' | 'genesis';

interface JsonRpcRequest {
  jsonrpc: string;
  id: number;
  method: string;
  params?: unknown[];
}

// Generic JSON-RPC query function
async function queryRpc(rpcUrl: string, method: string, params: unknown[] = []): Promise<unknown> {
  console.log(`Querying RPC ${rpcUrl}: ${method}`, params);

  const request: JsonRpcRequest = {
    jsonrpc: '2.0',
    id: 1,
    method,
    params,
  };

  // Prevent long hangs that can crash the function runtime
  const controller = new AbortController();
  const timeoutMs = 8000;
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(rpcUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`RPC request failed: ${response.status}`);
    }

    const data = await response.json();

    if (data.error) {
      throw new Error(data.error.message || 'RPC error');
    }

    return data.result;
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      throw new Error(`RPC request timed out after ${timeoutMs}ms`);
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
  }
}

// Genesis One specific queries
async function queryGenesisNode(method: string, params: unknown[] = []): Promise<unknown> {
  return queryRpc(GENESIS_ONE_RPC, method, params);
}

// Ethereum specific queries via QuickNode
async function queryEthereumNode(method: string, params: unknown[] = []): Promise<unknown> {
  if (!QUICKNODE_ETH_RPC) {
    throw new Error('QUICKNODE_ETH_RPC_URL not configured');
  }
  return queryRpc(QUICKNODE_ETH_RPC, method, params);
}

// Hex to number conversion
const hexToNumber = (hex: string): number => parseInt(hex, 16);

// Number to hex conversion  
const numberToHex = (num: number): string => '0x' + num.toString(16);

// ============= ETHEREUM HANDLERS =============

async function ethGetLatestBlock() {
  const blockNumber = await queryEthereumNode('eth_blockNumber') as string;
  const block = await queryEthereumNode('eth_getBlockByNumber', [blockNumber, true]);
  return block;
}

async function ethGetBlock(blockNumber: number) {
  const block = await queryEthereumNode('eth_getBlockByNumber', [numberToHex(blockNumber), true]);
  return block;
}

async function ethGetBlockByHash(hash: string) {
  const block = await queryEthereumNode('eth_getBlockByHash', [hash, true]);
  return block;
}

async function ethGetRecentBlocks(count: number = 10) {
  const blockNumberHex = await queryEthereumNode('eth_blockNumber') as string;
  const latestBlockNum = hexToNumber(blockNumberHex);
  
  const blocks = [];
  for (let i = 0; i < Math.min(count, 20); i++) {
    const blockNum = latestBlockNum - i;
    if (blockNum < 0) break;
    
    try {
      const block = await queryEthereumNode('eth_getBlockByNumber', [numberToHex(blockNum), false]) as {
        number: string;
        hash: string;
        timestamp: string;
        transactions: unknown[];
        miner: string;
        size: string;
        gasUsed: string;
        gasLimit: string;
        parentHash: string;
        baseFeePerGas?: string;
      };
      
      if (block) {
        blocks.push({
          number: hexToNumber(block.number),
          hash: block.hash,
          timestamp: hexToNumber(block.timestamp),
          txCount: block.transactions?.length || 0,
          miner: block.miner,
          size: hexToNumber(block.size),
          gasUsed: hexToNumber(block.gasUsed),
          gasLimit: hexToNumber(block.gasLimit),
          parentHash: block.parentHash,
          baseFeePerGas: block.baseFeePerGas ? hexToNumber(block.baseFeePerGas) : null
        });
      }
    } catch (e) {
      console.error(`Failed to fetch ETH block ${blockNum}:`, e);
    }
  }
  return blocks;
}

async function ethGetTransaction(hash: string) {
  const tx = await queryEthereumNode('eth_getTransactionByHash', [hash]);
  if (tx) {
    const receipt = await queryEthereumNode('eth_getTransactionReceipt', [hash]);
    return { ...tx as object, receipt };
  }
  return null;
}

async function ethGetRecentTransactions(count: number = 15) {
  // Get transactions from recent blocks
  const blockNumberHex = await queryEthereumNode('eth_blockNumber') as string;
  const latestBlockNum = hexToNumber(blockNumberHex);
  
  const transactions: unknown[] = [];
  for (let i = 0; i < 5 && transactions.length < count; i++) {
    const blockNum = latestBlockNum - i;
    if (blockNum < 0) break;
    
    try {
      const block = await queryEthereumNode('eth_getBlockByNumber', [numberToHex(blockNum), true]) as {
        number: string;
        hash: string;
        timestamp: string;
        transactions: Array<{
          hash: string;
          from: string;
          to: string | null;
          value: string;
          gas: string;
          gasPrice: string;
          nonce: string;
        }>;
      };
      
      if (block?.transactions) {
        for (const tx of block.transactions) {
          transactions.push({
            hash: tx.hash,
            blockNumber: hexToNumber(block.number),
            blockHash: block.hash,
            timestamp: hexToNumber(block.timestamp),
            from: tx.from,
            to: tx.to,
            value: tx.value, // in wei
            gas: hexToNumber(tx.gas),
            gasPrice: tx.gasPrice,
            nonce: hexToNumber(tx.nonce)
          });
          if (transactions.length >= count) break;
        }
      }
    } catch (e) {
      console.error(`Failed to fetch transactions from ETH block ${blockNum}:`, e);
    }
  }
  return transactions;
}

async function ethGetBalance(address: string) {
  const balance = await queryEthereumNode('eth_getBalance', [address, 'latest']) as string;
  return {
    wei: balance,
    ether: hexToNumber(balance) / 1e18
  };
}

async function ethGetAddressTransactions(address: string, count: number = 10, startBlock?: number) {
  // For Ethereum, we need to scan recent blocks for transactions involving this address
  // Note: In production, you'd use Etherscan API or a indexer for better performance
  const blockNumberHex = await queryEthereumNode('eth_blockNumber') as string;
  const latestBlockNum = hexToNumber(blockNumberHex);
  
  // Start from provided block or latest
  const scanStartBlock = startBlock ? startBlock - 1 : latestBlockNum;
  
  const transactions: unknown[] = [];
  let lastBlockScanned = scanStartBlock;
  const blocksToScan = 100; // Scan more blocks for pagination
  
  // Scan blocks for transactions (this is a simplified approach)
  for (let i = 0; i < blocksToScan && transactions.length < count; i++) {
    const blockNum = scanStartBlock - i;
    if (blockNum < 0) break;
    lastBlockScanned = blockNum;
    
    try {
      const block = await queryEthereumNode('eth_getBlockByNumber', [numberToHex(blockNum), true]) as {
        number: string;
        timestamp: string;
        transactions: Array<{
          hash: string;
          from: string;
          to: string | null;
          value: string;
          gas: string;
          gasPrice: string;
        }>;
      };
      
      if (block?.transactions) {
        for (const tx of block.transactions) {
          // Check if address is sender or receiver
          if (tx.from?.toLowerCase() === address.toLowerCase() || 
              tx.to?.toLowerCase() === address.toLowerCase()) {
            transactions.push({
              hash: tx.hash,
              blockNumber: hexToNumber(block.number),
              timestamp: hexToNumber(block.timestamp),
              from: tx.from,
              to: tx.to,
              value: tx.value,
              gas: hexToNumber(tx.gas),
              gasPrice: tx.gasPrice
            });
            if (transactions.length >= count) break;
          }
        }
      }
    } catch (e) {
      console.error(`Failed to scan block ${blockNum} for address transactions:`, e);
    }
  }
  
  return {
    transactions,
    lastBlockScanned,
    hasMore: lastBlockScanned > 0 && (transactions.length >= count || lastBlockScanned > 0)
  };
}

async function ethGetNetworkStats() {
  const [blockNumber, gasPrice, chainId] = await Promise.all([
    queryEthereumNode('eth_blockNumber'),
    queryEthereumNode('eth_gasPrice'),
    queryEthereumNode('eth_chainId')
  ]);
  
  // Get latest block for additional info
  const latestBlock = await queryEthereumNode('eth_getBlockByNumber', [blockNumber, false]) as {
    timestamp: string;
    gasUsed: string;
    gasLimit: string;
    baseFeePerGas?: string;
  };
  
  return {
    latestBlockNumber: hexToNumber(blockNumber as string),
    gasPrice: hexToNumber(gasPrice as string),
    gasPriceGwei: hexToNumber(gasPrice as string) / 1e9,
    chainId: hexToNumber(chainId as string),
    timestamp: hexToNumber(latestBlock.timestamp),
    gasUsed: hexToNumber(latestBlock.gasUsed),
    gasLimit: hexToNumber(latestBlock.gasLimit),
    baseFeePerGas: latestBlock.baseFeePerGas ? hexToNumber(latestBlock.baseFeePerGas) / 1e9 : null
  };
}

// ============= REQUEST HANDLER =============

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { action, params, chain = 'genesis' } = await req.json();
    
    console.log('Blockchain query request:', { action, params, chain });

    let result: unknown;

    // Route to appropriate chain handler
    if (chain === 'ethereum') {
      // Ethereum handlers
      switch (action) {
        case 'getLatestBlock':
          result = await ethGetLatestBlock();
          break;
        case 'getBlock':
          result = await ethGetBlock(params?.blockNumber);
          break;
        case 'getBlockByHash':
          result = await ethGetBlockByHash(params?.hash);
          break;
        case 'getRecentBlocks':
          result = await ethGetRecentBlocks(params?.count || 10);
          break;
        case 'getTransaction':
          result = await ethGetTransaction(params?.hash);
          break;
        case 'getRecentTransactions':
          result = await ethGetRecentTransactions(params?.count || 15);
          break;
        case 'getBalance':
          if (!params?.address) throw new Error('Address is required');
          result = await ethGetBalance(params.address);
          break;
        case 'getAddressTransactions':
          if (!params?.address) throw new Error('Address is required');
          result = await ethGetAddressTransactions(params.address, params?.count || 10, params?.startBlock);
          break;
        case 'getNetworkStats':
          result = await ethGetNetworkStats();
          break;
        default:
          throw new Error(`Unsupported Ethereum action: ${action}`);
      }
    } else {
      // Genesis One handlers (existing logic)
      switch (action) {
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
          break;
        }

        case 'getRecentTransactions': {
          const { count = 15 } = params || {};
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
          if (!address) throw new Error('Address is required');
          const accountData = await queryGenesisNode('system_account', [address]);
          result = accountData;
          break;
        }

        case 'getBalance': {
          const { address } = params || {};
          if (!address) throw new Error('Address is required');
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

        default:
          return new Response(
            JSON.stringify({ 
              error: 'Unsupported action',
              available: [
                'getLatestBlock', 'getBlock', 'getBlockByHash', 'getRecentBlocks',
                'getTransaction', 'getRecentTransactions', 'getPendingTransactions',
                'getAccountInfo', 'getBalance', 'getNetworkStats', 'getChainInfo'
              ]
            }),
            { 
              status: 400, 
              headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
            }
          );
      }
    }

    console.log('Query result:', JSON.stringify(result).slice(0, 500));

    return new Response(JSON.stringify({ success: true, data: result, chain }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('Blockchain query error:', error);

    // IMPORTANT: return 200 so the client can handle "offline" gracefully (instead of hard-failing on 500)
    return new Response(
      JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
