import { Button } from "./ui/button";
import { ExternalLink, Copy, Clock } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";
import Image from "next/image";

interface FaucetCardProps {
  id: string;
  name: string;
  chain: string;
  symbol: string;
  description: string;
  category: string;
  claimAmount: string;
  claimTime: string;
  faucetUrl: string;
  logo: string;
}

const FaucetCard = ({
  id,
  name,
  chain,
  symbol,
  faucetUrl,
  claimAmount,
  claimTime,
  logo,
}: FaucetCardProps) => {
  const handleCopy = () => {
    navigator.clipboard.writeText(faucetUrl);
    toast.success("Faucet URL copied!");
  };

  return (
    <div className="minimal-card p-6 hover:border-primary/50 transition-smooth">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-full flex items-center justify-center shadow-lg overflow-hidden bg-background">
              <Image
                src={`/logos/${logo}.svg`}
                alt={name}
                width={24}
                height={24}
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">{name}</h3>
              <p className="text-sm text-muted-foreground">{chain}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xl font-bold text-primary">{claimAmount}</p>
            <p className="text-xs text-muted-foreground">{symbol}</p>
            <div className="flex items-center justify-end gap-1 mt-1">
              <Clock className="h-3 w-3 text-muted-foreground" />
              <p className="text-xs text-muted-foreground">{claimTime}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Button
            asChild
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
            size="sm"
          >
            <a href={faucetUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-3 w-3 mr-2" />
              Open Faucet
            </a>
          </Button>
          <div className="flex gap-2">
            <Button
              asChild
              variant="outline"
              size="sm"
              className="flex-1 border-border hover:border-primary"
            >
              <Link href={`/claim/${id}`}>View Details</Link>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopy}
              className="border-border hover:border-primary"
              title="Copy faucet URL"
            >
              <Copy className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FaucetCard;
