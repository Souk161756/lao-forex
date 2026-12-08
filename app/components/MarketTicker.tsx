
"use client";

import { useMarket } from "./MarketProvider";

const symbolNames: Record<string, string> = {
  "XAU/USD": "XAU/USD",
  "BTC/USD": "BTC/USD",
  "EUR/USD": "EUR/USD",
  "GBP/USD": "GBP/USD",
  "USD/JPY": "USD/JPY",
  OIL: "OIL",
};

export default function MarketTicker() {
  const { items, loading } = useMarket();

  return (
    <div className="overflow-hidden border-y border-white/10 bg-[#0d1325]">
      <div className="animate-marquee whitespace-nowrap py-3">
        {loading && items.length === 0 ? (
          <span className="mx-8 text-white/60">
            Loading market prices...
          </span>
        ) : items.length === 0 ? (
          <span className="mx-8 text-red-400">
            Market data temporarily unavailable
          </span>
        ) : (
          items.map((item) => (
            <span
              key={item.symbol}
              className="mx-8 inline-block font-semibold text-white"
            >
              {symbolNames[item.symbol] || item.symbol}

              <span className="ml-2 text-yellow-400">
                {item.price}
              </span>

              <span
                className={`ml-2 ${
                  item.color ||
                  (item.change.includes("-")
                    ? "text-rose-400"
                    : "text-emerald-400")
                }`}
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
