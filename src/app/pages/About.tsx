import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Droplets, Target, Users, Zap } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Droplets,
      title: "Multi-Chain Support",
      description: "Access faucets for all major blockchain networks in one place",
    },
    {
      icon: Zap,
      title: "Instant Access",
      description: "Quick and easy token claims without complicated processes",
    },
    {
      icon: Users,
      title: "Developer Friendly",
      description: "Built by developers, for developers building the future",
    },
    {
      icon: Target,
      title: "Always Updated",
      description: "We keep our faucet list current with the latest testnets",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold">
              About <span className="text-primary">ChainFaucet Hub</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Your one-stop platform for blockchain testnet tokens
            </p>
          </div>

          <Card className="glass-strong">
            <CardHeader>
              <CardTitle className="text-2xl">Our Mission</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-foreground/80">
              <p>
                ChainFaucet Hub was created to simplify the process of obtaining testnet tokens
                for blockchain developers and enthusiasts. We understand the frustration of
                searching for reliable faucets across different networks, which is why we've
                centralized everything in one beautiful, easy-to-use platform.
              </p>
              <p>
                Whether you're building on Ethereum, Solana, Polygon, or any other blockchain,
                we've got you covered with curated, working faucets that actually deliver tokens.
              </p>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="glass-strong hover:scale-105 transition-smooth">
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription className="text-base">{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>

          <Card className="glass-strong border-primary/30">
            <CardHeader>
              <CardTitle className="text-2xl">Why Use Testnet Tokens?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-foreground/80">
              <p>
                Testnet tokens allow developers to test smart contracts, dApps, and blockchain
                integrations without risking real funds. They're essential for:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Testing smart contract deployments and interactions</li>
                <li>Developing and debugging decentralized applications</li>
                <li>Learning blockchain development without financial risk</li>
                <li>Conducting security audits and penetration testing</li>
                <li>Experimenting with new blockchain features</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default About;
