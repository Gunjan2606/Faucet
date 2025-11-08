"use client";

import Link from "next/link";
import { Droplets } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-8">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
              <Droplets className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold">ChainFaucet Hub</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm text-foreground/80 hover:text-primary transition-smooth">
              Home
            </Link>
            <Link href="/about" className="text-sm text-foreground/80 hover:text-primary transition-smooth">
              About
            </Link>
            <Link href="/contact" className="text-sm text-foreground/80 hover:text-primary transition-smooth">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
