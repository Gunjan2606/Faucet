"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Button } from "@/app/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import faucetsData from "@/app/data/faucets.json";
import { ethers } from "ethers";
import { Keypair } from "@solana/web3.js";
import { Eye, EyeOff, Copy, Download, RefreshCw, ChevronDown } from "lucide-react";
import { toast } from "sonner";

interface WalletData {
  publicKey: string;
  privateKey: string;
}

// Mainnet data mapping
const mainnetData: Record<string, {
  name: string;
  chainId: number | null;
  symbol: string;
  explorerUrl: string;
  rpcUrl: string;
}> = {
  "ethereum-sepolia": {
    name: "Ethereum Mainnet",
    chainId: 1,
    symbol: "ETH",
    explorerUrl: "https://etherscan.io",
    rpcUrl: "https://eth.llamarpc.com"
  },
  "polygon-mumbai": {
    name: "Polygon Mainnet",
    chainId: 137,
    symbol: "MATIC",
    explorerUrl: "https://polygonscan.com",
    rpcUrl: "https://polygon-rpc.com"
  },
  "solana-devnet": {
    name: "Solana Mainnet",
    chainId: null,
    symbol: "SOL",
    explorerUrl: "https://explorer.solana.com",
    rpcUrl: "https://api.mainnet-beta.solana.com"
  },
  "bsc-testnet": {
    name: "BNB Smart Chain",
    chainId: 56,
    symbol: "BNB",
    explorerUrl: "https://bscscan.com",
    rpcUrl: "https://bsc-dataseed.binance.org"
  },
  "arbitrum-goerli": {
    name: "Arbitrum One",
    chainId: 42161,
    symbol: "ETH",
    explorerUrl: "https://arbiscan.io",
    rpcUrl: "https://arb1.arbitrum.io/rpc"
  },
  "optimism-goerli": {
    name: "Optimism Mainnet",
    chainId: 10,
    symbol: "ETH",
    explorerUrl: "https://optimistic.etherscan.io",
    rpcUrl: "https://mainnet.optimism.io"
  },
  "avalanche-fuji": {
    name: "Avalanche C-Chain",
    chainId: 43114,
    symbol: "AVAX",
    explorerUrl: "https://snowtrace.io",
    rpcUrl: "https://api.avax.network/ext/bc/C/rpc"
  },
  "fantom-testnet": {
    name: "Fantom Opera",
    chainId: 250,
    symbol: "FTM",
    explorerUrl: "https://ftmscan.com",
    rpcUrl: "https://rpc.ftm.tools"
  }
};

