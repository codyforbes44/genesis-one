import { useState, useEffect, useCallback, useMemo } from "react";
import { FileText, Shield, Cpu, Coins, Users, Calendar, AlertTriangle, Code, ChevronDown, ChevronUp, ExternalLink } from "lucide-react";
import { BlockchainHeader } from "@/components/blockchain/BlockchainHeader";
import { BlockchainFooter } from "@/components/blockchain/BlockchainFooter";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { TokenomicsCharts } from "@/components/blockchain/TokenomicsCharts";
import { ReadingProgress } from "@/components/blockchain/ReadingProgress";
import { ScrollToTop } from "@/components/blockchain/ScrollToTop";
import { MobileTOC } from "@/components/blockchain/MobileTOC";
import { SEO, blockchainSchema } from "@/components/SEO";

const tableOfContents = [
  { id: "abstract", label: "1. Abstract", icon: FileText },
  { id: "problem", label: "2. Problem Statement", icon: AlertTriangle },
  { id: "solution", label: "3. Solution: Technology", icon: Cpu },
  { id: "tokenomics", label: "4. Tokenomics", icon: Coins },
  { id: "governance", label: "5. Governance", icon: Users },
  { id: "roadmap", label: "6. Roadmap", icon: Calendar },
  { id: "risks", label: "7. Risks & Disclaimers", icon: Shield },
  { id: "appendix-a", label: "Appendix A: Chain Spec", icon: Code },
  { id: "appendix-b", label: "Appendix B: Runtime", icon: Code },
];

const halvingData = [
  { halving: 0, reward: "50.0", blocks: "210,000", years: "0.07", epochSupply: "10,500,000", cumulative: "10,500,000" },
  { halving: 1, reward: "25.0", blocks: "210,000", years: "0.07", epochSupply: "5,250,000", cumulative: "15,750,000" },
  { halving: 2, reward: "12.5", blocks: "210,000", years: "0.07", epochSupply: "2,625,000", cumulative: "18,375,000" },
  { halving: 3, reward: "6.25", blocks: "210,000", years: "0.07", epochSupply: "1,312,500", cumulative: "19,687,500" },
  { halving: 4, reward: "3.125", blocks: "210,000", years: "0.07", epochSupply: "656,250", cumulative: "20,343,750" },
  { halving: 5, reward: "1.5625", blocks: "210,000", years: "0.07", epochSupply: "328,125", cumulative: "20,671,875" },
  { halving: 6, reward: "0.78125", blocks: "210,000", years: "0.07", epochSupply: "164,062.5", cumulative: "20,835,937.5" },
  { halving: 7, reward: "0.390625", blocks: "210,000", years: "0.07", epochSupply: "82,031.25", cumulative: "20,917,968.75" },
  { halving: 8, reward: "0.1953125", blocks: "210,000", years: "0.07", epochSupply: "41,015.625", cumulative: "20,958,984.375" },
  { halving: 9, reward: "0.09765625", blocks: "210,000", years: "0.07", epochSupply: "20,507.8125", cumulative: "20,979,492.1875" },
  { halving: 10, reward: "0.048828125", blocks: "210,000", years: "0.07", epochSupply: "10,253.90625", cumulative: "20,989,746.09375" },
];

