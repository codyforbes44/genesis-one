import { useState, useEffect } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useBlockchainData, Block, Transaction, AddressInfo, ChainType, CHAIN_CONFIGS } from "@/hooks/useBlockchainData";
import { LiveBlockNotifications } from "@/components/explorer/LiveBlockNotifications";
import { BlockCountdown } from "@/components/explorer/BlockCountdown";
import { GasTracker } from "@/components/explorer/GasTracker";
import { 
  Search, Boxes, ArrowRightLeft, Wallet, Clock, Hash, 
  ChevronRight, Copy, ExternalLink, Loader2, Activity,
  Cpu, TrendingUp, ArrowUpRight, ArrowDownRight, RefreshCw,
  AlertCircle, Wifi, WifiOff, Fuel, Link2
} from "lucide-react";

const Explorer = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [addressInfo, setAddressInfo] = useState<AddressInfo | null>(null);
  const [selectedBlock, setSelectedBlock] = useState<Block | null>(null);
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);
  const { toast } = useToast();

  const {
    blocks,
    transactions,
    networkStats,
    isLoading,
    error,
    selectedChain,
    chainConfig,
    setChain,
    refetch,
    searchBlock,
    searchTransaction,
    searchAddress,
    loadMoreTransactions
  } = useBlockchainData(true, 10000);

  const handleLoadMore = async () => {
    if (!addressInfo || isLoadingMore) return;
    
    setIsLoadingMore(true);
    try {
      const updatedInfo = await loadMoreTransactions(addressInfo);
      if (updatedInfo) {
        setAddressInfo(updatedInfo);
      } else {
        toast({
          title: "No more transactions",
          description: "All available transactions have been loaded.",
        });
      }
    } catch (err) {
      toast({
        title: "Failed to load more",
        description: "Could not load additional transactions.",
        variant: "destructive"
      });
    } finally {
      setIsLoadingMore(false);
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    setAddressInfo(null);
    setSelectedBlock(null);
    setSelectedTx(null);

    try {
      const query = searchQuery.trim();
      
      // Determine search type based on chain
      if (selectedChain === 'ethereum') {
        if (query.startsWith('0x') && query.length === 66) {
          // Transaction hash
          const tx = await searchTransaction(query);
          if (tx) {
            setSelectedTx(tx);
          } else {
            throw new Error("Transaction not found");
          }
        } else if (!isNaN(Number(query))) {
          // Block height
          const block = await searchBlock(Number(query));
          if (block) {
            setSelectedBlock(block);
          } else {
            throw new Error("Block not found");
          }
        } else if (query.startsWith('0x') && query.length === 42) {
          // Ethereum address
          const address = await searchAddress(query);
          if (address) {
            setAddressInfo(address);
          } else {
            throw new Error("Address not found");
          }
        } else {
          toast({
            title: "Invalid Query",
            description: "Enter a valid block height, transaction hash (0x...), or address (0x...).",
            variant: "destructive"
          });
        }
      } else {
        // Genesis One search
        if (query.startsWith('0x') && query.length === 66) {
          const tx = await searchTransaction(query);
          if (tx) {
            setSelectedTx(tx);
          } else {
            throw new Error("Transaction not found");
          }
        } else if (!isNaN(Number(query))) {
          const block = await searchBlock(Number(query));
          if (block) {
            setSelectedBlock(block);
          } else {
            throw new Error("Block not found");
          }
        } else if (query.startsWith('5') && query.length >= 40) {
          const address = await searchAddress(query);
          if (address) {
            setAddressInfo(address);
          } else {
            throw new Error("Address not found");
          }
        } else {
          toast({
            title: "Invalid Query",
            description: "Enter a valid block height, transaction hash, or SS58 address.",
            variant: "destructive"
          });
        }
      }
    } catch (err) {
      toast({
        title: "Search Failed",
        description: err instanceof Error ? err.message : "No results found.",
        variant: "destructive"
      });
    } finally {
      setIsSearching(false);
    }
  };

  const handleChainChange = (chain: ChainType) => {
    setChain(chain);
    // Clear search results when switching chains
    setAddressInfo(null);
    setSelectedBlock(null);
    setSelectedTx(null);
    setSearchQuery("");
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: "Copied!", description: "Copied to clipboard." });
  };

  const truncateHash = (hash: string, chars = 8) => {
    return `${hash.slice(0, chars)}...${hash.slice(-chars)}`;
  };

  const formatTime = (date: Date) => {
    const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return date.toLocaleDateString();
  };

  const formatAmount = (amount: number) => {
    if (selectedChain === 'ethereum') {
      return amount < 0.0001 ? '<0.0001' : amount.toFixed(4);
    }
    return amount.toFixed(4);
  };

  // Chain-specific stats
  const getStats = () => {
    if (selectedChain === 'ethereum') {
      return [
        { label: "Latest Block", value: networkStats?.latestBlockHeight?.toLocaleString() || "—", icon: Boxes },
        { label: "Gas Price", value: networkStats?.gasPrice ? `${networkStats.gasPrice.toFixed(1)} Gwei` : "—", icon: Fuel },
        { label: "Avg Block Time", value: networkStats?.avgBlockTime || "—", icon: Clock },
        { label: "Chain ID", value: networkStats?.chainId?.toString() || "—", icon: Link2 }
      ];
    }
    return [
      { label: "Latest Block", value: networkStats?.latestBlockHeight?.toLocaleString() || "—", icon: Boxes },
      { label: "Transactions", value: networkStats?.totalTransactions || "—", icon: ArrowRightLeft },
      { label: "Avg Block Time", value: networkStats?.avgBlockTime || "—", icon: Clock },
      { label: "Network Hashrate", value: networkStats?.networkHashrate || "—", icon: Cpu }
    ];
  };

  const stats = getStats();

  return (
    <MainLayout showParticles>
      <div className="pt-16 pb-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in">
            <Badge className="mb-6 px-6 py-2 bg-primary/10 text-primary border-primary/30">
              <Search className="w-4 h-4 mr-2" />
              MULTI-CHAIN EXPLORER
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Block Explorer
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-6">
              Search blocks, transactions, and addresses across multiple chains
            </p>
            
            {/* Chain Selector */}
            <div className="flex items-center justify-center gap-4 mb-4">
              <Select value={selectedChain} onValueChange={(value) => handleChainChange(value as ChainType)}>
                <SelectTrigger className="w-[200px] bg-card/80 border-primary/30">
                  <SelectValue placeholder="Select chain" />
                </SelectTrigger>
                <SelectContent className="bg-card border-primary/30">
                  <SelectItem value="ethereum">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: CHAIN_CONFIGS.ethereum.color }} />
                      Ethereum Mainnet
                    </div>
                  </SelectItem>
                  <SelectItem value="genesis">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: CHAIN_CONFIGS.genesis.color }} />
                      Genesis One Testnet
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            {/* Connection Status */}
            <div className="flex items-center justify-center gap-2 mt-4">
              <Badge 
                variant="outline" 
                className="bg-card/50"
                style={{ 
                  borderColor: `${chainConfig.color}50`,
                  color: chainConfig.color 
                }}
              >
                <div 
                  className="w-2 h-2 rounded-full mr-2" 
                  style={{ backgroundColor: chainConfig.color }} 
                />
                {chainConfig.name}
              </Badge>
              {error ? (
                <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/30">
                  <WifiOff className="w-3 h-3 mr-1" />
                  Using mock data
                </Badge>
              ) : (
                <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30">
                  <Wifi className="w-3 h-3 mr-1" />
                  {selectedChain === 'ethereum' ? 'Connected via QuickNode' : 'Testnet'}
                </Badge>
              )}
              {networkStats?.isSyncing && (
                <Badge variant="outline" className="bg-secondary/10 text-secondary border-secondary/30">
                  <Loader2 className="w-3 h-3 mr-1 animate-spin" />
                  Syncing...
                </Badge>
              )}
            </div>
          </div>

          {/* Search Bar */}
          <Card className="max-w-4xl mx-auto p-6 mb-12 bg-card/80 backdrop-blur-xl border-2 border-primary/20">
            <div className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder={selectedChain === 'ethereum' 
                    ? "Search by block #, tx hash (0x...), or address (0x...)" 
                    : "Search by block #, tx hash, or SS58 address (5...)"}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  className="pl-12 py-6 text-lg bg-background/50 border-primary/30"
                />
              </div>
              <Button 
                onClick={handleSearch} 
                disabled={isSearching}
                className="px-8 bg-primary hover:bg-primary/90"
              >
                {isSearching ? <Loader2 className="w-5 h-5 animate-spin" /> : "Search"}
              </Button>
            </div>
            <div className="flex flex-wrap gap-2 mt-4 text-sm text-muted-foreground">
              <span>Try:</span>
              <button 
                onClick={() => { setSearchQuery(String(blocks[0]?.height || (selectedChain === 'ethereum' ? 21500000 : 125847))); }}
                className="text-primary hover:underline"
              >
                Block #{blocks[0]?.height || (selectedChain === 'ethereum' ? 21500000 : 125847)}
              </button>
              <span>•</span>
              <button 
                onClick={() => { 
                  const sampleTx = transactions[0]?.hash || (selectedChain === 'ethereum' 
                    ? "0x88df016429689c079f3b2f6ad39fa052532c56795b733da78a91ebe6a713944b"
                    : "0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef");
                  setSearchQuery(sampleTx);
                }}
                className="text-primary hover:underline"
              >
                Sample Transaction
              </button>
              <span>•</span>
              <button 
                onClick={() => { 
                  setSearchQuery(selectedChain === 'ethereum' 
                    ? "0x742d35Cc6634C0532925a3b844Bc9e7595f8fE04" 
                    : "5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY"); 
                }}
                className="text-primary hover:underline"
              >
                Sample Address
              </button>
            </div>
          </Card>

          {/* Search Results */}
          {selectedBlock && (
            <Card className="max-w-4xl mx-auto p-8 mb-12 bg-card/80 backdrop-blur-xl border-2 border-secondary/30">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
                  <Boxes className="w-6 h-6 text-secondary" />
                  Block #{selectedBlock.height.toLocaleString()}
                </h2>
                <Button variant="ghost" size="sm" onClick={() => setSelectedBlock(null)}>
                  Clear
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Hash</span>
                    <div className="flex items-center gap-2">
                      <code className="text-sm">{truncateHash(selectedBlock.hash, 12)}</code>
                      <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={() => copyToClipboard(selectedBlock.hash)}>
                        <Copy className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Timestamp</span>
                    <span>{selectedBlock.timestamp.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Transactions</span>
                    <span>{selectedBlock.txCount}</span>
                  </div>
                  {selectedChain === 'ethereum' && selectedBlock.gasUsed && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Gas Used</span>
                      <span>{selectedBlock.gasUsed.toLocaleString()}</span>
                    </div>
                  )}
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{selectedChain === 'ethereum' ? 'Fee Recipient' : 'Miner'}</span>
                    <code className="text-sm">{truncateHash(selectedBlock.miner, 8)}</code>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Size</span>
                    <span>{(selectedBlock.size / 1000).toFixed(2)} KB</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Reward</span>
                    <span className="text-secondary font-bold">{selectedBlock.reward} {chainConfig.symbol}</span>
                  </div>
                  {selectedChain === 'ethereum' && selectedBlock.baseFeePerGas && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Base Fee</span>
                      <span>{selectedBlock.baseFeePerGas.toFixed(2)} Gwei</span>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          )}

          {selectedTx && (
            <Card className="max-w-4xl mx-auto p-8 mb-12 bg-card/80 backdrop-blur-xl border-2 border-accent/30">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
                  <ArrowRightLeft className="w-6 h-6 text-accent" />
                  Transaction Details
                </h2>
                <Button variant="ghost" size="sm" onClick={() => setSelectedTx(null)}>
                  Clear
                </Button>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Hash</span>
                  <div className="flex items-center gap-2">
                    <code className="text-sm">{truncateHash(selectedTx.hash, 16)}</code>
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={() => copyToClipboard(selectedTx.hash)}>
                      <Copy className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status</span>
                  <Badge className={selectedTx.status === 'confirmed' ? 'bg-primary/10 text-primary' : 'bg-secondary/10 text-secondary'}>
                    {selectedTx.status}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Block</span>
                  <span>#{selectedTx.blockHeight.toLocaleString()}</span>
                </div>
                <div className="p-4 rounded-lg bg-background/50 border border-primary/20">
                  <div className="flex items-center justify-between">
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground mb-1">From</p>
                      <code className="text-xs">{truncateHash(selectedTx.from, 8)}</code>
                    </div>
                    <div className="flex flex-col items-center">
                      <ArrowRightLeft className="w-5 h-5 text-primary mb-1" />
                      <span className="text-lg font-bold text-secondary">{formatAmount(selectedTx.amount)} {chainConfig.symbol}</span>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground mb-1">To</p>
                      <code className="text-xs">{truncateHash(selectedTx.to, 8)}</code>
                    </div>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Fee</span>
                  <span>{selectedTx.fee.toFixed(6)} {chainConfig.symbol}</span>
                </div>
                {selectedChain === 'ethereum' && selectedTx.gasPrice && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Gas Price</span>
                    <span>{selectedTx.gasPrice.toFixed(2)} Gwei</span>
                  </div>
                )}
              </div>
            </Card>
          )}

          {addressInfo && (
            <Card className="max-w-4xl mx-auto p-8 mb-12 bg-card/80 backdrop-blur-xl border-2 border-primary/30">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
                  <Wallet className="w-6 h-6 text-primary" />
                  Address Details
                </h2>
                <Button variant="ghost" size="sm" onClick={() => setAddressInfo(null)}>
                  Clear
                </Button>
              </div>
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-background/50 border border-primary/20">
                  <p className="text-xs text-muted-foreground mb-1">Address</p>
                  <div className="flex items-center gap-2">
                    <code className="text-sm break-all">{addressInfo.address}</code>
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0 flex-shrink-0" onClick={() => copyToClipboard(addressInfo.address)}>
                      <Copy className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-4 rounded-lg bg-secondary/10 border border-secondary/30 text-center">
                    <p className="text-xs text-muted-foreground mb-1">Balance</p>
                    <p className="text-xl font-bold text-secondary">{formatAmount(addressInfo.balance)}</p>
                    <p className="text-xs text-muted-foreground">{chainConfig.symbol}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-primary/10 border border-primary/30 text-center">
                    <p className="text-xs text-muted-foreground mb-1">Transactions</p>
                    <p className="text-xl font-bold text-primary">{addressInfo.txCount}</p>
                    <p className="text-xs text-muted-foreground">Total</p>
                  </div>
                  <div className="p-4 rounded-lg bg-accent/10 border border-accent/30 text-center">
                    <p className="text-xs text-muted-foreground mb-1">First Seen</p>
                    <p className="text-sm font-bold text-accent">{formatTime(addressInfo.firstSeen)}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-muted/10 border border-muted/30 text-center">
                    <p className="text-xs text-muted-foreground mb-1">Last Active</p>
                    <p className="text-sm font-bold text-foreground">{formatTime(addressInfo.lastSeen)}</p>
                  </div>
                </div>
                
                {/* Transaction History */}
                {addressInfo.recentTransactions && addressInfo.recentTransactions.length > 0 && (
                  <div className="mt-6">
                    <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                      <Activity className="w-5 h-5 text-primary" />
                      Recent Transactions
                    </h3>
                    <div className="space-y-2">
                      {addressInfo.recentTransactions.map((tx, i) => (
                        <div 
                          key={tx.hash + i}
                          className="p-4 rounded-lg bg-background/50 border border-primary/10 hover:border-primary/30 transition-colors"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              {tx.type === 'sent' ? (
                                <ArrowUpRight className="w-4 h-4 text-destructive" />
                              ) : (
                                <ArrowDownRight className="w-4 h-4 text-primary" />
                              )}
                              <Badge 
                                variant="outline" 
                                className={tx.type === 'sent' 
                                  ? 'bg-destructive/10 text-destructive border-destructive/30' 
                                  : 'bg-primary/10 text-primary border-primary/30'
                                }
                              >
                                {tx.type === 'sent' ? 'Sent' : 'Received'}
                              </Badge>
                              <span className="text-sm text-muted-foreground">{formatTime(tx.timestamp)}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className={`font-bold ${tx.type === 'sent' ? 'text-destructive' : 'text-primary'}`}>
                                {tx.type === 'sent' ? '-' : '+'}{formatAmount(tx.amount)} {chainConfig.symbol}
                              </span>
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="h-6 w-6 p-0"
                                onClick={() => copyToClipboard(tx.hash)}
                              >
                                <Copy className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <div className="flex items-center gap-4">
                              <span className="text-muted-foreground">
                                Hash: <code className="text-foreground">{truncateHash(tx.hash, 10)}</code>
                              </span>
                              <span className="text-muted-foreground">
                                Block: <span className="text-foreground">#{tx.blockHeight.toLocaleString()}</span>
                              </span>
                            </div>
                            <span className="text-muted-foreground">
                              Fee: {tx.fee.toFixed(6)} {chainConfig.symbol}
                            </span>
                          </div>
                          <div className="mt-2 text-xs text-muted-foreground">
                            {tx.type === 'sent' ? (
                              <span>To: <code className="text-foreground">{truncateHash(tx.to, 10)}</code></span>
                            ) : (
                              <span>From: <code className="text-foreground">{truncateHash(tx.from, 10)}</code></span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    {/* Load More Button */}
                    {addressInfo.hasMore && (
                      <div className="mt-4 text-center">
                        <Button
                          variant="outline"
                          onClick={handleLoadMore}
                          disabled={isLoadingMore}
                          className="border-primary/30 hover:bg-primary/10"
                        >
                          {isLoadingMore ? (
                            <>
                              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                              Loading...
                            </>
                          ) : (
                            <>
                              <ChevronRight className="w-4 h-4 mr-2" />
                              Load More Transactions
                            </>
                          )}
                        </Button>
                      </div>
                    )}
                    
                    {!addressInfo.hasMore && addressInfo.recentTransactions.length > 0 && (
                      <p className="mt-4 text-center text-sm text-muted-foreground">
                        All transactions loaded ({addressInfo.recentTransactions.length} total)
                      </p>
                    )}
                  </div>
                )}
              </div>
            </Card>
          )}

          {/* Network Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-8">
            {stats.map((stat, i) => (
              <Card key={i} className="p-4 bg-card/50 backdrop-blur-sm border-primary/20 text-center">
                <stat.icon className="w-6 h-6 mx-auto mb-2 text-primary" />
                <div className="text-xs text-muted-foreground">{stat.label}</div>
                <div className="text-xl font-bold text-foreground">{isLoading ? "—" : stat.value}</div>
              </Card>
            ))}
          </div>

          {/* Live Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto mb-12">
            <BlockCountdown 
              lastBlockTime={networkStats?.timestamp || null}
              expectedBlockTime={selectedChain === 'ethereum' ? 12 : 6}
              chain={selectedChain}
            />
            <GasTracker 
              gasPrice={networkStats?.gasPrice || null}
              chain={selectedChain}
            />
          </div>

          {/* Live Block Notifications */}
          <LiveBlockNotifications 
            latestBlockNumber={networkStats?.latestBlockHeight || null}
            chain={selectedChain}
          />

          {/* Blocks & Transactions Tabs */}
          <Tabs defaultValue="blocks" className="max-w-6xl mx-auto">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="blocks" className="flex items-center gap-2">
                <Boxes className="w-4 h-4" />
                Recent Blocks
              </TabsTrigger>
              <TabsTrigger value="transactions" className="flex items-center gap-2">
                <ArrowRightLeft className="w-4 h-4" />
                Recent Transactions
              </TabsTrigger>
            </TabsList>

            <TabsContent value="blocks">
              <Card className="bg-card/80 backdrop-blur-xl border-2 border-primary/20 overflow-hidden">
                <div className="p-4 border-b border-primary/20 flex items-center justify-between">
                  <h3 className="font-bold text-foreground flex items-center gap-2">
                    Latest {chainConfig.name} Blocks
                    {networkStats?.peerCount !== undefined && networkStats.peerCount > 0 && (
                      <Badge variant="outline" className="text-xs">
                        {networkStats.peerCount} peers
                      </Badge>
                    )}
                  </h3>
                  <Button variant="ghost" size="sm" className="text-muted-foreground" onClick={refetch}>
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Refresh
                  </Button>
                </div>
                {isLoading ? (
                  <div className="p-12 text-center">
                    <Loader2 className="w-8 h-8 mx-auto animate-spin text-primary" />
                    <p className="mt-4 text-muted-foreground">Loading blocks...</p>
                  </div>
                ) : (
                  <div className="divide-y divide-primary/10">
                    {blocks.map((block) => (
                      <div key={block.height} className="p-4 hover:bg-primary/5 transition-colors">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                              <Boxes className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                              <button 
                                onClick={() => setSelectedBlock(block)}
                                className="font-bold text-primary hover:underline"
                              >
                                #{block.height.toLocaleString()}
                              </button>
                              <p className="text-sm text-muted-foreground">
                                {block.txCount} transactions
                              </p>
                            </div>
                          </div>
                          <div className="text-right hidden md:block">
                            <p className="text-sm text-muted-foreground">
                              {selectedChain === 'ethereum' ? 'Fee Recipient' : 'Miner'}
                            </p>
                            <code className="text-xs">{truncateHash(block.miner, 6)}</code>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-secondary">{block.reward} {chainConfig.symbol}</p>
                            <p className="text-xs text-muted-foreground">{formatTime(block.timestamp)}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            </TabsContent>

            <TabsContent value="transactions">
              <Card className="bg-card/80 backdrop-blur-xl border-2 border-primary/20 overflow-hidden">
                <div className="p-4 border-b border-primary/20 flex items-center justify-between">
                  <h3 className="font-bold text-foreground">Latest {chainConfig.name} Transactions</h3>
                  <Button variant="ghost" size="sm" className="text-muted-foreground" onClick={refetch}>
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Refresh
                  </Button>
                </div>
                {isLoading ? (
                  <div className="p-12 text-center">
                    <Loader2 className="w-8 h-8 mx-auto animate-spin text-primary" />
                    <p className="mt-4 text-muted-foreground">Loading transactions...</p>
                  </div>
                ) : (
                  <div className="divide-y divide-primary/10">
                    {transactions.map((tx, i) => (
                      <div key={i} className="p-4 hover:bg-primary/5 transition-colors">
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex items-center gap-4 min-w-0">
                            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                              tx.status === 'confirmed' ? 'bg-primary/10' : 'bg-secondary/10'
                            }`}>
                              <ArrowRightLeft className={`w-6 h-6 ${
                                tx.status === 'confirmed' ? 'text-primary' : 'text-secondary'
                              }`} />
                            </div>
                            <div className="min-w-0">
                              <button 
                                onClick={() => setSelectedTx(tx)}
                                className="font-mono text-sm text-primary hover:underline truncate block"
                              >
                                {truncateHash(tx.hash, 10)}
                              </button>
                              <p className="text-xs text-muted-foreground">
                                Block #{tx.blockHeight.toLocaleString()}
                              </p>
                            </div>
                          </div>
                          <div className="hidden md:flex items-center gap-2 text-sm">
                            <code className="text-xs">{truncateHash(tx.from, 4)}</code>
                            <ChevronRight className="w-4 h-4 text-muted-foreground" />
                            <code className="text-xs">{truncateHash(tx.to, 4)}</code>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <p className="font-bold text-secondary">{formatAmount(tx.amount)} {chainConfig.symbol}</p>
                            <p className="text-xs text-muted-foreground">{formatTime(tx.timestamp)}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </MainLayout>
  );
};

export default Explorer;
