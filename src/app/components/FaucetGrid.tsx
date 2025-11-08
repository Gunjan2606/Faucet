"use client";

import { useState, useMemo } from "react";
 import { Input } from "./ui/input";
import { Search } from "lucide-react";
import FaucetCard from "./FaucetCard";
import faucetsData from "../data/faucets.json";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

const FaucetGrid = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const categories = useMemo(() => {
    const cats = new Set(faucetsData.map((f) => f.category));
    return ["all", ...Array.from(cats)];
  }, []);

  const filteredFaucets = useMemo(() => {
    return faucetsData.filter((faucet) => {
      const matchesSearch =
        faucet.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faucet.chain.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faucet.symbol.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        categoryFilter === "all" || faucet.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, categoryFilter]);

  return (
    <section id="faucets" className="py-16 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search networks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-card border-border focus:border-primary transition-smooth"
            />
          </div>

          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-full md:w-[180px] bg-card border-border">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {filteredFaucets.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No faucets found matching your search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredFaucets.map((faucet) => (
              <FaucetCard key={faucet.id} {...faucet} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default FaucetGrid;