const chainSpecCode = `use sp_core::{sr25519, Pair, Public};
use sp_runtime::traits::{IdentifyAccount, Verify};
use genesis_one_runtime::{
  AccountId, AuraConfig, BalancesConfig, GrandpaConfig, RuntimeGenesisConfig, SudoConfig, SystemConfig,
  WASM_BINARY,
};
use sc_service::ChainType;
use sp_consensus_aura::sr25519::AuthorityId as AuraId;
use sp_finality_grandpa::AuthorityId as GrandpaId;

type AccountPublic = <Signature as Verify>::Signer;

pub fn get_from_seed<TPublic: Public>(seed: &str) -> <TPublic::Pair as Pair>::Public {
  TPublic::Pair::from_string(&format!("//{}", seed), None)
    .expect("static values are valid; qed")
    .public()
}

pub fn get_account_id_from_seed<TPublic: Public>(seed: &str) -> AccountId
where
  AccountPublic: From<<TPublic::Pair as Pair>::Public>,
{
  AccountPublic::from(get_from_seed::<TPublic>(seed)).into_account()
}

pub fn authority_keys_from_seed(s: &str) -> (AuraId, GrandpaId) {
  (
    get_from_seed::<AuraId>(s),
    get_from_seed::<GrandpaId>(s),
  )
}

pub fn development_config() -> Result<ChainSpec, String> {
  let wasm_binary = WASM_BINARY.ok_or_else(|| "Development wasm not available".to_string())?;

  Ok(ChainSpec::from_genesis(
    "Development",
    "dev",
    ChainType::Development,
    move || genesis(
      wasm_binary,
      vec![authority_keys_from_seed("Alice")],
      None,
      vec![],
      true,
    ),
    vec![],
    None,
    None,
    None,
    None,
    None,
  ))
}

pub fn local_testnet_config() -> Result<ChainSpec, String> {
  let wasm_binary = WASM_BINARY.ok_or_else(|| "Development wasm not available".to_string())?;

  Ok(ChainSpec::from_genesis(
    "Local Testnet",
    "local_testnet",
    ChainType::Local,
    move || genesis(
      wasm_binary,
      vec![
        authority_keys_from_seed("Alice"),
        authority_keys_from_seed("Bob"),
      ],
      None,
      vec![],
      true,
    ),
    vec![],
    None,
    None,
    None,
    None,
    None,
  ))
}

fn genesis(
  wasm_binary: &[u8],
  initial_authorities: Vec<(AuraId, GrandpaId)>,
  root_key: Option<AccountId>,
  endowed_accounts: Vec<AccountId>,
  _enable_println: bool,
) -> RuntimeGenesisConfig {
  RuntimeGenesisConfig {
    system: SystemConfig {
      code: wasm_binary.to_vec(),
      ..Default::default()
    },
    balances: BalancesConfig {
      balances: vec![],
    },
    aura: AuraConfig {
      authorities: initial_authorities.iter().map(|x| (x.0.clone())).collect(),
    },
    grandpa: GrandpaConfig {
      authorities: initial_authorities.iter().map(|x| (x.1.clone(), 1)).collect(),
      ..Default::default()
    },
    sudo: SudoConfig {
      key: None,
    },
    transaction_payment: Default::default(),
  }
}`;

