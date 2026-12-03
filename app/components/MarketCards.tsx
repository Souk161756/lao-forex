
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

const marketInfo: Record<
  string,
  { icon: string; name: string }
> = {
  "XAU/USD": { icon: "🥇", name: "Gold" },
  XAUUSD: { icon: "🥇", name: "Gold" },
  "EUR/USD": { icon: "💶", name: "Euro / US Dollar" },
  EURUSD: { icon: "💶", name: "Euro / US Dollar" },
  "BTC/USD": { icon: "₿", name: "Bitcoin" },
  BTCUSD: { icon: "₿", name: "Bitcoin" },
  "USOIL": { icon: "🛢️", name: "Crude Oil" },
  WTI: { icon: "🛢️", name: "Crude Oil" },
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
          throw new Error("Failed to fetch market prices");
        }

        const data: ApiMarket[] = await res.json();

        if (!Array.isArray(data)) {
          throw new Error("Invalid market data");
        }

        const formatted = data.map((item) => {
          const symbol = item.symbol ?? "";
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
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="h-28 animate-pulse rounded-2xl border border-white/10 bg-white/[0.03]"
          />
        ))}
      </div>
    );
  }

  if (markets.length === 0) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center">
        <p className="text-sm text-gray-400">
          {error
            ? "Unable to load market prices. Please try again."
            : "Market data is currently unavailable."}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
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
