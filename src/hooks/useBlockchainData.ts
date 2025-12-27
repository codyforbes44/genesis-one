import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';

export type ChainType = 'ethereum' | 'genesis';

export interface ChainConfig {
  id: ChainType;
  name: string;
  symbol: string;
  addressPrefix: string;
  addressLength: number;
  explorerUrl?: string;
  color: string;
}

export const CHAIN_CONFIGS: Record<ChainType, ChainConfig> = {
  ethereum: {
    id: 'ethereum',
    name: 'Ethereum',
    symbol: 'ETH',
    addressPrefix: '0x',
    addressLength: 42,
    explorerUrl: 'https://etherscan.io',
    color: '#627EEA'
  },
  genesis: {
    id: 'genesis',
    name: 'Genesis One',
    symbol: 'GEN1',
    addressPrefix: '5',
    addressLength: 48,
    explorerUrl: 'https://explorer.genesisone.org',
    color: '#00D4AA'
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
  timestamp?: number; // Latest block timestamp in seconds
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

// Parse Ethereum block
const parseEthBlock = (blockData: {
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
    reward: 2, // Approximate ETH block reward post-merge
    parentHash: blockData.parentHash,
    gasUsed: blockData.gasUsed,
    gasLimit: blockData.gasLimit,
    baseFeePerGas: blockData.baseFeePerGas || undefined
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

// Parse Ethereum transaction
const parseEthTransaction = (tx: {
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
    gasPrice: hexToNumber(tx.gasPrice) / 1e9 // in Gwei
  };
};

// Track which chains are known to be offline
export const OFFLINE_CHAINS: Set<ChainType> = new Set(['genesis']);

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

  const fetchEthereumData = useCallback(async () => {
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
        totalTransactions: '2.5B+',
        avgBlockTime: '12s',
        gasPrice: stats.gasPriceGwei,
        peerCount: 0, // Not available via standard RPC
        isSyncing: false,
        chainId: stats.chainId,
        timestamp: stats.timestamp
      });
    }

    // Process blocks
    if (blocksResult.status === 'fulfilled' && Array.isArray(blocksResult.value)) {
      const parsedBlocks = blocksResult.value.map(parseEthBlock);
      setBlocks(parsedBlocks);
    }

    // Process transactions
    if (txResult.status === 'fulfilled' && Array.isArray(txResult.value)) {
      const parsedTxs = txResult.value.map(parseEthTransaction);
      setTransactions(parsedTxs);
    }
  }, [queryBlockchain]);

  const fetchGenesisData = useCallback(async () => {
    // Fetch network stats and recent blocks in parallel
    const [statsResult, blocksResult, txResult] = await Promise.allSettled([
      queryBlockchain('getNetworkStats'),
      queryBlockchain('getRecentBlocks', { count: 10 }),
      queryBlockchain('getRecentTransactions', { count: 15 })
    ]);

    // Process network stats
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
        timestamp: Math.floor(Date.now() / 1000) // Current time as fallback for Genesis
      });
    }

    // Process blocks
    if (blocksResult.status === 'fulfilled' && Array.isArray(blocksResult.value)) {
      const parsedBlocks = blocksResult.value.map((b: { number: number; hash: string }) => 
        parseGenesisBlock(b, b.number, b.hash)
      );
      setBlocks(parsedBlocks);
    }

    // Process transactions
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
      
      if (selectedChain === 'ethereum') {
        await fetchEthereumData();
      } else {
        await fetchGenesisData();
      }

    } catch (err) {
      console.error('Failed to fetch blockchain data:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch data');
      
      // Fall back to mock data on error
      generateMockData();
    } finally {
      setIsLoading(false);
    }
  }, [selectedChain, fetchEthereumData, fetchGenesisData]);

  const generateMockData = useCallback(() => {
    const isEth = selectedChain === 'ethereum';
    const baseHeight = isEth ? 21500000 + Math.floor(Date.now() / 12000) % 1000 : 125847 + Math.floor(Date.now() / 10000) % 1000;
    
    const mockBlocks: Block[] = Array.from({ length: 10 }, (_, i) => ({
      height: baseHeight - i,
      hash: `0x${Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('')}`,
      timestamp: new Date(Date.now() - i * (isEth ? 12000 : 10000)),
      txCount: Math.floor(Math.random() * (isEth ? 200 : 50)) + 1,
      miner: isEth 
        ? `0x${Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join('')}`
        : `5${Array.from({ length: 47 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz123456789'[Math.floor(Math.random() * 58)]).join('')}`,
      size: Math.floor(Math.random() * (isEth ? 100000 : 50000)) + 10000,
      reward: isEth ? 2 : 50,
      gasUsed: isEth ? Math.floor(Math.random() * 15000000) : undefined,
      gasLimit: isEth ? 30000000 : undefined
    }));

    const mockTxs: Transaction[] = Array.from({ length: 15 }, (_, i) => ({
      hash: `0x${Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('')}`,
      blockHeight: baseHeight - Math.floor(Math.random() * 10),
      from: isEth
        ? `0x${Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join('')}`
        : `5${Array.from({ length: 47 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz123456789'[Math.floor(Math.random() * 58)]).join('')}`,
      to: isEth
        ? `0x${Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join('')}`
        : `5${Array.from({ length: 47 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz123456789'[Math.floor(Math.random() * 58)]).join('')}`,
      amount: isEth ? Math.random() * 10 : Math.random() * 1000,
      fee: isEth ? Math.random() * 0.01 : Math.random() * 0.001,
      timestamp: new Date(Date.now() - i * Math.random() * 60000),
      status: Math.random() > 0.1 ? 'confirmed' : 'pending'
    }));

    setBlocks(mockBlocks);
    setTransactions(mockTxs);
    setNetworkStats({
      latestBlockHeight: baseHeight,
      totalTransactions: isEth ? '2.5B+' : '1.2M+',
      avgBlockTime: isEth ? '12s' : '10.2s',
      networkHashrate: isEth ? undefined : '125 TH/s',
      gasPrice: isEth ? Math.floor(Math.random() * 50) + 10 : undefined,
      peerCount: isEth ? 0 : 24,
      isSyncing: false,
      chainId: isEth ? 1 : undefined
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
        if (selectedChain === 'ethereum') {
          return parseEthBlock(result as Parameters<typeof parseEthBlock>[0]);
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
        if (selectedChain === 'ethereum') {
          return parseEthTransaction(result as Parameters<typeof parseEthTransaction>[0]);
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
      // Fetch balance and transaction history in parallel
      const [balanceResult, txHistoryResult] = await Promise.allSettled([
        queryBlockchain('getBalance', { address }),
        queryBlockchain('getAddressTransactions', { address, count: 10 })
      ]);
      
      const balance = balanceResult.status === 'fulfilled' ? balanceResult.value : null;
      const txHistory = txHistoryResult.status === 'fulfilled' ? txHistoryResult.value : { transactions: [], lastBlockScanned: 0, hasMore: false };
      
      if (balance || txHistory) {
        if (selectedChain === 'ethereum') {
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
        
        const balanceData = balance as { free?: string; total?: string } | null;
        // For Genesis One, generate mock transaction history for now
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
        if (selectedChain === 'ethereum') {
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
