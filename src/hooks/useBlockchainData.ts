import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';

export type ChainType = 'ethereum' | 'genesis' | 'polygon' | 'arbitrum' | 'base' | 'solana';

export interface ChainConfig {
  id: ChainType;
  name: string;
  symbol: string;
  addressPrefix: string;
  addressLength: number;
  explorerUrl?: string;
  color: string;
  isEvm?: boolean;
}

export const CHAIN_CONFIGS: Record<ChainType, ChainConfig> = {
  ethereum: {
    id: 'ethereum',
    name: 'Ethereum',
    symbol: 'ETH',
    addressPrefix: '0x',
    addressLength: 42,
    explorerUrl: 'https://etherscan.io',
    color: '#627EEA',
    isEvm: true
  },
  polygon: {
    id: 'polygon',
    name: 'Polygon',
    symbol: 'MATIC',
    addressPrefix: '0x',
    addressLength: 42,
    explorerUrl: 'https://polygonscan.com',
    color: '#8247E5',
    isEvm: true
  },
  arbitrum: {
    id: 'arbitrum',
    name: 'Arbitrum',
    symbol: 'ETH',
    addressPrefix: '0x',
    addressLength: 42,
    explorerUrl: 'https://arbiscan.io',
    color: '#28A0F0',
    isEvm: true
  },
  base: {
    id: 'base',
    name: 'Base',
    symbol: 'ETH',
    addressPrefix: '0x',
    addressLength: 42,
    explorerUrl: 'https://basescan.org',
    color: '#0052FF',
    isEvm: true
  },
  solana: {
    id: 'solana',
    name: 'Solana',
    symbol: 'SOL',
    addressPrefix: '',
    addressLength: 44,
    explorerUrl: 'https://explorer.solana.com',
    color: '#9945FF',
    isEvm: false
  },
  genesis: {
    id: 'genesis',
    name: 'Genesis One',
    symbol: 'GEN1',
    addressPrefix: '5',
    addressLength: 48,
    explorerUrl: 'https://explorer.genesisone.org',
    color: '#00D4AA',
    isEvm: false
  }
};

export interface Block {
  height: number;
  hash: string;
  timestamp: Date;
  txCount: number;
  miner: string;
  size: number;
  reward: number;
  parentHash?: string;
  gasUsed?: number;
  gasLimit?: number;
  baseFeePerGas?: number;
}

export interface Transaction {
  hash: string;
  blockHeight: number;
  from: string;
  to: string;
  amount: number;
  fee: number;
  timestamp: Date;
  status: 'confirmed' | 'pending';
  gasPrice?: number;
  gas?: number;
}

export interface AddressTransaction {
  hash: string;
  blockHeight: number;
  from: string;
  to: string;
  amount: number;
  fee: number;
  timestamp: Date;
  type: 'sent' | 'received';
}

export interface AddressInfo {
  address: string;
  balance: number;
  txCount: number;
  firstSeen: Date;
  lastSeen: Date;
  recentTransactions: AddressTransaction[];
  hasMore: boolean;
  lastBlockScanned?: number;
}

export interface NetworkStats {
  latestBlockHeight: number;
  totalTransactions: string;
  avgBlockTime: string;
  networkHashrate?: string;
  gasPrice?: number;
  peerCount: number;
  isSyncing: boolean;
  chainId?: number;
  timestamp?: number;
  tps?: number; // For Solana
}

interface UseBlockchainDataReturn {
  blocks: Block[];
  transactions: Transaction[];
  networkStats: NetworkStats | null;
  isLoading: boolean;
  error: string | null;
  selectedChain: ChainType;
  chainConfig: ChainConfig;
  setChain: (chain: ChainType) => void;
  refetch: () => Promise<void>;
  searchBlock: (query: string | number) => Promise<Block | null>;
  searchTransaction: (hash: string) => Promise<Transaction | null>;
  searchAddress: (address: string) => Promise<AddressInfo | null>;
  loadMoreTransactions: (addressInfo: AddressInfo) => Promise<AddressInfo | null>;
}

// Convert hex to number
const hexToNumber = (hex: string | undefined): number => {
  if (!hex) return 0;
  return parseInt(hex.replace('0x', ''), 16);
};

// Wei to Ether conversion
const weiToEther = (wei: string | number): number => {
  const weiNum = typeof wei === 'string' ? hexToNumber(wei) : wei;
  return weiNum / 1e18;
};

