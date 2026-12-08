
"use client";

import MarketCard from "./MarketCard";
import { useMarket } from "./MarketProvider";

const marketInfo: Record<string, { icon: string; name: string }> = {
  "XAU/USD": { icon: "🥇", name: "Gold" },
  "BTC/USD": { icon: "₿", name: "Bitcoin" },
  "EUR/USD": { icon: "💶", name: "Euro / US Dollar" },
  "GBP/USD": { icon: "💷", name: "British Pound" },
  "USD/JPY": { icon: "💴", name: "US Dollar / Yen" },
  OIL: { icon: "🛢️", name: "Crude Oil" },
};

export default function MarketCards() {
  const { items, loading, error } = useMarket();

  if (loading && items.length === 0) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="h-40 animate-pulse rounded-2xl border border-[#C8A96B]/15 bg-[#1B1B1B]"
          />
        ))}
      </div>
    );
  }

  if (items.length === 0) {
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
      {items.map((item) => {
        const info = marketInfo[item.symbol] ?? {
          icon: "📊",
          name: item.symbol,
        };

        return (
          <MarketCard
            key={item.symbol}
            icon={info.icon}
            symbol={item.symbol}
            name={info.name}
            price={item.price}
            change={item.change}
            color={item.color || "text-gray-400"}
          />
        );
      })}
    </div>
  );
}
