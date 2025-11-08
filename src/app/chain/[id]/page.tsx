"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Footer from "../../components/Footer";
import { Button } from "../../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { ExternalLink, ArrowLeft, Copy } from "lucide-react";
import faucetsData from "../../data/faucets.json";
import { toast } from "sonner";

export default function ChainDetail() {
  const params = useParams();
  const id = params?.id as string;
  const faucet = faucetsData.find((f) => f.id === id);

  if (!faucet) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Faucet Not Found</h1>
          <Link href="/">
            <Button>Back to Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copied to clipboard!`);
  };

  return (
    <div className="min-h-screen pt-16">
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
        <Link href="/">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Faucets
          </Button>
        </Link>

        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <div className="w-24 h-24 rounded-2xl flex items-center justify-center mx-auto shadow-2xl overflow-hidden bg-background p-4">
              <Image
                src={`/logos/${faucet.logo}.svg`}
                alt={faucet.name}
                width={96}
                height={96}
                className="w-full h-full object-contain"
              />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold">{faucet.name}</h1>
            <p className="text-xl text-muted-foreground">{faucet.description}</p>
          </div>

          <Card className="glass-strong">
            <CardHeader>
              <CardTitle>Network Information</CardTitle>
              <CardDescription>Details and endpoints for {faucet.chain}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Network Name</p>
                  <p className="font-semibold">{faucet.chain}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Symbol</p>
                  <p className="font-semibold">{faucet.symbol}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Category</p>
                  <p className="font-semibold">{faucet.category}</p>
                </div>
                {faucet.chainId && (
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Chain ID</p>
                    <p className="font-semibold">{faucet.chainId}</p>
                  </div>
                )}
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Claim Amount</p>
                  <p className="font-semibold text-primary">{faucet.claimAmount}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Claim Interval</p>
                  <p className="font-semibold text-secondary">{faucet.claimTime}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-strong">
            <CardHeader>
              <CardTitle>RPC Endpoint</CardTitle>
              <CardDescription>Use this RPC URL to connect to the network</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2 items-center">
                <code className="flex-1 p-3 rounded-lg bg-muted text-sm break-all">
                  {faucet.rpcUrl}
                </code>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => copyToClipboard(faucet.rpcUrl, "RPC URL")}
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-strong">
            <CardHeader>
              <CardTitle>Block Explorer</CardTitle>
              <CardDescription>View transactions and addresses on the explorer</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2 items-center">
                <code className="flex-1 p-3 rounded-lg bg-muted text-sm break-all">
                  {faucet.explorerUrl}
                </code>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => copyToClipboard(faucet.explorerUrl, "Explorer URL")}
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-strong border-primary/30">
            <CardHeader>
              <CardTitle>Claim Instructions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ol className="list-decimal list-inside space-y-2 text-foreground/80">
                <li>Click the "Visit Faucet" button below</li>
                <li>Connect your wallet or enter your address</li>
                <li>Complete any verification (if required)</li>
                <li>Claim your test tokens</li>
                <li>Wait for the transaction to confirm</li>
              </ol>
              <Button
                className="w-full bg-gradient-primary hover:opacity-90 transition-smooth font-semibold"
                onClick={() => window.open(faucet.faucetUrl, "_blank")}
              >
                Visit Faucet
                <ExternalLink className="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}

