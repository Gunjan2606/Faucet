import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border/50 mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col items-center justify-center gap-2">
          <p className="text-sm text-muted-foreground flex items-center gap-2">
            © 2025 ChainFaucet Hub | Built with love <Heart className="h-4 w-4 text-primary animate-pulse" />
          </p>
          <p className="text-xs text-muted-foreground">
            Testnet only — no real funds
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