export default function ClaimPage() {
  const params = useParams();
  const faucetId = params.id as string;

  const faucet = faucetsData.find((f) => f.id === faucetId);
  const mainnet = mainnetData[faucetId];

  const [isScrolled, setIsScrolled] = useState(false);
  const [wallet, setWallet] = useState<WalletData | null>(null);
  const [showPrivateKey, setShowPrivateKey] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [showTestnetWallets, setShowTestnetWallets] = useState(false);
  const [showMainnetWallets, setShowMainnetWallets] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      // Use hysteresis: different thresholds for scrolling down vs up
      setIsScrolled((prev) => {
        if (scrollY > 80) return true;  // Scrolling down threshold
        if (scrollY < 40) return false; // Scrolling up threshold
        return prev; // Stay in current state between thresholds
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const generateWallet = async () => {
    setGenerating(true);
    try {
      // Small delay for UX
      await new Promise(resolve => setTimeout(resolve, 500));
      
      if (faucet?.category === "Non-EVM") {
        // Solana wallet generation
        const keypair = Keypair.generate();
        setWallet({
          publicKey: keypair.publicKey.toBase58(),
          privateKey: Buffer.from(keypair.secretKey).toString('hex')
        });
      } else {
        // EVM wallet generation
        const newWallet = ethers.Wallet.createRandom();
        setWallet({
          publicKey: newWallet.address,
          privateKey: newWallet.privateKey
        });
      }
      toast.success("Wallet generated successfully!");
    } catch (error) {
      toast.error("Failed to generate wallet");
      console.error(error);
    } finally {
      setGenerating(false);
    }
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copied to clipboard!`);
  };

  const downloadWallet = () => {
    if (!wallet) return;
    
    const data = {
      network: faucet?.name,
      publicKey: wallet.publicKey,
      privateKey: wallet.privateKey,
      warning: "KEEP THIS FILE SECURE! Never share your private key with anyone.",
      timestamp: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${faucet?.id}-wallet-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("Wallet file downloaded!");
  };

  const maskPrivateKey = (key: string) => {
    return "•".repeat(key.length);
  };

  if (!faucet) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Faucet not found</h1>
          <Button asChild>
            <Link href="/">Go back home</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-16">
      {/* Header */}
      <div className={`border-b border-border bg-card/50 backdrop-blur-sm sticky top-16 z-10 transition-[padding] duration-200 ${
        isScrolled ? 'py-2.5' : 'py-4'
      }`}>
        <div className="container mx-auto px-6 sm:px-8 lg:px-12 max-w-7xl">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-full flex items-center justify-center shadow-lg overflow-hidden bg-background p-2">
              <Image
                src={`/logos/${faucet.logo}.svg`}
                alt={faucet.name}
                width={44}
                height={44}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="text-lg font-bold text-foreground leading-tight">
                {faucet.name}
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* Coming Soon Banner - Moving */}
      <div className="bg-gradient-to-r from-primary/20 via-primary/15 to-primary/20 border-y border-primary/30 overflow-hidden">
        <div className="animate-marquee whitespace-nowrap py-3">
          <span className="inline-flex items-center gap-4 text-sm font-medium px-8">
            <span>🚧</span>
            <span>Our Automated Faucet Coming Soon!</span>
            <span className="text-muted-foreground">•</span>
            <span>One-Click Token Claims</span>
            <span className="text-muted-foreground">•</span>
            <span>Multiple Chains Supported</span>
            <span className="text-muted-foreground">•</span>
            <span>Stay Tuned for Updates!</span>
            <span className="text-muted-foreground">•</span>
          </span>
          <span className="inline-flex items-center gap-4 text-sm font-medium px-8">
            <span>🚧</span>
            <span>Our Automated Faucet Coming Soon!</span>
            <span className="text-muted-foreground">•</span>
            <span>One-Click Token Claims</span>
            <span className="text-muted-foreground">•</span>
            <span>Multiple Chains Supported</span>
            <span className="text-muted-foreground">•</span>
            <span>Stay Tuned for Updates!</span>
            <span className="text-muted-foreground">•</span>
          </span>
        </div>
      </div>

      <div className="container mx-auto px-6 sm:px-8 lg:px-12 max-w-7xl py-8">
        <div className="space-y-6">
          {/* Available Faucets - Full Width */}
          <div className="minimal-card p-6">
              <h2 className="text-xl font-semibold mb-6">Available Faucets</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Official Faucet - Always First */}
                <a
                  href={faucet.faucetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="md:col-span-2 p-4 border-2 border-primary/30 bg-primary/5 rounded-lg hover:border-primary/50 hover:shadow-lg transition-all group"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-xl">🚰</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold text-sm group-hover:text-primary transition-colors">
                          Official {faucet.name} Faucet
                        </h4>
                        <span className="px-2 py-0.5 bg-primary/20 text-primary text-xs font-medium rounded">
                          Recommended
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {faucet.claimAmount} every {faucet.claimTime}
                      </p>
                    </div>
                  </div>
                </a>

                {/* Polygon Official */}
              {faucetId === "polygon-mumbai" && (
                <a
                  href="https://faucet.polygon.technology"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 border border-border rounded-lg hover:border-primary/50 hover:shadow-md transition-all group"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-xl">🟣</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm group-hover:text-primary transition-colors">
                        Polygon Faucet
                      </h4>
                      <p className="text-xs text-muted-foreground mt-1">0.5 MATIC every 24 hours</p>
                    </div>
                  </div>
                </a>
              )}

              {/* Paradigm */}
              {(faucetId === "ethereum-sepolia" || faucetId === "optimism-goerli" || faucetId === "arbitrum-goerli") && (
                <a
                  href="https://faucet.paradigm.xyz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 border border-border rounded-lg hover:border-primary/50 hover:shadow-md transition-all group"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-xl">🔷</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm group-hover:text-primary transition-colors">
                        Paradigm Faucet
                      </h4>
                      <p className="text-xs text-muted-foreground mt-1">
                        {faucetId === "ethereum-sepolia" ? "1 ETH" : faucetId === "optimism-goerli" ? "0.5 ETH" : "0.1 ETH"} every 24 hours
                      </p>
                    </div>
                  </div>
                </a>
              )}

              {/* Alchemy */}
              {(faucetId === "ethereum-sepolia" || faucetId === "polygon-mumbai") && (
                <a
                  href={faucetId === "ethereum-sepolia" 
                    ? "https://www.alchemy.com/faucets/ethereum-sepolia"
                    : "https://www.alchemy.com/faucets/polygon-mumbai"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 border border-border rounded-lg hover:border-primary/50 hover:shadow-md transition-all group"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-xl">🔮</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm group-hover:text-primary transition-colors">
                        Alchemy Faucet
                      </h4>
                      <p className="text-xs text-muted-foreground mt-1">
                        {faucetId === "ethereum-sepolia" ? "0.5 ETH" : "0.5 MATIC"} every 24 hours
                      </p>
                    </div>
                  </div>
                </a>
              )}

              {/* QuickNode */}
              {(faucetId === "ethereum-sepolia" || faucetId === "polygon-mumbai" || faucetId === "arbitrum-goerli") && (
                <a
                  href={
                    faucetId === "ethereum-sepolia" 
                      ? "https://faucet.quicknode.com/ethereum/sepolia"
                      : faucetId === "polygon-mumbai"
                      ? "https://faucet.quicknode.com/polygon/mumbai"
                      : "https://faucet.quicknode.com/arbitrum/goerli"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 border border-border rounded-lg hover:border-primary/50 hover:shadow-md transition-all group"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-xl">⚡</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm group-hover:text-primary transition-colors">
                        QuickNode Faucet
                      </h4>
                      <p className="text-xs text-muted-foreground mt-1">
                        {faucetId === "ethereum-sepolia" ? "0.1 ETH" : faucetId === "polygon-mumbai" ? "0.1 MATIC" : "0.05 ETH"} every 12 hours
                      </p>
                    </div>
                  </div>
                </a>
              )}

              {/* Coinbase */}
              {(faucetId === "ethereum-sepolia") && (
                <a
                  href="https://coinbase.com/faucets/ethereum-sepolia-faucet"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 border border-border rounded-lg hover:border-primary/50 hover:shadow-md transition-all group"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-600/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-xl">💎</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm group-hover:text-primary transition-colors">
                        Coinbase Faucet
                      </h4>
                      <p className="text-xs text-muted-foreground mt-1">0.1 ETH every 24 hours</p>
                    </div>
                  </div>
                </a>
              )}

              {/* LayerZero */}
              {(faucetId === "ethereum-sepolia" || faucetId === "polygon-mumbai" || faucetId === "arbitrum-goerli" || faucetId === "optimism-goerli") && (
                <a
                  href="https://testnetbridge.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 border border-border rounded-lg hover:border-primary/50 hover:shadow-md transition-all group"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-violet-500/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-xl">🌉</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm group-hover:text-primary transition-colors">
                        LayerZero Bridge
                      </h4>
                      <p className="text-xs text-muted-foreground mt-1">Bridge tokens cross-chain instantly</p>
                    </div>
                  </div>
                </a>
              )}

              {/* Solana Faucet.com */}
              {faucetId === "solana-devnet" && (
                <>
                  <a
                    href="https://solfaucet.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 border border-border rounded-lg hover:border-primary/50 hover:shadow-md transition-all group"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center flex-shrink-0">
                        <span className="text-xl">☀️</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm group-hover:text-primary transition-colors">
                          SolFaucet
                        </h4>
                        <p className="text-xs text-muted-foreground mt-1">5 SOL every 24 hours</p>
                      </div>
                    </div>
                  </a>
                  
                  <a
                    href="https://faucet.solana.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 border border-border rounded-lg hover:border-primary/50 hover:shadow-md transition-all group"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/10 to-cyan-500/10 flex items-center justify-center flex-shrink-0">
                        <span className="text-xl">🌟</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm group-hover:text-primary transition-colors">
                          Official Solana
                        </h4>
                        <p className="text-xs text-muted-foreground mt-1">2 SOL per request</p>
                      </div>
                    </div>
                  </a>
                </>
              )}

              {/* Avalanche Official */}
              {faucetId === "avalanche-fuji" && (
                <a
                  href="https://faucet.avax.network"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 border border-border rounded-lg hover:border-primary/50 hover:shadow-md transition-all group"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-xl">🔺</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm group-hover:text-primary transition-colors">
                        Avalanche Faucet
                      </h4>
                      <p className="text-xs text-muted-foreground mt-1">2 AVAX every 24 hours</p>
                    </div>
                  </div>
                </a>
              )}

              {/* BSC Official */}
              {faucetId === "bsc-testnet" && (
                <a
                  href="https://testnet.binance.org/faucet-smart"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 border border-border rounded-lg hover:border-primary/50 hover:shadow-md transition-all group"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-yellow-500/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-xl">🔶</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm group-hover:text-primary transition-colors">
                        BSC Faucet
                      </h4>
                      <p className="text-xs text-muted-foreground mt-1">0.5 BNB every 24 hours</p>
                    </div>
                  </div>
                </a>
              )}

              {/* Fantom Official */}
              {faucetId === "fantom-testnet" && (
                <a
                  href="https://faucet.fantom.network"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 border border-border rounded-lg hover:border-primary/50 hover:shadow-md transition-all group"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-400/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-xl">👻</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm group-hover:text-primary transition-colors">
                        Fantom Faucet
                      </h4>
                      <p className="text-xs text-muted-foreground mt-1">10 FTM every 24 hours</p>
                    </div>
                  </div>
                </a>
              )}
              </div>
            </div>

          {/* 3 Block Layout: Testnet Details | Wallet Generator | Mainnet Details */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Block 1: Testnet Chain Details & Supporting Wallets (1/3) */}
            <div className="lg:col-span-3">
              <div className="minimal-card p-6 h-full">
                <h3 className="text-base font-semibold mb-5 flex items-center gap-2 text-foreground">
                  <span className="text-xl">🧪</span>
                  <span>Testnet Details</span>
                </h3>
                <div className="space-y-4 text-sm">
                  <div className="flex flex-col gap-1">
                    <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">Network</p>
                    <p className="font-semibold text-foreground">{faucet.chain}</p>
                </div>
                  <div className="flex flex-col gap-1">
                    <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">Category</p>
                    <p className="font-semibold text-foreground">{faucet.category}</p>
                </div>
                  {faucet.chainId && (
                    <div className="flex flex-col gap-1">
                      <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">Chain ID</p>
                      <p className="font-mono font-semibold text-foreground">{faucet.chainId}</p>
                </div>
                  )}
                  <div className="flex flex-col gap-1">
                    <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">RPC URL</p>
                    <div className="font-mono text-xs break-all bg-muted/60 border border-border/50 p-2.5 rounded-md hover:bg-muted/80 transition-colors">
                      {faucet.rpcUrl}
                </div>
              </div>
                {faucet.explorerUrl && (
                    <div className="flex flex-col gap-1">
                      <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">Explorer</p>
                  <a
                    href={faucet.explorerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                        className="text-primary hover:text-primary/80 hover:underline text-xs break-all transition-colors flex items-center gap-1"
                      >
                        <span className="flex-1">{faucet.explorerUrl}</span>
                        <span className="flex-shrink-0">→</span>
                      </a>
                    </div>
                  )}
                </div>

                {/* Supporting Wallets - Dropdown */}
                <div className="mt-6 pt-5 border-t border-border/50">
                  <button
                    onClick={() => setShowTestnetWallets(!showTestnetWallets)}
                    className="w-full flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-all border border-border/50 hover:border-border group"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
                        Supporting Wallets
                      </span>
                      <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full font-semibold">
                        {faucet.category === "Non-EVM" ? "3" : "4"}
                      </span>
                    </div>
                    <ChevronDown 
                      className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${
                        showTestnetWallets ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  
                  <div 
                    className={`overflow-hidden transition-all duration-200 ease-in-out ${
                      showTestnetWallets ? 'max-h-96 opacity-100 mt-2' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="space-y-2">
                      {faucet.category === "Non-EVM" ? (
                        <>
                          <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted/70 transition-all border border-transparent hover:border-border/50">
                            <span className="text-xl flex-shrink-0">💜</span>
                            <span className="text-sm font-medium">Phantom</span>
                          </div>
                          <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted/70 transition-all border border-transparent hover:border-border/50">
                            <span className="text-xl flex-shrink-0">🌟</span>
                            <span className="text-sm font-medium">Solflare</span>
                          </div>
                          <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted/70 transition-all border border-transparent hover:border-border/50">
                            <span className="text-xl flex-shrink-0">⛓️</span>
                            <span className="text-sm font-medium">Backpack</span>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted/70 transition-all border border-transparent hover:border-border/50">
                            <span className="text-xl flex-shrink-0">🦊</span>
                            <span className="text-sm font-medium">MetaMask</span>
                          </div>
                          <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted/70 transition-all border border-transparent hover:border-border/50">
                            <span className="text-xl flex-shrink-0">🌈</span>
                            <span className="text-sm font-medium">Rainbow</span>
                          </div>
                          <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted/70 transition-all border border-transparent hover:border-border/50">
                            <span className="text-xl flex-shrink-0">🔷</span>
                            <span className="text-sm font-medium">Trust Wallet</span>
                          </div>
                          <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted/70 transition-all border border-transparent hover:border-border/50">
                            <span className="text-xl flex-shrink-0">💙</span>
                            <span className="text-sm font-medium">Coinbase Wallet</span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Block 2: Wallet Generator (2/3 - Middle) */}
            <div className="lg:col-span-6">
              <div className="minimal-card p-8 border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-transparent h-full">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2.5 text-foreground">
                  <span className="text-2xl">🔑</span>
                  <span>Generate Fresh Wallet</span>
                </h2>

                {!wallet ? (
                  <div className="text-center py-16">
                    <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center ring-4 ring-primary/5">
                      <span className="text-5xl">🔐</span>
                    </div>
                    <p className="text-muted-foreground mb-8 max-w-md mx-auto leading-relaxed">
                      Generate a new {faucet.category === "Non-EVM" ? "Solana" : "EVM"} wallet for testing purposes. 
                      Keep your private key secure and never share it with anyone.
                    </p>
                    <Button 
                      onClick={generateWallet} 
                      disabled={generating}
                      size="lg"
                      className="gap-2 px-8 py-6 text-base font-semibold shadow-lg"
                    >
                      {generating ? (
                        <>
                          <RefreshCw className="w-5 h-5 animate-spin" />
                          <span>Generating...</span>
                        </>
                      ) : (
                        <>
                          <RefreshCw className="w-5 h-5" />
                          <span>Generate New Wallet</span>
                        </>
                      )}
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Public Key */}
                    <div className="space-y-2">
                      <label className="text-sm font-semibold flex items-center gap-2">
                        <span>Public Address</span>
                        {faucet.category === "Non-EVM" && (
                          <span className="text-xs text-muted-foreground font-normal">(Public Key)</span>
                        )}
                      </label>
                      <div className="flex gap-2">
                        <div className="flex-1 p-3.5 bg-green-500/5 border border-green-500/20 rounded-lg font-mono text-sm break-all hover:bg-green-500/10 transition-colors">
                          {wallet.publicKey}
                        </div>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => copyToClipboard(wallet.publicKey, "Public key")}
                          className="flex-shrink-0 h-auto"
                        >
                          <Copy className="w-4 h-4" />
                        </Button>
                      </div>
                      <p className="text-xs text-green-600 dark:text-green-500 font-medium flex items-center gap-1.5">
                        <span>✅</span>
                        <span>Safe to share - Use this address to receive test tokens</span>
                      </p>
                    </div>

                    {/* Private Key */}
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-destructive flex items-center gap-2">
                        <span>⚠️</span>
                        <span>Private Key</span>
                      </label>
                      <div className="flex gap-2">
                        <div className="flex-1 p-3.5 bg-destructive/5 rounded-lg border border-destructive/30 font-mono text-sm break-all hover:bg-destructive/10 transition-colors">
                          {showPrivateKey ? wallet.privateKey : maskPrivateKey(wallet.privateKey)}
                        </div>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => setShowPrivateKey(!showPrivateKey)}
                          className="flex-shrink-0 h-auto"
                        >
                          {showPrivateKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </Button>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => copyToClipboard(wallet.privateKey, "Private key")}
                          className="flex-shrink-0 h-auto"
                        >
                          <Copy className="w-4 h-4" />
                        </Button>
                      </div>
                      <p className="text-xs text-destructive font-medium flex items-center gap-1.5">
                        <span>🚨</span>
                        <span>NEVER share this key! Anyone with this key can access your funds</span>
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 pt-6 border-t border-border/50">
                      <Button 
                        onClick={downloadWallet}
                        variant="outline"
                        className="flex-1 gap-2 h-11 font-semibold"
                      >
                        <Download className="w-4 h-4" />
                        <span>Download Wallet</span>
                      </Button>
                      <Button 
                        onClick={generateWallet}
                        disabled={generating}
                        variant="outline"
                        className="flex-1 gap-2 h-11 font-semibold"
                      >
                        <RefreshCw className={`w-4 h-4 ${generating ? 'animate-spin' : ''}`} />
                        <span>Generate New</span>
                      </Button>
                    </div>

                    {/* Security Warning */}
                    <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-4 mt-6">
                      <h4 className="font-semibold text-sm mb-3 flex items-center gap-2 text-amber-700 dark:text-amber-500">
                        <span>🔒</span>
                        <span>Security Reminder</span>
                      </h4>
                      <ul className="text-xs text-muted-foreground space-y-2 leading-relaxed">
                        <li className="flex gap-2"><span className="flex-shrink-0">•</span><span>This is a testnet wallet - use only for testing purposes</span></li>
                        <li className="flex gap-2"><span className="flex-shrink-0">•</span><span>Back up your private key securely before using</span></li>
                        <li className="flex gap-2"><span className="flex-shrink-0">•</span><span>Never reuse testnet wallets for mainnet funds</span></li>
                        <li className="flex gap-2"><span className="flex-shrink-0">•</span><span>The downloaded file contains sensitive information</span></li>
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Block 3: Mainnet Chain Details (1/3) */}
            <div className="lg:col-span-3">
              <div className="minimal-card p-6 h-full">
                <h3 className="text-base font-semibold mb-5 flex items-center gap-2 text-foreground">
                  <span className="text-xl">🌐</span>
                  <span>Mainnet Details</span>
                </h3>
                <div className="space-y-4 text-sm">
                  <div className="flex flex-col gap-1">
                    <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">Network</p>
                    <p className="font-semibold text-foreground">{mainnet.name}</p>
                  </div>
                  <div className="flex flex-col gap-1">
                    <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">Symbol</p>
                    <p className="font-semibold text-foreground">{mainnet.symbol}</p>
                  </div>
                  {mainnet.chainId && (
                    <div className="flex flex-col gap-1">
                      <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">Chain ID</p>
                      <p className="font-mono font-semibold text-foreground">{mainnet.chainId}</p>
                    </div>
                  )}
                  <div className="flex flex-col gap-1">
                    <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">RPC URL</p>
                    <div className="font-mono text-xs break-all bg-muted/60 border border-border/50 p-2.5 rounded-md hover:bg-muted/80 transition-colors">
                      {mainnet.rpcUrl}
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">Explorer</p>
                    <a
                      href={mainnet.explorerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-primary/80 hover:underline text-xs break-all transition-colors flex items-center gap-1"
                    >
                      <span className="flex-1">{mainnet.explorerUrl}</span>
                      <span className="flex-shrink-0">→</span>
                    </a>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-border/50">
                  <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3.5">
                    <p className="text-xs font-semibold mb-1.5 text-blue-700 dark:text-blue-400 flex items-center gap-1.5">
                      <span>⚡</span>
                      <span>Ready for Production?</span>
                    </p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Use the mainnet configuration above to deploy your application to production.
                    </p>
                  </div>
                </div>

                {/* Mainnet Wallets - Dropdown */}
                <div className="mt-6 pt-5 border-t border-border/50">
                  <button
                    onClick={() => setShowMainnetWallets(!showMainnetWallets)}
                    className="w-full flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-all border border-border/50 hover:border-border group"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
                        Mainnet Wallets
                      </span>
                      <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full font-semibold">
                        {faucet.category === "Non-EVM" ? "3" : "4"}
                      </span>
                    </div>
                    <ChevronDown 
                      className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${
                        showMainnetWallets ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  
                  <div 
                    className={`overflow-hidden transition-all duration-200 ease-in-out ${
                      showMainnetWallets ? 'max-h-96 opacity-100 mt-2' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="space-y-2">
                      {faucet.category === "Non-EVM" ? (
                        <>
                          <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted/70 transition-all border border-transparent hover:border-border/50">
                            <span className="text-xl flex-shrink-0">💜</span>
                            <span className="text-sm font-medium">Phantom</span>
                          </div>
                          <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted/70 transition-all border border-transparent hover:border-border/50">
                            <span className="text-xl flex-shrink-0">🌟</span>
                            <span className="text-sm font-medium">Solflare</span>
                          </div>
                          <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted/70 transition-all border border-transparent hover:border-border/50">
                            <span className="text-xl flex-shrink-0">⛓️</span>
                            <span className="text-sm font-medium">Backpack</span>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted/70 transition-all border border-transparent hover:border-border/50">
                            <span className="text-xl flex-shrink-0">🦊</span>
                            <span className="text-sm font-medium">MetaMask</span>
                          </div>
                          <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted/70 transition-all border border-transparent hover:border-border/50">
                            <span className="text-xl flex-shrink-0">🌈</span>
                            <span className="text-sm font-medium">Rainbow</span>
                          </div>
                          <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted/70 transition-all border border-transparent hover:border-border/50">
                            <span className="text-xl flex-shrink-0">🔷</span>
                            <span className="text-sm font-medium">Trust Wallet</span>
                          </div>
                          <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted/70 transition-all border border-transparent hover:border-border/50">
                            <span className="text-xl flex-shrink-0">💙</span>
                            <span className="text-sm font-medium">Coinbase Wallet</span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="minimal-card p-6">
            <h3 className="text-xl font-semibold mb-4">Frequently Asked Questions</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-semibold mb-2">What is a testnet faucet?</h4>
                <p className="text-sm text-muted-foreground">
                  A testnet faucet provides free test tokens for developers to test their
                  applications without using real cryptocurrency.
                </p>
              </div>
              <div>
                <h4 className="text-sm font-semibold mb-2">How often can I claim?</h4>
                <p className="text-sm text-muted-foreground">
                  You can claim once every {faucet.claimTime.toLowerCase()}. This cooldown helps
                  ensure fair distribution of test tokens.
                </p>
              </div>
              <div>
                <h4 className="text-sm font-semibold mb-2">Are these real tokens?</h4>
                <p className="text-sm text-muted-foreground">
                  No, these are testnet tokens with no real monetary value. They&apos;re only for
                  testing and development purposes.
                </p>
              </div>
              <div>
                <h4 className="text-sm font-semibold mb-2">Do I need to connect a wallet?</h4>
                <p className="text-sm text-muted-foreground">
                  No, you can manually enter your wallet address. Connecting your wallet just
                  makes it more convenient by autofilling your address.
                </p>
              </div>
              <div>
                <h4 className="text-sm font-semibold mb-2">What if the request fails?</h4>
                <p className="text-sm text-muted-foreground">
                  If your request fails, check that your address is valid for this network and
                  try again. You can also use the alternative option to visit the official
                  faucet.
                </p>
              </div>
              <div>
                <h4 className="text-sm font-semibold mb-2">Is there a limit on claims?</h4>
                <p className="text-sm text-muted-foreground">
                  Yes, there is a cooldown period of {faucet.claimTime} between claims to ensure
                  fair distribution among all users.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