// Lamports to SOL conversion
const lamportsToSol = (lamports: number): number => {
  return lamports / 1e9;
};

// Parse EVM block (works for Ethereum, Polygon, Arbitrum, Base)
const parseEvmBlock = (blockData: {
  number: number;
  hash: string;
  timestamp: number;
  txCount: number;
  miner: string;
  size: number;
  gasUsed: number;
  gasLimit: number;
  parentHash: string;
  baseFeePerGas: number | null;
}): Block => {
  return {
    height: blockData.number,
    hash: blockData.hash,
    timestamp: new Date(blockData.timestamp * 1000),
    txCount: blockData.txCount,
    miner: blockData.miner,
    size: blockData.size,
    reward: 2,
    parentHash: blockData.parentHash,
    gasUsed: blockData.gasUsed,
    gasLimit: blockData.gasLimit,
    baseFeePerGas: blockData.baseFeePerGas || undefined
  };
};

// Parse Solana block
const parseSolanaBlock = (blockData: {
  slot: number;
  blockhash: string;
  blockTime: number | null;
  transactions: unknown[];
  parentSlot: number;
}): Block => {
  return {
    height: blockData.slot,
    hash: blockData.blockhash,
    timestamp: blockData.blockTime ? new Date(blockData.blockTime * 1000) : new Date(),
    txCount: blockData.transactions?.length || 0,
    miner: 'Solana Validator',
    size: 0,
    reward: 0,
    parentHash: blockData.parentSlot?.toString()
  };
};

// Parse Genesis One block
const parseGenesisBlock = (blockData: unknown, blockNum: number, hash: string): Block => {
  const block = blockData as {
    block?: {
      header?: {
        parentHash?: string;
        number?: string;
      };
      extrinsics?: unknown[];
    };
  };
  
  return {
    height: blockNum,
    hash: hash as string,
    timestamp: new Date(),
    txCount: block?.block?.extrinsics?.length || 0,
    miner: 'Genesis One Network',
    size: JSON.stringify(block).length,
    reward: 50,
    parentHash: block?.block?.header?.parentHash
  };
};

// Parse EVM transaction (works for Ethereum, Polygon, Arbitrum, Base)
const parseEvmTransaction = (tx: {
  hash: string;
  blockNumber: number;
  timestamp: number;
  from: string;
  to: string | null;
  value: string;
  gas: number;
  gasPrice: string;
}): Transaction => {
  return {
    hash: tx.hash,
    blockHeight: tx.blockNumber,
    from: tx.from,
    to: tx.to || 'Contract Creation',
    amount: weiToEther(tx.value),
    fee: (tx.gas * hexToNumber(tx.gasPrice)) / 1e18,
    timestamp: new Date(tx.timestamp * 1000),
    status: 'confirmed',
    gas: tx.gas,
    gasPrice: hexToNumber(tx.gasPrice) / 1e9
  };
};

// Parse Solana transaction
const parseSolanaTransaction = (tx: {
  signature: string;
  slot: number;
  blockTime: number | null;
  meta: {
    fee: number;
    preBalances: number[];
    postBalances: number[];
  } | null;
}): Transaction => {
  const fee = tx.meta?.fee || 0;
  const preBalance = tx.meta?.preBalances?.[0] || 0;
  const postBalance = tx.meta?.postBalances?.[0] || 0;
  const amount = Math.abs(preBalance - postBalance - fee);
  
  return {
    hash: tx.signature,
    blockHeight: tx.slot,
    from: 'Solana Account',
    to: 'Solana Account',
    amount: lamportsToSol(amount),
    fee: lamportsToSol(fee),
    timestamp: tx.blockTime ? new Date(tx.blockTime * 1000) : new Date(),
    status: 'confirmed'
  };
};

// Track which chains are known to be offline
export const OFFLINE_CHAINS: Set<ChainType> = new Set(['genesis']);

// Check if chain is EVM-compatible
const isEvmChain = (chain: ChainType): boolean => {
  return CHAIN_CONFIGS[chain].isEvm === true;
};

