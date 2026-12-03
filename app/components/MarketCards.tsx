
"use client";

import { useEffect, useState } from "react";
import MarketCard from "./MarketCard";

type Market = {
  icon: string;
  symbol: string;
  name: string;
  price: string;
  change: string;
  color: string;
};

type ApiMarket = {
  symbol?: string;
  price?: string | number;
  change?: string;
  color?: string;
};

const marketInfo: Record<string, { icon: string; name: string }> = {
  "XAU/USD": { icon: "🥇", name: "Gold" },
  "BTC/USD": { icon: "₿", name: "Bitcoin" },
  "EUR/USD": { icon: "💶", name: "Euro / US Dollar" },
  "GBP/USD": { icon: "💷", name: "British Pound" },
  "USD/JPY": { icon: "💴", name: "US Dollar / Yen" },
  OIL: { icon: "🛢️", name: "Crude Oil" },
};

export default function MarketCards() {
  const [markets, setMarkets] = useState<Market[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadPrices() {
      try {
        const res = await fetch("/api/market", {
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error("Market API request failed");
        }

        const data: ApiMarket[] = await res.json();

        if (!Array.isArray(data)) {
          throw new Error("Invalid market data");
        }

        const formatted: Market[] = data
          .filter((item) => item.symbol)
          .map((item) => {
            const symbol = item.symbol!;
            const info = marketInfo[symbol] ?? {
              icon: "📊",
              name: symbol,
            };

            return {
              icon: info.icon,
              symbol,
              name: info.name,
              price: String(item.price ?? "—"),
              change: item.change ?? "—",
              color: item.color ?? "text-gray-400",
            };
          });

        if (active) {
          setMarkets(formatted);
          setError(false);
        }
      } catch (err) {
        console.error("Failed to load market prices:", err);
        if (active) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadPrices();

    const timer = setInterval(loadPrices, 30000);

    return () => {
      active = false;
      clearInterval(timer);
    };
  }, []);

  if (loading && markets.length === 0) {
    return (
      <div className="grid grid-cols-2 gap-4">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="h-40 animate-pulse rounded-2xl border border-[#C8A96B]/15 bg-[#1B1B1B]"
          />
        ))}
      </div>
    );
  }

  if (markets.length === 0) {
    return (
      <div className="rounded-2xl border border-[#C8A96B]/20 bg-[#191815] p-6 text-center">
        <p className="text-sm text-[#B8B2A6]">
          {error
            ? "Unable to load market data. Please try again."
            : "Market data is currently unavailable."}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {markets.map((item) => (
        <MarketCard
          key={item.symbol}
          icon={item.icon}
          symbol={item.symbol}
          name={item.name}
          price={item.price}
          change={item.change}
          color={item.color}
        />
      ))}
    </div>
  );
}