const runtimeCode = `#![cfg_attr(not(feature = "std"), no_std)]
#![recursion_limit = "256"]

#[cfg(feature = "std")]
include!(concat!(env!("OUT_DIR"), "/wasm_binary.rs"));

use pallet_grandpa::{fg_primitives, AuthorityId as GrandpaId, AuthorityList as GrandpaAuthorityList};
use sp_api::impl_runtime_apis;
use sp_consensus_aura::sr25519::AuthorityId as AuraId;
use sp_core::{crypto::KeyTypeId, OpaqueMetadata};
use sp_runtime::{
  create_runtime_str, generic, impl_opaque_keys,
  traits::{BlakeTwo256, Block as BlockT, IdentifyAccount, NumberFor, Verify},
  transaction_validity::{TransactionSource, TransactionValidity},
  ApplyExtrinsicResult,
};
use sp_std::prelude::*;

pub use frame_support::{
  construct_runtime, parameter_types,
  traits::{ConstU128, ConstU32, ConstU64, ConstU8, KeyOwnerProofSystem, Randomness, StorageInfo},
  weights::{
    constants::{BlockExecutionWeight, ExtrinsicBaseWeight, RocksDbWeight, WEIGHT_REF_TIME_PER_SECOND},
    IdentityFee, Weight,
  },
  StorageValue,
};

const VERSION: RuntimeVersion = RuntimeVersion {
  spec_name: create_runtime_str!("genesis-one"),
  impl_name: create_runtime_str!("genesis-one"),
  authoring_version: 1,
  spec_version: 1,
  impl_version: 1,
  apis: RUNTIME_API_VERSIONS,
  transaction_version: 1,
  state_version: 1,
};

pub const MILLISECS_PER_BLOCK: u64 = 6000;
pub const SLOT_DURATION: u64 = MILLISECS_PER_BLOCK;

parameter_types! {
  pub const BlockHashCount: BlockNumber = 2400;
  pub const Version: RuntimeVersion = VERSION;
  pub RuntimeBlockLength: BlockLength = BlockLength::max(32 * 1024 * 1024);
  pub RuntimeBlockWeights: BlockWeights = BlockWeights::simple_max(
    Weight::from_parts(1_000_000_000_000, 0)
  );
  pub const SS58Prefix: u8 = 42;
}

impl frame_system::Config for Runtime {
  type BaseCallFilter = frame_support::traits::Everything;
  type BlockWeights = RuntimeBlockWeights;
  type BlockLength = RuntimeBlockLength;
  type DbWeight = RocksDbWeight;
  type RuntimeOrigin = RuntimeOrigin;
  type RuntimeCall = RuntimeCall;
  type Nonce = u64;
  type Hash = Hash;
  type Hashing = BlakeTwo256;
  type AccountId = AccountId;
  type Lookup = AccountIdLookup<AccountId, ()>;
  type Block = Block;
  type RuntimeEvent = RuntimeEvent;
  type Version = Version;
  type PalletInfo = PalletInfo;
  type AccountData = pallet_balances::AccountData<Balance>;
  type OnNewAccount = ();
  type OnKilledAccount = ();
  type SystemWeightInfo = ();
  type SS58Prefix = SS58Prefix;
  type OnSetCode = ();
  type MaxConsumers = ConstU32<16>;
}

parameter_types! {
  pub const MaxAuthorities: u32 = 100_000;
}

impl pallet_aura::Config for Runtime {
  type AuthorityId = AuraId;
  type DisabledValidators = ();
  type MaxAuthorities = MaxAuthorities;
  type AllowMultipleBlocksPerSlot = ConstBool<false>;
}

type Balance = u128;

parameter_types! {
  pub const ExistentialDeposit: Balance = 1;
  pub const MaxLocks: u32 = 50;
  pub const MaxReserves: u32 = 50;
}

impl pallet_balances::Config for Runtime {
  type Balance = Balance;
  type DustRemoval = ();
  type RuntimeEvent = RuntimeEvent;
  type ExistentialDeposit = ExistentialDeposit;
  type AccountStore = System;
  type WeightInfo = ();
  type MaxLocks = MaxLocks;
  type MaxReserves = MaxReserves;
  type ReserveIdentifier = [u8; 8];
  type RuntimeHoldReason = ();
  type FreezeIdentifier = ();
  type MaxHolds = ConstU32<0>;
  type MaxFreezes = ConstU32<0>;
}

construct_runtime!(
  pub struct Runtime {
    System: frame_system,
    Timestamp: pallet_timestamp,
    Aura: pallet_aura,
    Grandpa: pallet_grandpa,
    Balances: pallet_balances,
    TransactionPayment: pallet_transaction_payment,
    Sudo: pallet_sudo,
  }
);`;

function Section({ id, children, className = "" }: { id: string; children: React.ReactNode; className?: string }) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
  
  return (
    <section 
      id={id} 
      ref={ref}
      className={`scroll-mt-24 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${className}`}
    >
      {children}
    </section>
  );
}

