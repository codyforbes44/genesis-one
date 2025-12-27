import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Chain-specific RPC endpoints
const GENESIS_ONE_RPC = Deno.env.get('GENESIS_ONE_RPC_URL') || 'https://rpc.testnet.genesisone.org';
const QUICKNODE_ETH_RPC = Deno.env.get('QUICKNODE_ETH_RPC_URL') || '';
const QUICKNODE_POLYGON_RPC = Deno.env.get('QUICKNODE_POLYGON_RPC_URL') || '';
const QUICKNODE_ARBITRUM_RPC = Deno.env.get('QUICKNODE_ARBITRUM_RPC_URL') || '';
const QUICKNODE_BASE_RPC = Deno.env.get('QUICKNODE_BASE_RPC_URL') || '';
const QUICKNODE_SOLANA_RPC = Deno.env.get('QUICKNODE_SOLANA_RPC_URL') || '';

type ChainType = 'ethereum' | 'genesis' | 'polygon' | 'arbitrum' | 'base' | 'solana';

// Get RPC URL for a chain
function getRpcUrl(chain: ChainType): string {
  switch (chain) {
    case 'ethereum': return QUICKNODE_ETH_RPC;
    case 'polygon': return QUICKNODE_POLYGON_RPC;
    case 'arbitrum': return QUICKNODE_ARBITRUM_RPC;
    case 'base': return QUICKNODE_BASE_RPC;
    case 'solana': return QUICKNODE_SOLANA_RPC;
    case 'genesis': return GENESIS_ONE_RPC;
    default: throw new Error(`Unknown chain: ${chain}`);
  }
}

// Check if chain is EVM-compatible
function isEvmChain(chain: ChainType): boolean {
  return ['ethereum', 'polygon', 'arbitrum', 'base'].includes(chain);
}

interface JsonRpcRequest {
  jsonrpc: string;
  id: number;
  method: string;
  params?: unknown[];
}

// Generic JSON-RPC query function
async function queryRpc(rpcUrl: string, method: string, params: unknown[] = []): Promise<unknown> {
  console.log(`Querying RPC ${rpcUrl.slice(0, 50)}...: ${method}`, params);

  const request: JsonRpcRequest = {
    jsonrpc: '2.0',
    id: 1,
    method,
    params,
  };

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

// EVM chain queries (Ethereum, Polygon, Arbitrum, Base)
async function queryEvmNode(chain: ChainType, method: string, params: unknown[] = []): Promise<unknown> {
  const rpcUrl = getRpcUrl(chain);
  if (!rpcUrl) {
    throw new Error(`RPC URL not configured for ${chain}`);
  }
  return queryRpc(rpcUrl, method, params);
}

// Solana specific queries
async function querySolanaNode(method: string, params: unknown[] = []): Promise<unknown> {
  if (!QUICKNODE_SOLANA_RPC) {
    throw new Error('QUICKNODE_SOLANA_RPC_URL not configured');
  }
  return queryRpc(QUICKNODE_SOLANA_RPC, method, params);
}

// Hex to number conversion
const hexToNumber = (hex: string): number => parseInt(hex, 16);

// Number to hex conversion  
const numberToHex = (num: number): string => '0x' + num.toString(16);

// ============= EVM HANDLERS (works for Ethereum, Polygon, Arbitrum, Base) =============

async function evmGetLatestBlock(chain: ChainType) {
  const blockNumber = await queryEvmNode(chain, 'eth_blockNumber') as string;
  const block = await queryEvmNode(chain, 'eth_getBlockByNumber', [blockNumber, true]);
  return block;
}

async function evmGetBlock(chain: ChainType, blockNumber: number) {
  const block = await queryEvmNode(chain, 'eth_getBlockByNumber', [numberToHex(blockNumber), true]);
  return block;
}

async function evmGetBlockByHash(chain: ChainType, hash: string) {
  const block = await queryEvmNode(chain, 'eth_getBlockByHash', [hash, true]);
  return block;
}

async function evmGetRecentBlocks(chain: ChainType, count: number = 10) {
  const blockNumberHex = await queryEvmNode(chain, 'eth_blockNumber') as string;
  const latestBlockNum = hexToNumber(blockNumberHex);
  
  const blocks = [];
  for (let i = 0; i < Math.min(count, 20); i++) {
    const blockNum = latestBlockNum - i;
    if (blockNum < 0) break;
    
    try {
      const block = await queryEvmNode(chain, 'eth_getBlockByNumber', [numberToHex(blockNum), false]) as {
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
      console.error(`Failed to fetch ${chain} block ${blockNum}:`, e);
    }
  }
  return blocks;
}

async function evmGetTransaction(chain: ChainType, hash: string) {
  const tx = await queryEvmNode(chain, 'eth_getTransactionByHash', [hash]);
  if (tx) {
    const receipt = await queryEvmNode(chain, 'eth_getTransactionReceipt', [hash]);
    return { ...tx as object, receipt };
  }
  return null;
}

async function evmGetRecentTransactions(chain: ChainType, count: number = 15) {
  const blockNumberHex = await queryEvmNode(chain, 'eth_blockNumber') as string;
  const latestBlockNum = hexToNumber(blockNumberHex);
  
  const transactions: unknown[] = [];
  for (let i = 0; i < 5 && transactions.length < count; i++) {
    const blockNum = latestBlockNum - i;
    if (blockNum < 0) break;
    
    try {
      const block = await queryEvmNode(chain, 'eth_getBlockByNumber', [numberToHex(blockNum), true]) as {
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
            value: tx.value,
            gas: hexToNumber(tx.gas),
            gasPrice: tx.gasPrice,
            nonce: hexToNumber(tx.nonce)
          });
          if (transactions.length >= count) break;
        }
      }
    } catch (e) {
      console.error(`Failed to fetch transactions from ${chain} block ${blockNum}:`, e);
    }
  }
  return transactions;
}

