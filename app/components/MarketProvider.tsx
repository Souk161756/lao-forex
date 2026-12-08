
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type MarketItem = {
  symbol: string;
  price: string;
  change: string;
  color?: string;
};

type MarketContextType = {
  items: MarketItem[];
  loading: boolean;
  error: boolean;
};

const MarketContext = createContext<MarketContextType | null>(null);

export function MarketProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<MarketItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadMarket() {
      try {
        const response = await fetch("/api/market");

        if (!response.ok) {
          throw new Error("Market API request failed");
        }

        const data: MarketItem[] = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Invalid market data");
        }

        if (active) {
          setItems(data);
          setError(data.every((item) => item.price === "Unavailable"));
        }
      } catch (err) {
        console.error("Market provider error:", err);
        if (active) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadMarket();

    // Update every 30 minutes
    const timer = setInterval(loadMarket, 30 * 60 * 1000);

    return () => {
      active = false;
      clearInterval(timer);
    };
  }, []);

  return (
    <MarketContext.Provider value={{ items, loading, error }}>
      {children}
    </MarketContext.Provider>
  );
}

export function useMarket() {
  const context = useContext(MarketContext);

  if (!context) {
    throw new Error("useMarket must be used inside MarketProvider");
  }

  return context;
}
