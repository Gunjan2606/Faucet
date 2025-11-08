"use client";

import Image from "next/image";
import faucetsData from "../data/faucets.json";

const ChainIconsBar = () => {
  // Duplicate the array for seamless infinite scroll
  const duplicatedFaucets = [...faucetsData, ...faucetsData];

  return (
    <section className="py-8 border-y border-border overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-8">
          <span className="text-sm text-muted-foreground whitespace-nowrap shrink-0">
            Supported Networks:
          </span>
          <div className="flex-1 overflow-hidden">
            <div 
              className="flex items-center gap-6"
              style={{
                animation: "marquee 30s linear infinite",
                width: "fit-content"
              }}
            >
              {duplicatedFaucets.map((faucet, index) => (
                <div
                  key={`${faucet.id}-${index}`}
                  className="flex items-center gap-2 whitespace-nowrap group cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform overflow-hidden bg-background">
                    <Image
                      src={`/logos/${faucet.logo}.svg`}
                      alt={faucet.name}
                      width={32}
                      height={32}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="text-sm text-foreground/80 group-hover:text-primary transition-smooth">
                    {faucet.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChainIconsBar;