async function evmGetBalance(chain: ChainType, address: string) {
  const balance = await queryEvmNode(chain, 'eth_getBalance', [address, 'latest']) as string;
  return {
    wei: balance,
    ether: hexToNumber(balance) / 1e18
  };
}

async function evmGetAddressTransactions(chain: ChainType, address: string, count: number = 10, startBlock?: number) {
  const blockNumberHex = await queryEvmNode(chain, 'eth_blockNumber') as string;
  const latestBlockNum = hexToNumber(blockNumberHex);
  
  const scanStartBlock = startBlock ? startBlock - 1 : latestBlockNum;
  
  const transactions: unknown[] = [];
  let lastBlockScanned = scanStartBlock;
  const blocksToScan = 100;
  
  for (let i = 0; i < blocksToScan && transactions.length < count; i++) {
    const blockNum = scanStartBlock - i;
    if (blockNum < 0) break;
    lastBlockScanned = blockNum;
    
    try {
      const block = await queryEvmNode(chain, 'eth_getBlockByNumber', [numberToHex(blockNum), true]) as {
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
      console.error(`Failed to scan ${chain} block ${blockNum} for address transactions:`, e);
    }
  }
  
  return {
    transactions,
    lastBlockScanned,
    hasMore: lastBlockScanned > 0 && (transactions.length >= count || lastBlockScanned > 0)
  };
}

async function evmGetNetworkStats(chain: ChainType) {
  const [blockNumber, gasPrice, chainId] = await Promise.all([
    queryEvmNode(chain, 'eth_blockNumber'),
    queryEvmNode(chain, 'eth_gasPrice'),
    queryEvmNode(chain, 'eth_chainId')
  ]);
  
  const latestBlock = await queryEvmNode(chain, 'eth_getBlockByNumber', [blockNumber, false]) as {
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

// ============= SOLANA HANDLERS =============

async function solanaGetSlot() {
  const slot = await querySolanaNode('getSlot');
  return slot;
}

async function solanaGetBlock(slot: number) {
  const block = await querySolanaNode('getBlock', [slot, { encoding: 'json', transactionDetails: 'signatures', rewards: false }]);
  return block;
}

async function solanaGetRecentBlocks(count: number = 10) {
  const slot = await querySolanaNode('getSlot') as number;
  
  const blocks = [];
  for (let i = 0; i < Math.min(count, 20); i++) {
    const targetSlot = slot - i;
    if (targetSlot < 0) break;
    
    try {
      const block = await querySolanaNode('getBlock', [targetSlot, { encoding: 'json', transactionDetails: 'signatures', rewards: false }]) as {
        blockhash: string;
        blockTime: number | null;
        parentSlot: number;
        signatures: string[];
      } | null;
      
      if (block) {
        blocks.push({
          slot: targetSlot,
          blockhash: block.blockhash,
          blockTime: block.blockTime,
          parentSlot: block.parentSlot,
          transactions: block.signatures || []
        });
      }
    } catch (e) {
      // Slot might be skipped, continue to next
      console.log(`Slot ${targetSlot} might be skipped:`, e);
    }
  }
  return blocks;
}

async function solanaGetTransaction(signature: string) {
  const tx = await querySolanaNode('getTransaction', [signature, { encoding: 'json', maxSupportedTransactionVersion: 0 }]);
  if (tx) {
    const txData = tx as {
      slot: number;
      blockTime: number | null;
      meta: {
        fee: number;
        preBalances: number[];
        postBalances: number[];
        err: unknown;
      } | null;
    };
    
    return {
      signature,
      slot: txData.slot,
      blockTime: txData.blockTime,
      meta: txData.meta
    };
  }
  return null;
}

async function solanaGetRecentTransactions(count: number = 15) {
  const slot = await querySolanaNode('getSlot') as number;
  
  const transactions: unknown[] = [];
  for (let i = 0; i < 5 && transactions.length < count; i++) {
    const targetSlot = slot - i;
    if (targetSlot < 0) break;
    
    try {
      const block = await querySolanaNode('getBlock', [targetSlot, { encoding: 'json', transactionDetails: 'signatures', rewards: false }]) as {
        blockTime: number | null;
        signatures: string[];
      } | null;
      
      if (block?.signatures) {
        for (const sig of block.signatures) {
          transactions.push({
            signature: sig,
            slot: targetSlot,
            blockTime: block.blockTime,
            meta: null // We don't fetch full tx details for performance
          });
          if (transactions.length >= count) break;
        }
      }
    } catch (e) {
      console.log(`Failed to fetch Solana block ${targetSlot}:`, e);
    }
  }
  return transactions;
}

async function solanaGetBalance(address: string) {
  const balance = await querySolanaNode('getBalance', [address]) as { value: number };
  return {
    lamports: balance.value,
    sol: balance.value / 1e9
  };
}

async function solanaGetNetworkStats() {
  const [slot, epochInfo] = await Promise.all([
    querySolanaNode('getSlot'),
    querySolanaNode('getEpochInfo')
  ]);
  
  const epochData = epochInfo as {
    epoch: number;
    slotIndex: number;
    slotsInEpoch: number;
    absoluteSlot: number;
  };
  
  // Try to get block time for latest slot
  let blockTime: number | null = null;
  try {
    const block = await querySolanaNode('getBlock', [slot as number, { encoding: 'json', transactionDetails: 'none', rewards: false }]) as { blockTime: number | null } | null;
    blockTime = block?.blockTime || null;
  } catch (e) {
    console.log('Could not fetch latest block time');
  }
  
  return {
    slot: slot as number,
    epoch: epochData.epoch,
    slotIndex: epochData.slotIndex,
    slotsInEpoch: epochData.slotsInEpoch,
    blockTime
  };
}

// ============= REQUEST HANDLER =============

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { action, params, chain = 'genesis' } = await req.json() as { action: string; params?: Record<string, unknown>; chain?: ChainType };
    
    console.log('Blockchain query request:', { action, params, chain });

    let result: unknown;

    // Route to appropriate chain handler
    if (isEvmChain(chain)) {
      // EVM handlers (Ethereum, Polygon, Arbitrum, Base)
      switch (action) {
        case 'getLatestBlock':
          result = await evmGetLatestBlock(chain);
          break;
        case 'getBlock':
          result = await evmGetBlock(chain, params?.blockNumber as number);
          break;
        case 'getBlockByHash':
          result = await evmGetBlockByHash(chain, params?.hash as string);
          break;
        case 'getRecentBlocks':
          result = await evmGetRecentBlocks(chain, (params?.count as number) || 10);
          break;
        case 'getTransaction':
          result = await evmGetTransaction(chain, params?.hash as string);
          break;
        case 'getRecentTransactions':
          result = await evmGetRecentTransactions(chain, (params?.count as number) || 15);
          break;
        case 'getBalance':
          if (!params?.address) throw new Error('Address is required');
          result = await evmGetBalance(chain, params.address as string);
          break;
        case 'getAddressTransactions':
          if (!params?.address) throw new Error('Address is required');
          result = await evmGetAddressTransactions(chain, params.address as string, (params?.count as number) || 10, params?.startBlock as number | undefined);
          break;
        case 'getNetworkStats':
          result = await evmGetNetworkStats(chain);
          break;
        default:
          throw new Error(`Unsupported EVM action: ${action}`);
      }
    } else if (chain === 'solana') {
      // Solana handlers
      switch (action) {
        case 'getLatestBlock':
          result = await solanaGetSlot();
          break;
        case 'getBlock':
          result = await solanaGetBlock(params?.blockNumber as number);
          break;
        case 'getRecentBlocks':
          result = await solanaGetRecentBlocks((params?.count as number) || 10);
          break;
        case 'getTransaction':
          result = await solanaGetTransaction(params?.hash as string);
          break;
        case 'getRecentTransactions':
          result = await solanaGetRecentTransactions((params?.count as number) || 15);
          break;
        case 'getBalance':
          if (!params?.address) throw new Error('Address is required');
          result = await solanaGetBalance(params.address as string);
          break;
        case 'getNetworkStats':
          result = await solanaGetNetworkStats();
          break;
        default:
          throw new Error(`Unsupported Solana action: ${action}`);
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
          for (let i = 0; i < Math.min(count as number, 20); i++) {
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
          result = await queryGenesisNode('author_pendingExtrinsics');
          break;
        }

        case 'getRecentTransactions': {
          const { count = 15 } = params || {};
          const header = await queryGenesisNode('chain_getHeader') as { number: string };
          const latestBlockNum = parseInt(header?.number || '0', 16);
          
          const transactions: unknown[] = [];
          for (let i = 0; i < 5 && transactions.length < (count as number); i++) {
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
                    if (transactions.length >= (count as number)) break;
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
          const [header, chainName, peers, health] = await Promise.all([
            queryGenesisNode('chain_getHeader'),
            queryGenesisNode('system_chain'),
            queryGenesisNode('system_peers'),
            queryGenesisNode('system_health')
          ]);
          
          result = {
            latestBlock: header,
            chain: chainName,
            peers,
            health
          };
          break;
        }

        case 'getChainInfo': {
          const [chainName, name, version, properties] = await Promise.all([
            queryGenesisNode('system_chain'),
            queryGenesisNode('system_name'),
            queryGenesisNode('system_version'),
            queryGenesisNode('system_properties')
          ]);
          
          result = { chain: chainName, name, version, properties };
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
