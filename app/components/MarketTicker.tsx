
"use client";

import { useEffect, useState } from "react";

type MarketItem = {
  symbol: string;
  price: string;
  change: string;
  color?: string;
};

const symbolNames: Record<string, string> = {
  XAUUSD: "XAU/USD",
  EURUSD: "EUR/USD",
  BTCUSD: "BTC/USD",
  USOIL: "OIL",
};

export default function MarketTicker() {
  const [items, setItems] = useState<MarketItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const res = await fetch("/api/market", {
          cache: "no-store",
        });

        if (!res.ok) throw new Error("Market API error");

        const data = await res.json();

        if (!Array.isArray(data)) {
          throw new Error("Invalid market data");
        }

        if (active) {
          setItems(data);
          setError(false);
        }
      } catch {
        if (active) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    }

    load();

    const timer = setInterval(load, 30000);

    return () => {
      active = false;
      clearInterval(timer);
    };
  }, []);

  return (
    <div className="overflow-hidden bg-[#0d1325] border-y border-white/10">
      <div className="animate-marquee whitespace-nowrap py-3">
        {loading && items.length === 0 ? (
          <span className="mx-8 text-white/60">
            Loading live market prices...
          </span>
        ) : error && items.length === 0 ? (
          <span className="mx-8 text-red-400">
            Market data temporarily unavailable
          </span>
        ) : (
          items.map((item) => (
            <span
              key={item.symbol}
              className="mx-8 text-white font-semibold"
            >
              {symbolNames[item.symbol] || item.symbol}

              <span className="text-yellow-400 ml-2">
                {item.price}
              </span>

              <span
                className={`ml-2 ${
                  item.color
                    ? ""
                    : item.change.includes("-")
                    ? "text-red-400"
                    : "text-green-400"
                }`}
                style={{ color: item.color || undefined }}
              >
                {item.change}
              </span>
            </span>
          ))
        )}
      </div>
    </div>
  );
}
