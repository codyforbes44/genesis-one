import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { useBlockchainData, Block, Transaction, AddressInfo, ChainType } from "@/hooks/useBlockchainData";
import { LiveBlockNotifications } from "@/components/explorer/LiveBlockNotifications";
import { BlockCountdown } from "@/components/explorer/BlockCountdown";
import { GasTracker } from "@/components/explorer/GasTracker";
import { ChainSelector } from "@/components/explorer/ChainSelector";
import { NetworkLatencyIndicator } from "@/components/explorer/NetworkLatencyIndicator";
import { ExplorerSearchBar } from "@/components/explorer/ExplorerSearchBar";
import { SEO, webPageSchema } from "@/components/SEO";
import { BlockDetails } from "@/components/explorer/BlockDetails";
import { TransactionDetails } from "@/components/explorer/TransactionDetails";
import { AddressDetails } from "@/components/explorer/AddressDetails";
import { NetworkStatsGrid } from "@/components/explorer/NetworkStatsGrid";
import { 
  Search, Boxes, ArrowRightLeft, 
  ChevronRight, Loader2, RefreshCw
} from "lucide-react";

const Explorer = () => {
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

  const handleSearch = async (query: string) => {
    setAddressInfo(null);
    setSelectedBlock(null);
    setSelectedTx(null);

    try {
      if (selectedChain === 'ethereum') {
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
        } else if (query.startsWith('0x') && query.length === 42) {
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
    }
  };

  const handleChainChange = (chain: ChainType) => {
    setChain(chain);
    setAddressInfo(null);
    setSelectedBlock(null);
    setSelectedTx(null);
  };

  const handleLoadMore = async () => {
    if (!addressInfo) return null;
    return await loadMoreTransactions(addressInfo);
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

  return (
    <MainLayout showParticles>
      <SEO
        title="Block Explorer — Multi-Chain Search"
        description="Search blocks, transactions, and addresses across Ethereum, Genesis One, and other chains. Real-time network stats and gas tracking."
        keywords="block explorer, blockchain search, transaction tracker, ethereum explorer, multi-chain"
        canonicalUrl="https://genesis-one.io/explorer"
        structuredData={webPageSchema("Block Explorer", "Multi-chain blockchain explorer", "https://genesis-one.io/explorer")}
      />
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
            
            <ChainSelector
              selectedChain={selectedChain}
              onChainChange={handleChainChange}
              isLoading={isLoading}
              error={error}
              networkHealth={{
                isConnected: !error,
                isSyncing: networkStats?.isSyncing ?? false,
                latestBlock: networkStats?.latestBlockHeight,
                blockTime: networkStats?.avgBlockTime,
                lastUpdate: new Date()
              }}
            />
          </div>

          {/* Search Bar */}
          <ExplorerSearchBar
            selectedChain={selectedChain}
            blocks={blocks}
            transactions={transactions}
            onSearch={handleSearch}
          />

          {/* Search Results */}
          {selectedBlock && (
            <BlockDetails
              block={selectedBlock}
              selectedChain={selectedChain}
              chainConfig={chainConfig}
              onClear={() => setSelectedBlock(null)}
            />
          )}

          {selectedTx && (
            <TransactionDetails
              transaction={selectedTx}
              selectedChain={selectedChain}
              chainConfig={chainConfig}
              onClear={() => setSelectedTx(null)}
            />
          )}

          {addressInfo && (
            <AddressDetails
              addressInfo={addressInfo}
              selectedChain={selectedChain}
              chainConfig={chainConfig}
              onClear={() => setAddressInfo(null)}
              onLoadMore={handleLoadMore}
            />
          )}

          {/* Network Stats */}
          <NetworkStatsGrid
            selectedChain={selectedChain}
            networkStats={networkStats}
            isLoading={isLoading}
          />

          {/* Live Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-6xl mx-auto mb-12">
            <BlockCountdown 
              lastBlockTime={networkStats?.timestamp || null}
              expectedBlockTime={selectedChain === 'ethereum' ? 12 : 6}
              chain={selectedChain}
              chainColor={chainConfig.color}
            />
            <GasTracker 
              gasPrice={networkStats?.gasPrice || null}
              chain={selectedChain}
            />
            <NetworkLatencyIndicator 
              selectedChain={selectedChain}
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