export function useBlockchainData(autoRefresh = true, refreshInterval = 10000): UseBlockchainDataReturn {
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [networkStats, setNetworkStats] = useState<NetworkStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedChain, setSelectedChain] = useState<ChainType>('ethereum');

  const chainConfig = CHAIN_CONFIGS[selectedChain];

  const queryBlockchain = useCallback(async (action: string, params?: Record<string, unknown>) => {
    const { data, error } = await supabase.functions.invoke('blockchain-query', {
      body: { action, params, chain: selectedChain }
    });

    if (error) throw error;
    if (!data?.success) throw new Error(data?.error || 'Query failed');
    
    return data.data;
  }, [selectedChain]);

  const fetchEvmData = useCallback(async () => {
    // Fetch network stats and recent blocks in parallel
    const [statsResult, blocksResult, txResult] = await Promise.allSettled([
      queryBlockchain('getNetworkStats'),
      queryBlockchain('getRecentBlocks', { count: 10 }),
      queryBlockchain('getRecentTransactions', { count: 15 })
    ]);

    // Process network stats
    if (statsResult.status === 'fulfilled' && statsResult.value) {
      const stats = statsResult.value as {
        latestBlockNumber: number;
        gasPriceGwei: number;
        chainId: number;
        timestamp?: number;
      };
      
      setNetworkStats({
        latestBlockHeight: stats.latestBlockNumber,
        totalTransactions: selectedChain === 'ethereum' ? '2.5B+' : '1B+',
        avgBlockTime: selectedChain === 'arbitrum' ? '0.25s' : selectedChain === 'polygon' ? '2s' : '12s',
        gasPrice: stats.gasPriceGwei,
        peerCount: 0,
        isSyncing: false,
        chainId: stats.chainId,
        timestamp: stats.timestamp
      });
    }

    // Process blocks
    if (blocksResult.status === 'fulfilled' && Array.isArray(blocksResult.value)) {
      const parsedBlocks = blocksResult.value.map(parseEvmBlock);
      setBlocks(parsedBlocks);
    }

    // Process transactions
    if (txResult.status === 'fulfilled' && Array.isArray(txResult.value)) {
      const parsedTxs = txResult.value.map(parseEvmTransaction);
      setTransactions(parsedTxs);
    }
  }, [queryBlockchain, selectedChain]);

  const fetchSolanaData = useCallback(async () => {
    const [statsResult, blocksResult, txResult] = await Promise.allSettled([
      queryBlockchain('getNetworkStats'),
      queryBlockchain('getRecentBlocks', { count: 10 }),
      queryBlockchain('getRecentTransactions', { count: 15 })
    ]);

    // Process network stats
    if (statsResult.status === 'fulfilled' && statsResult.value) {
      const stats = statsResult.value as {
        slot: number;
        epoch: number;
        tps?: number;
        blockTime?: number;
      };
      
      setNetworkStats({
        latestBlockHeight: stats.slot,
        totalTransactions: '300B+',
        avgBlockTime: '0.4s',
        peerCount: 0,
        isSyncing: false,
        tps: stats.tps,
        timestamp: stats.blockTime
      });
    }

    // Process blocks (slots)
    if (blocksResult.status === 'fulfilled' && Array.isArray(blocksResult.value)) {
      const parsedBlocks = blocksResult.value.map(parseSolanaBlock);
      setBlocks(parsedBlocks);
    }

    // Process transactions
    if (txResult.status === 'fulfilled' && Array.isArray(txResult.value)) {
      const parsedTxs = txResult.value.map(parseSolanaTransaction);
      setTransactions(parsedTxs);
    }
  }, [queryBlockchain]);

  const fetchGenesisData = useCallback(async () => {
    const [statsResult, blocksResult, txResult] = await Promise.allSettled([
      queryBlockchain('getNetworkStats'),
      queryBlockchain('getRecentBlocks', { count: 10 }),
      queryBlockchain('getRecentTransactions', { count: 15 })
    ]);

    if (statsResult.status === 'fulfilled' && statsResult.value) {
      const stats = statsResult.value as {
        latestBlock?: { number?: string };
        peers?: unknown[];
        health?: { isSyncing?: boolean; peers?: number };
      };
      
      setNetworkStats({
        latestBlockHeight: hexToNumber(stats.latestBlock?.number),
        totalTransactions: '1.2M+',
        avgBlockTime: '10.2s',
        networkHashrate: '125 TH/s',
        peerCount: stats.health?.peers || (stats.peers as unknown[])?.length || 0,
        isSyncing: stats.health?.isSyncing || false,
        timestamp: Math.floor(Date.now() / 1000)
      });
    }

    if (blocksResult.status === 'fulfilled' && Array.isArray(blocksResult.value)) {
      const parsedBlocks = blocksResult.value.map((b: { number: number; hash: string }) => 
        parseGenesisBlock(b, b.number, b.hash)
      );
      setBlocks(parsedBlocks);
    }

    if (txResult.status === 'fulfilled' && Array.isArray(txResult.value)) {
      const parsedTxs: Transaction[] = txResult.value.map((tx: {
        blockNumber: number;
        blockHash: string;
        extrinsic: string;
      }, index: number) => ({
        hash: `0x${tx.extrinsic?.slice(0, 66) || index.toString(16).padStart(64, '0')}`,
        blockHeight: tx.blockNumber,
        from: 'System',
        to: 'System',
        amount: 0,
        fee: 0,
        timestamp: new Date(),
        status: 'confirmed' as const
      }));
      setTransactions(parsedTxs);
    }
  }, [queryBlockchain]);

  const fetchData = useCallback(async () => {
    try {
      setError(null);
      
      if (isEvmChain(selectedChain)) {
        await fetchEvmData();
      } else if (selectedChain === 'solana') {
        await fetchSolanaData();
      } else {
        await fetchGenesisData();
      }

    } catch (err) {
      console.error('Failed to fetch blockchain data:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch data');
      generateMockData();
    } finally {
      setIsLoading(false);
    }
  }, [selectedChain, fetchEvmData, fetchSolanaData, fetchGenesisData]);

  const generateMockData = useCallback(() => {
    const config = CHAIN_CONFIGS[selectedChain];
    const isEvm = isEvmChain(selectedChain);
    const isSolana = selectedChain === 'solana';
    
    const baseHeight = isEvm 
      ? 21500000 + Math.floor(Date.now() / 12000) % 1000 
      : isSolana 
        ? 280000000 + Math.floor(Date.now() / 400) % 1000
        : 125847 + Math.floor(Date.now() / 10000) % 1000;
    
    const mockBlocks: Block[] = Array.from({ length: 10 }, (_, i) => ({
      height: baseHeight - i,
      hash: isSolana
        ? Array.from({ length: 44 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz123456789'[Math.floor(Math.random() * 58)]).join('')
        : `0x${Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('')}`,
      timestamp: new Date(Date.now() - i * (isEvm ? 12000 : isSolana ? 400 : 10000)),
      txCount: Math.floor(Math.random() * (isEvm ? 200 : isSolana ? 2000 : 50)) + 1,
      miner: isEvm 
        ? `0x${Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join('')}`
        : isSolana
          ? 'Solana Validator'
          : `5${Array.from({ length: 47 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz123456789'[Math.floor(Math.random() * 58)]).join('')}`,
      size: Math.floor(Math.random() * (isEvm ? 100000 : 50000)) + 10000,
      reward: isEvm ? 2 : isSolana ? 0 : 50,
      gasUsed: isEvm ? Math.floor(Math.random() * 15000000) : undefined,
      gasLimit: isEvm ? 30000000 : undefined
    }));

    const mockTxs: Transaction[] = Array.from({ length: 15 }, (_, i) => ({
      hash: isSolana
        ? Array.from({ length: 88 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz123456789'[Math.floor(Math.random() * 58)]).join('')
        : `0x${Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('')}`,
      blockHeight: baseHeight - Math.floor(Math.random() * 10),
      from: isEvm
        ? `0x${Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join('')}`
        : isSolana
          ? Array.from({ length: 44 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz123456789'[Math.floor(Math.random() * 58)]).join('')
          : `5${Array.from({ length: 47 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz123456789'[Math.floor(Math.random() * 58)]).join('')}`,
      to: isEvm
        ? `0x${Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join('')}`
        : isSolana
          ? Array.from({ length: 44 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz123456789'[Math.floor(Math.random() * 58)]).join('')
          : `5${Array.from({ length: 47 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz123456789'[Math.floor(Math.random() * 58)]).join('')}`,
      amount: isEvm ? Math.random() * 10 : isSolana ? Math.random() * 100 : Math.random() * 1000,
      fee: isEvm ? Math.random() * 0.01 : isSolana ? Math.random() * 0.001 : Math.random() * 0.001,
      timestamp: new Date(Date.now() - i * Math.random() * 60000),
      status: Math.random() > 0.1 ? 'confirmed' : 'pending'
    }));

    setBlocks(mockBlocks);
    setTransactions(mockTxs);
    setNetworkStats({
      latestBlockHeight: baseHeight,
      totalTransactions: isEvm ? '2.5B+' : isSolana ? '300B+' : '1.2M+',
      avgBlockTime: isEvm ? '12s' : isSolana ? '0.4s' : '10.2s',
      networkHashrate: isEvm || isSolana ? undefined : '125 TH/s',
      gasPrice: isEvm ? Math.floor(Math.random() * 50) + 10 : undefined,
      peerCount: isEvm ? 0 : isSolana ? 0 : 24,
      isSyncing: false,
      chainId: isEvm ? 1 : undefined,
      tps: isSolana ? Math.floor(Math.random() * 3000) + 1000 : undefined
    });
  }, [selectedChain]);

  const setChain = useCallback((chain: ChainType) => {
    setSelectedChain(chain);
    setIsLoading(true);
    setBlocks([]);
    setTransactions([]);
    setNetworkStats(null);
    setError(null);
  }, []);

  const searchBlock = useCallback(async (query: string | number): Promise<Block | null> => {
    try {
      const blockNum = typeof query === 'string' ? parseInt(query) : query;
      const result = await queryBlockchain('getBlock', { blockNumber: blockNum });
      
      if (result) {
        if (isEvmChain(selectedChain)) {
          return parseEvmBlock(result as Parameters<typeof parseEvmBlock>[0]);
        }
        if (selectedChain === 'solana') {
          return parseSolanaBlock(result as Parameters<typeof parseSolanaBlock>[0]);
        }
        return parseGenesisBlock(result, blockNum, (result as { hash?: string }).hash || '');
      }
    } catch (err) {
      console.error('Block search failed:', err);
    }
    
    return null;
  }, [queryBlockchain, selectedChain]);

  const searchTransaction = useCallback(async (hash: string): Promise<Transaction | null> => {
    try {
      const result = await queryBlockchain('getTransaction', { hash });
      if (result) {
        if (isEvmChain(selectedChain)) {
          return parseEvmTransaction(result as Parameters<typeof parseEvmTransaction>[0]);
        }
        if (selectedChain === 'solana') {
          return parseSolanaTransaction(result as Parameters<typeof parseSolanaTransaction>[0]);
        }
        return result as Transaction;
      }
    } catch (err) {
      console.error('Transaction search failed:', err);
    }
    
    return null;
  }, [queryBlockchain, selectedChain]);

  const searchAddress = useCallback(async (address: string): Promise<AddressInfo | null> => {
    try {
      const [balanceResult, txHistoryResult] = await Promise.allSettled([
        queryBlockchain('getBalance', { address }),
        queryBlockchain('getAddressTransactions', { address, count: 10 })
      ]);
      
      const balance = balanceResult.status === 'fulfilled' ? balanceResult.value : null;
      const txHistory = txHistoryResult.status === 'fulfilled' ? txHistoryResult.value : { transactions: [], lastBlockScanned: 0, hasMore: false };
      
      if (balance || txHistory) {
        if (isEvmChain(selectedChain)) {
          const ethBalance = balance as { ether: number } | null;
          const txData = txHistory as { transactions: Array<{
            hash: string;
            blockNumber: number;
            from: string;
            to: string;
            value: string;
            timestamp: number;
            gas: number;
            gasPrice: string;
          }>; lastBlockScanned: number; hasMore: boolean };
          const transactions = txData.transactions || [];
          
          return {
            address,
            balance: ethBalance?.ether || 0,
            txCount: transactions.length,
            firstSeen: transactions.length > 0 ? new Date(transactions[transactions.length - 1]?.timestamp * 1000) : new Date(),
            lastSeen: transactions.length > 0 ? new Date(transactions[0]?.timestamp * 1000) : new Date(),
            recentTransactions: transactions.map(tx => ({
              hash: tx.hash,
              blockHeight: tx.blockNumber,
              from: tx.from,
              to: tx.to || 'Contract',
              amount: parseInt(tx.value, 16) / 1e18,
              fee: (tx.gas * parseInt(tx.gasPrice, 16)) / 1e18,
              timestamp: new Date(tx.timestamp * 1000),
              type: tx.from.toLowerCase() === address.toLowerCase() ? 'sent' as const : 'received' as const
            })),
            hasMore: txData.hasMore,
            lastBlockScanned: txData.lastBlockScanned
          };
        }
        
        if (selectedChain === 'solana') {
          const solBalance = balance as { sol: number } | null;
          return {
            address,
            balance: solBalance?.sol || 0,
            txCount: 0,
            firstSeen: new Date(),
            lastSeen: new Date(),
            recentTransactions: [],
            hasMore: false
          };
        }
        
        const balanceData = balance as { free?: string; total?: string } | null;
        const mockTxs: AddressTransaction[] = Array.from({ length: 5 }, (_, i) => ({
          hash: `0x${Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('')}`,
          blockHeight: 125847 - i * 10,
          from: i % 2 === 0 ? address : `5${Array.from({ length: 47 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz123456789'[Math.floor(Math.random() * 58)]).join('')}`,
          to: i % 2 === 0 ? `5${Array.from({ length: 47 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz123456789'[Math.floor(Math.random() * 58)]).join('')}` : address,
          amount: Math.random() * 100,
          fee: Math.random() * 0.001,
          timestamp: new Date(Date.now() - i * 3600000),
          type: i % 2 === 0 ? 'sent' : 'received'
        }));
        
        return {
          address,
          balance: parseFloat(balanceData?.free || '0') / 1e12,
          txCount: mockTxs.length,
          firstSeen: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
          lastSeen: new Date(),
          recentTransactions: mockTxs,
          hasMore: true,
          lastBlockScanned: 125800
        };
      }
    } catch (err) {
      console.error('Address search failed:', err);
    }
    
    return null;
  }, [queryBlockchain, selectedChain]);

  const loadMoreTransactions = useCallback(async (addressInfo: AddressInfo): Promise<AddressInfo | null> => {
    try {
      const txHistoryResult = await queryBlockchain('getAddressTransactions', { 
        address: addressInfo.address, 
        count: 10,
        startBlock: addressInfo.lastBlockScanned 
      });
      
      if (txHistoryResult) {
        if (isEvmChain(selectedChain)) {
          const txData = txHistoryResult as { transactions: Array<{
            hash: string;
            blockNumber: number;
            from: string;
            to: string;
            value: string;
            timestamp: number;
            gas: number;
            gasPrice: string;
          }>; lastBlockScanned: number; hasMore: boolean };
          const transactions = txData.transactions || [];
          
          const newTxs = transactions.map(tx => ({
            hash: tx.hash,
            blockHeight: tx.blockNumber,
            from: tx.from,
            to: tx.to || 'Contract',
            amount: parseInt(tx.value, 16) / 1e18,
            fee: (tx.gas * parseInt(tx.gasPrice, 16)) / 1e18,
            timestamp: new Date(tx.timestamp * 1000),
            type: tx.from.toLowerCase() === addressInfo.address.toLowerCase() ? 'sent' as const : 'received' as const
          }));
          
          return {
            ...addressInfo,
            txCount: addressInfo.txCount + newTxs.length,
            recentTransactions: [...addressInfo.recentTransactions, ...newTxs],
            hasMore: txData.hasMore,
            lastBlockScanned: txData.lastBlockScanned
          };
        }
        
        // Genesis One mock additional transactions
        const mockTxs: AddressTransaction[] = Array.from({ length: 5 }, (_, i) => ({
          hash: `0x${Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('')}`,
          blockHeight: (addressInfo.lastBlockScanned || 125800) - i * 10,
          from: i % 2 === 0 ? addressInfo.address : `5${Array.from({ length: 47 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz123456789'[Math.floor(Math.random() * 58)]).join('')}`,
          to: i % 2 === 0 ? `5${Array.from({ length: 47 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz123456789'[Math.floor(Math.random() * 58)]).join('')}` : addressInfo.address,
          amount: Math.random() * 100,
          fee: Math.random() * 0.001,
          timestamp: new Date(Date.now() - (addressInfo.recentTransactions.length + i) * 3600000),
          type: i % 2 === 0 ? 'sent' : 'received'
        }));
        
        return {
          ...addressInfo,
          txCount: addressInfo.txCount + mockTxs.length,
          recentTransactions: [...addressInfo.recentTransactions, ...mockTxs],
          hasMore: addressInfo.recentTransactions.length < 20,
          lastBlockScanned: (addressInfo.lastBlockScanned || 125800) - 50
        };
      }
    } catch (err) {
      console.error('Load more transactions failed:', err);
    }
    
    return null;
  }, [queryBlockchain, selectedChain]);

  useEffect(() => {
    fetchData();

    if (autoRefresh) {
      const interval = setInterval(fetchData, refreshInterval);
      return () => clearInterval(interval);
    }
  }, [fetchData, autoRefresh, refreshInterval]);

  return {
    blocks,
    transactions,
    networkStats,
    isLoading,
    error,
    selectedChain,
    chainConfig,
    setChain,
    refetch: fetchData,
    searchBlock,
    searchTransaction,
    searchAddress,
    loadMoreTransactions
  };
}
