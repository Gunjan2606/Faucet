"use client";

import { Button } from "./ui/button";
import { ArrowDown } from "lucide-react";

const HeroSection = () => {
  const scrollToFaucets = () => {
    const faucetsSection = document.getElementById("faucets");
    faucetsSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative py-32 flex items-center justify-center">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
        <div className="space-y-6 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Get Free Test Tokens for{" "}
            <span className="text-primary">Any Blockchain</span>
          </h1>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Access testnet faucets for multiple blockchain networks. 
            Start building without spending real funds.
          </p>
          
          <Button 
            size="lg" 
            onClick={scrollToFaucets}
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8"
          >
            Explore Faucets
            <ArrowDown className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