function CodeBlock({ code, title, language = "rust" }: { code: string; title: string; language?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className="border border-primary/20 rounded-lg overflow-hidden">
      <CollapsibleTrigger className="w-full flex items-center justify-between p-4 bg-card/50 hover:bg-card/80 transition-colors">
        <div className="flex items-center gap-3">
          <Code className="w-5 h-5 text-primary" />
          <span className="font-mono text-sm">{title}</span>
        </div>
        {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="max-h-[500px] overflow-auto">
          <SyntaxHighlighter
            language={language}
            style={oneDark}
            customStyle={{ margin: 0, borderRadius: 0, fontSize: '0.75rem' }}
            showLineNumbers
          >
            {code}
          </SyntaxHighlighter>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}

export default function Whitepaper() {
  const [activeSection, setActiveSection] = useState("abstract");

  // Track active section with IntersectionObserver
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    
    tableOfContents.forEach((item) => {
      const element = document.getElementById(item.id);
      if (!element) return;
      
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(item.id);
          }
        },
        { rootMargin: "-20% 0px -70% 0px", threshold: 0 }
      );
      
      observer.observe(element);
      observers.push(observer);
    });
    
    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const scrollToSection = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO
        title="Genesis One Whitepaper — Technical Documentation"
        description="Technical whitepaper for Genesis One blockchain. Fair-launch PoW, 21M supply, tokenomics, governance, and roadmap."
        keywords="whitepaper, blockchain documentation, tokenomics, proof of work, cryptocurrency"
        canonicalUrl="https://genesis-one.io/whitepaper"
        structuredData={blockchainSchema}
      />
      <ReadingProgress />
      <BlockchainHeader />
      
      <main className="pt-24 pb-16">
        {/* Hero */}
        <div className="container mx-auto px-4 mb-12">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <FileText className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium text-primary">Technical Whitepaper</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Genesis One Whitepaper
            </h1>
            <div className="flex flex-wrap items-center justify-center gap-4 text-muted-foreground mb-6">
              <span>Version 1.0</span>
              <span className="hidden sm:inline">•</span>
              <span>December 27, 2025</span>
              <span className="hidden sm:inline">•</span>
              <span>Community-Driven</span>
            </div>
            <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg text-sm text-muted-foreground max-w-3xl mx-auto">
              <strong className="text-destructive">Disclaimer:</strong> This whitepaper outlines Genesis One, an independent Layer-1 blockchain designed for integrity, transparency, and utility. It is not a promise of returns, a solicitation for investment, or financial advice. Genesis One is infrastructure—built to counter the scams and hype of the past. All claims herein are verifiable through open-source code and on-chain data. <strong>No pre-mine. No admin keys. No lies.</strong>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8 max-w-7xl mx-auto">
            {/* Table of Contents - Sticky Sidebar (Desktop) */}
            <aside className="hidden lg:block lg:w-64 shrink-0">
              <nav className="lg:sticky lg:top-24 p-4 bg-card/50 border border-border/50 rounded-lg" aria-label="Table of contents">
                <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted-foreground">Contents</h3>
                <ul className="space-y-1">
                  {tableOfContents.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <li key={item.id}>
                        <button
                          onClick={() => scrollToSection(item.id)}
                          className={`flex items-center gap-2 text-sm w-full text-left py-1.5 px-2 rounded-md transition-all duration-200 ${
                            isActive
                              ? "bg-primary/10 text-primary border-l-2 border-primary -ml-0.5 pl-2.5"
                              : "text-muted-foreground hover:text-foreground hover:bg-card/80"
                          }`}
                          aria-current={isActive ? "location" : undefined}
                        >
                          <item.icon className="w-4 h-4 shrink-0" />
                          <span className="truncate">{item.label}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </aside>

            {/* Main Content */}
            <article className="flex-1 max-w-3xl space-y-12">
              {/* Abstract */}
              <Section id="abstract">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
                  <FileText className="w-6 h-6 text-primary" />
                  1. Abstract
                </h2>
                <div className="prose prose-invert max-w-none">
                  <p className="text-muted-foreground leading-relaxed">
                    Genesis One (GEN1) is a fair-launch, AI-assisted blockchain launching in 2026. It uses Rust-based Substrate framework for a custom runtime, emphasizing proof-of-work (PoW) consensus with SHA-256 hashing, a capped supply of 21 million tokens emitted solely through block rewards, and integrated tools for real-world use cases like scam victim restitution.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mt-4">
                    Unlike centralized or hype-driven projects, Genesis One prioritizes verifiable honesty: open-source from genesis, community governance, and no founder allocations. It integrates with companion platforms—<strong>Kernel.cool</strong> for AI dApp development, <strong>SolStack.me</strong> for DeFi bridging, and <strong>Restitution.dev</strong> for recovery mechanisms—to form an anti-scam ecosystem.
                  </p>
                </div>
              </Section>

              {/* Problem Statement */}
              <Section id="problem">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
                  <AlertTriangle className="w-6 h-6 text-destructive" />
                  2. Problem Statement
                </h2>
                <div className="prose prose-invert max-w-none">
                  <p className="text-muted-foreground leading-relaxed">
                    The cryptocurrency space, while innovative, has been plagued by fraud. Projects like OneCoin operated as Ponzi schemes with fake blockchains, centralized databases, and multi-level marketing (MLM) recruitment, defrauding billions.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mt-4">
                    Even legitimate chains suffer from pre-mines, admin backdoors, rug pulls, and opaque governance. Victims lack tools for recovery, developers face scam-prone environments, and users distrust hype.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mt-4">
                    <strong className="text-foreground">Genesis One addresses this by building a chain where honesty is enforced by code, not words.</strong>
                  </p>
                </div>
              </Section>

              {/* Solution */}
              <Section id="solution">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <Cpu className="w-6 h-6 text-primary" />
                  3. Solution: Technology Overview
                </h2>
                
                <div className="p-4 bg-card/50 border border-border/50 rounded-lg mb-6">
                  <p className="text-muted-foreground">
                    Genesis One is built using the <strong className="text-foreground">Substrate framework</strong> (Polkadot SDK), enabling a sovereign Layer-1 with custom pallets. It rejects EVM compatibility for efficiency, using native Rust for the core runtime.
                  </p>
                </div>

                <div className="space-y-8">
                  {/* Consensus */}
                  <div>
                    <h3 className="text-xl font-semibold mb-3">3.1 Consensus Mechanism</h3>
                    <ul className="space-y-3 text-muted-foreground">
                      <li className="flex items-start gap-3">
                        <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0" />
                        <span><strong className="text-foreground">Proof-of-Work (PoW):</strong> SHA-256 algorithm, similar to Bitcoin, ensuring decentralized validation without energy waste (optimized for low block times).</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0" />
                        <span><strong className="text-foreground">Block Time:</strong> Approximately 10 seconds.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0" />
                        <span><strong className="text-foreground">Finality:</strong> Sub-second probabilistic finality via Aura (authority round) and Grandpa (grandpa finality gadget).</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0" />
                        <span><strong className="text-foreground">Validators:</strong> Initial bootnodes transition to community miners. No staking in v1; future upgrades add Proof-of-AI (validators prove contributions via AI-verified code submissions).</span>
                      </li>
                    </ul>
                  </div>

                  {/* Runtime and Pallets */}
                  <div>
                    <h3 className="text-xl font-semibold mb-3">3.2 Runtime and Pallets</h3>
                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                      <div className="p-4 bg-card/50 border border-border/50 rounded-lg">
                        <h4 className="font-medium mb-2">Core Pallets</h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          <li><code className="text-primary">pallet_system</code> - Manages chain state</li>
                          <li><code className="text-primary">pallet_balances</code> - GEN1 token transfers</li>
                          <li><code className="text-primary">pallet_aura</code> - Consensus</li>
                          <li><code className="text-primary">pallet_grandpa</code> - Finality</li>
                          <li><code className="text-primary">pallet_transaction_payment</code> - Fee handling</li>
                          <li><code className="text-primary">pallet_sudo</code> - Disabled (key = None)</li>
                        </ul>
                      </div>
                      <div className="p-4 bg-card/50 border border-border/50 rounded-lg">
                        <h4 className="font-medium mb-2">Custom Pallets (Phased)</h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          <li><code className="text-accent">pallet_restitution</code> - On-chain escrow for victim claims</li>
                          <li><code className="text-accent">pallet_ai_validator</code> - AI-assisted validation</li>
                          <li><code className="text-accent">pallet_democracy</code> - On-chain governance (Phase 2)</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Security */}
                  <div>
                    <h3 className="text-xl font-semibold mb-3">3.3 Security and Features</h3>
                    <ul className="space-y-3 text-muted-foreground">
                      <li className="flex items-start gap-3">
                        <Shield className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                        <span><strong className="text-foreground">No Upgradeable Proxies:</strong> Runtime is immutable post-launch; upgrades via on-chain forks.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <Shield className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                        <span><strong className="text-foreground">Zero-Knowledge Integration:</strong> Built-in light clients for privacy in claims and transactions.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <Shield className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                        <span><strong className="text-foreground">Cross-Chain Bridges:</strong> Auto-generated for Solana (via SolStack.me) and Ethereum, ensuring secure asset transfers.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </Section>

              {/* Tokenomics */}
              <Section id="tokenomics">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <Coins className="w-6 h-6 text-accent" />
                  4. Tokenomics: GEN1
                </h2>

                <div className="grid sm:grid-cols-2 gap-4 mb-8">
                  <div className="p-4 bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 rounded-lg">
                    <div className="text-3xl font-bold text-primary mb-1">21,000,000</div>
                    <div className="text-sm text-muted-foreground">Total Supply (Hard Cap)</div>
                  </div>
                  <div className="p-4 bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/20 rounded-lg">
                    <div className="text-3xl font-bold text-accent mb-1">50 GEN1</div>
                    <div className="text-sm text-muted-foreground">Initial Block Reward</div>
                  </div>
                  <div className="p-4 bg-gradient-to-br from-secondary/10 to-secondary/5 border border-secondary/20 rounded-lg">
                    <div className="text-3xl font-bold text-secondary mb-1">210,000</div>
                    <div className="text-sm text-muted-foreground">Blocks per Halving (~24 days)</div>
                  </div>
                  <div className="p-4 bg-gradient-to-br from-green-500/10 to-green-500/5 border border-green-500/20 rounded-lg">
                    <div className="text-3xl font-bold text-green-500 mb-1">100%</div>
                    <div className="text-sm text-muted-foreground">Fair-Mined (No Pre-mine)</div>
                  </div>
                </div>

                <h3 className="text-xl font-semibold mb-4">Halving Schedule</h3>
                <div className="overflow-x-auto border border-border/50 rounded-lg">
                  <table className="w-full text-sm">
                    <thead className="bg-card/50">
                      <tr>
                        <th className="px-4 py-3 text-left font-medium">Halving</th>
                        <th className="px-4 py-3 text-left font-medium">Reward</th>
                        <th className="px-4 py-3 text-left font-medium">Blocks</th>
                        <th className="px-4 py-3 text-left font-medium">Years</th>
                        <th className="px-4 py-3 text-left font-medium">Epoch Supply</th>
                        <th className="px-4 py-3 text-left font-medium">Cumulative</th>
                      </tr>
                    </thead>
                    <tbody>
                      {halvingData.map((row, i) => (
                        <tr key={i} className="border-t border-border/30">
                          <td className="px-4 py-3 font-mono">{row.halving}</td>
                          <td className="px-4 py-3 font-mono text-primary">{row.reward}</td>
                          <td className="px-4 py-3 font-mono">{row.blocks}</td>
                          <td className="px-4 py-3 font-mono">{row.years}</td>
                          <td className="px-4 py-3 font-mono">{row.epochSupply}</td>
                          <td className="px-4 py-3 font-mono text-accent">{row.cumulative}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-sm text-muted-foreground mt-4">
                  The full supply is effectively minted by year ~3.71, with tail emissions becoming insignificant after Halving 20.
                </p>

                {/* Interactive Charts */}
                <TokenomicsCharts />

                <div className="mt-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    <strong className="text-destructive">Risk Notice:</strong> Value may be zero. GEN1 is not an investment; it's a utility token for the network.
                  </p>
                </div>
              </Section>

              {/* Governance */}
              <Section id="governance">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <Users className="w-6 h-6 text-primary" />
                  5. Governance and Community
                </h2>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Governance Model</h3>
                    <ul className="space-y-3 text-muted-foreground">
                      <li className="flex items-start gap-3">
                        <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0" />
                        <span><strong className="text-foreground">On-chain Democracy:</strong> Via pallet_democracy (Phase 2 integration)</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0" />
                        <span><strong className="text-foreground">Proposals:</strong> Any GEN1 holder can submit</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0" />
                        <span><strong className="text-foreground">Voting:</strong> Weighted by mined/staked GEN1; 51% threshold</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0" />
                        <span><strong className="text-foreground">No Foundation:</strong> Decentralized from day one—no CEO, no disappearance risks</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Ecosystem Integration</h3>
                    <div className="grid gap-4">
                      <a href="https://kernel.cool" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-card/50 border border-border/50 rounded-lg hover:border-primary/50 transition-colors group">
                        <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                          <Cpu className="w-6 h-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium flex items-center gap-2">
                            Kernel.cool
                            <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                          <div className="text-sm text-muted-foreground">AI OS for generating dApps that deploy to Genesis</div>
                        </div>
                      </a>
                      <a href="https://solstack.me" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-card/50 border border-border/50 rounded-lg hover:border-accent/50 transition-colors group">
                        <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                          <Coins className="w-6 h-6 text-accent" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium flex items-center gap-2">
                            SolStack.me
                            <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                          <div className="text-sm text-muted-foreground">AI-powered DeFi on Solana, bridged to Genesis for secure yields</div>
                        </div>
                      </a>
                      <a href="https://restitution.dev" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-card/50 border border-border/50 rounded-lg hover:border-secondary/50 transition-colors group">
                        <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center">
                          <Shield className="w-6 h-6 text-secondary" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium flex items-center gap-2">
                            Restitution.dev
                            <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                          <div className="text-sm text-muted-foreground">Claim submission dashboard; verified claims trigger GEN1-funded recoveries</div>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </Section>

              {/* Roadmap */}
              <Section id="roadmap">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <Calendar className="w-6 h-6 text-primary" />
                  6. Roadmap
                </h2>

                <div className="relative pl-8 border-l-2 border-primary/30 space-y-8">
                  <div className="relative">
                    <div className="absolute -left-[41px] w-4 h-4 bg-primary rounded-full border-4 border-background" />
                    <div className="p-4 bg-card/50 border border-border/50 rounded-lg">
                      <div className="text-sm text-primary font-medium mb-1">Q4 2025</div>
                      <h3 className="font-semibold mb-2">Testnet Launch</h3>
                      <p className="text-sm text-muted-foreground">Open-source repo. AI-generated core contracts audited.</p>
                    </div>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-[41px] w-4 h-4 bg-primary/50 rounded-full border-4 border-background" />
                    <div className="p-4 bg-card/50 border border-border/50 rounded-lg">
                      <div className="text-sm text-primary font-medium mb-1">Q1 2026</div>
                      <h3 className="font-semibold mb-2">Public Bootnodes</h3>
                      <p className="text-sm text-muted-foreground">Merit airdrop criteria finalized.</p>
                    </div>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-[41px] w-4 h-4 bg-accent rounded-full border-4 border-background" />
                    <div className="p-4 bg-card/50 border border-accent/20 rounded-lg">
                      <div className="text-sm text-accent font-medium mb-1">Q2 2026</div>
                      <h3 className="font-semibold mb-2">Mainnet Genesis Block</h3>
                      <p className="text-sm text-muted-foreground">May 1, 2026. No hype event.</p>
                    </div>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-[41px] w-4 h-4 bg-secondary/50 rounded-full border-4 border-background" />
                    <div className="p-4 bg-card/50 border border-border/50 rounded-lg">
                      <div className="text-sm text-secondary font-medium mb-1">2026+</div>
                      <h3 className="font-semibold mb-2">Ongoing Development</h3>
                      <p className="text-sm text-muted-foreground">Phase 2 (governance pallets), Phase 3 (restitution/cross-chain live). Community proposals for upgrades.</p>
                    </div>
                  </div>
                </div>
              </Section>

              {/* Risks */}
              <Section id="risks">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <Shield className="w-6 h-6 text-destructive" />
                  7. Risks and Disclaimers
                </h2>

                <div className="space-y-4">
                  <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                    <h3 className="font-semibold text-destructive mb-2">Technical Risks</h3>
                    <p className="text-sm text-muted-foreground">Bugs, network halts, or low adoption could render the chain useless.</p>
                  </div>
                  <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                    <h3 className="font-semibold text-destructive mb-2">Regulatory Risks</h3>
                    <p className="text-sm text-muted-foreground">Cryptocurrencies face uncertain laws; use at your own risk.</p>
                  </div>
                  <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                    <h3 className="font-semibold text-destructive mb-2">No Guarantees</h3>
                    <p className="text-sm text-muted-foreground">Recovery on Restitution.dev is community-driven—not assured. AI tools may err; always audit code.</p>
                  </div>
                </div>

                <div className="mt-6 p-6 bg-card/50 border border-primary/20 rounded-lg text-center">
                  <p className="text-lg font-medium mb-2">Ethical Stance</p>
                  <p className="text-muted-foreground">This project rejects MLM, hype, and fraud. If it fails, it fails honestly.</p>
                </div>

                <p className="mt-6 text-muted-foreground text-center">
                  Genesis One is open for forking, mining, and building. Verify everything. In the age of AI and fakes, <strong className="text-foreground">be the truth</strong>.
                </p>
              </Section>

              {/* Appendix A */}
              <Section id="appendix-a">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <Code className="w-6 h-6 text-primary" />
                  Appendix A: Chain Spec Code
                </h2>
                <CodeBlock code={chainSpecCode} title="chain_spec.rs" />
              </Section>

              {/* Appendix B */}
              <Section id="appendix-b">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <Code className="w-6 h-6 text-primary" />
                  Appendix B: Runtime Code
                </h2>
                <CodeBlock code={runtimeCode} title="lib.rs (excerpt)" />
              </Section>
            </article>
          </div>
        </div>
      </main>

      <BlockchainFooter />
      
      {/* Floating UI Elements */}
      <ScrollToTop />
      <MobileTOC 
        items={tableOfContents} 
        activeSection={activeSection} 
        onNavigate={scrollToSection} 
      />
    </div>
  );
}
