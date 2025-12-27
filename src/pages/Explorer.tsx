import { useState, useEffect } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { 
  Search, Boxes, ArrowRightLeft, Wallet, Clock, Hash, 
  ChevronRight, Copy, ExternalLink, Loader2, Activity,
  Cpu, TrendingUp, ArrowUpRight, ArrowDownRight, RefreshCw
} from "lucide-react";

interface Block {
  height: number;
  hash: string;
  timestamp: Date;
  txCount: number;
  miner: string;
  size: number;
  reward: number;
}

interface Transaction {
  hash: string;
  blockHeight: number;
  from: string;
  to: string;
  amount: number;
  fee: number;
  timestamp: Date;
  status: 'confirmed' | 'pending';
}

interface AddressInfo {
  address: string;
  balance: number;
  txCount: number;
  firstSeen: Date;
  lastSeen: Date;
}

const Explorer = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [addressInfo, setAddressInfo] = useState<AddressInfo | null>(null);
  const [selectedBlock, setSelectedBlock] = useState<Block | null>(null);
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  // Generate mock data
  const generateMockBlocks = (): Block[] => {
    const baseHeight = 125847;
    return Array.from({ length: 10 }, (_, i) => ({
      height: baseHeight - i,
      hash: `0x${Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('')}`,
      timestamp: new Date(Date.now() - i * 10000),
      txCount: Math.floor(Math.random() * 50) + 1,
      miner: `5${Array.from({ length: 47 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz123456789'[Math.floor(Math.random() * 58)]).join('')}`,
      size: Math.floor(Math.random() * 50000) + 10000,
      reward: 50
    }));
  };

  const generateMockTransactions = (): Transaction[] => {
    return Array.from({ length: 15 }, (_, i) => ({
      hash: `0x${Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('')}`,
      blockHeight: 125847 - Math.floor(Math.random() * 10),
      from: `5${Array.from({ length: 47 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz123456789'[Math.floor(Math.random() * 58)]).join('')}`,
      to: `5${Array.from({ length: 47 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz123456789'[Math.floor(Math.random() * 58)]).join('')}`,
      amount: Math.random() * 1000,
      fee: Math.random() * 0.01,
      timestamp: new Date(Date.now() - i * Math.random() * 60000),
      status: Math.random() > 0.1 ? 'confirmed' : 'pending'
    }));
  };

  useEffect(() => {
    // Simulate loading data
    setTimeout(() => {
      setBlocks(generateMockBlocks());
      setTransactions(generateMockTransactions());
      setIsLoading(false);
    }, 1000);

    // Auto-refresh every 10 seconds
    const interval = setInterval(() => {
      setBlocks(generateMockBlocks());
      setTransactions(generateMockTransactions());
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    setAddressInfo(null);
    setSelectedBlock(null);
    setSelectedTx(null);

    // Simulate search
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Determine search type
    if (searchQuery.startsWith('0x') && searchQuery.length === 66) {
      // Transaction hash
      const mockTx: Transaction = {
        hash: searchQuery,
        blockHeight: 125840,
        from: `5${Array.from({ length: 47 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz123456789'[Math.floor(Math.random() * 58)]).join('')}`,
        to: `5${Array.from({ length: 47 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz123456789'[Math.floor(Math.random() * 58)]).join('')}`,
        amount: 250.5,
        fee: 0.001,
        timestamp: new Date(),
        status: 'confirmed'
      };
      setSelectedTx(mockTx);
    } else if (!isNaN(Number(searchQuery))) {
      // Block height
      const mockBlock: Block = {
        height: Number(searchQuery),
        hash: `0x${Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('')}`,
        timestamp: new Date(),
        txCount: 25,
        miner: `5${Array.from({ length: 47 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz123456789'[Math.floor(Math.random() * 58)]).join('')}`,
        size: 35000,
        reward: 50
      };
      setSelectedBlock(mockBlock);
    } else if (searchQuery.startsWith('5') && searchQuery.length >= 40) {
      // Address
      const mockAddress: AddressInfo = {
        address: searchQuery,
        balance: Math.random() * 10000,
        txCount: Math.floor(Math.random() * 500),
        firstSeen: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
        lastSeen: new Date()
      };
      setAddressInfo(mockAddress);
    } else {
      toast({
        title: "Not Found",
        description: "No results found for your search query.",
        variant: "destructive"
      });
    }

    setIsSearching(false);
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

  const networkStats = [
    { label: "Latest Block", value: blocks[0]?.height.toLocaleString() || "—", icon: Boxes },
    { label: "Transactions", value: "1.2M+", icon: ArrowRightLeft },
    { label: "Avg Block Time", value: "10.2s", icon: Clock },
    { label: "Network Hashrate", value: "125 TH/s", icon: Cpu }
  ];

  return (
    <MainLayout showParticles>
      <div className="pt-16 pb-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in">
            <Badge className="mb-6 px-6 py-2 bg-primary/10 text-primary border-primary/30">
              <Search className="w-4 h-4 mr-2" />
              BLOCK EXPLORER
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Genesis Explorer
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Search blocks, transactions, and addresses on the Genesis One testnet
            </p>
          </div>

          {/* Search Bar */}
          <Card className="max-w-4xl mx-auto p-6 mb-12 bg-card/80 backdrop-blur-xl border-2 border-primary/20">
            <div className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder="Search by block height, tx hash, or address..."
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
                onClick={() => { setSearchQuery("125847"); handleSearch(); }}
                className="text-primary hover:underline"
              >
                Block #125847
              </button>
              <span>•</span>
              <button 
                onClick={() => { setSearchQuery("5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY"); }}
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
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Miner</span>
                    <code className="text-sm">{truncateHash(selectedBlock.miner, 8)}</code>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Size</span>
                    <span>{(selectedBlock.size / 1000).toFixed(2)} KB</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Reward</span>
                    <span className="text-secondary font-bold">{selectedBlock.reward} GEN1</span>
                  </div>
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
                      <span className="text-lg font-bold text-secondary">{selectedTx.amount.toFixed(4)} GEN1</span>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground mb-1">To</p>
                      <code className="text-xs">{truncateHash(selectedTx.to, 8)}</code>
                    </div>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Fee</span>
                  <span>{selectedTx.fee.toFixed(6)} GEN1</span>
                </div>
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
                    <p className="text-xl font-bold text-secondary">{addressInfo.balance.toFixed(4)}</p>
                    <p className="text-xs text-muted-foreground">GEN1</p>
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
              </div>
            </Card>
          )}

          {/* Network Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-12">
            {networkStats.map((stat, i) => (
              <Card key={i} className="p-4 bg-card/50 backdrop-blur-sm border-primary/20 text-center">
                <stat.icon className="w-6 h-6 mx-auto mb-2 text-primary" />
                <div className="text-xs text-muted-foreground">{stat.label}</div>
                <div className="text-xl font-bold text-foreground">{isLoading ? "—" : stat.value}</div>
              </Card>
            ))}
          </div>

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
                  <h3 className="font-bold text-foreground">Latest Blocks</h3>
                  <Button variant="ghost" size="sm" className="text-muted-foreground" onClick={() => setBlocks(generateMockBlocks())}>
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
                            <p className="text-sm text-muted-foreground">Miner</p>
                            <code className="text-xs">{truncateHash(block.miner, 6)}</code>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-secondary">{block.reward} GEN1</p>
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
                  <h3 className="font-bold text-foreground">Latest Transactions</h3>
                  <Button variant="ghost" size="sm" className="text-muted-foreground" onClick={() => setTransactions(generateMockTransactions())}>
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
                                Block #{tx.blockHeight}
                              </p>
                            </div>
                          </div>
                          <div className="hidden md:flex items-center gap-2 text-sm">
                            <code className="text-xs">{truncateHash(tx.from, 4)}</code>
                            <ChevronRight className="w-4 h-4 text-muted-foreground" />
                            <code className="text-xs">{truncateHash(tx.to, 4)}</code>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <p className="font-bold text-secondary">{tx.amount.toFixed(4)} GEN1</p>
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
