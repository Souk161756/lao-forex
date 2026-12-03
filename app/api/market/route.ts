
import { NextResponse } from "next/server";

const API_KEY = process.env.TWELVE_DATA_API_KEY;

const SYMBOLS = [
  { symbol: "XAU/USD", apiSymbol: "XAU/USD" },
  { symbol: "BTC/USD", apiSymbol: "BTC/USD" },
  { symbol: "EUR/USD", apiSymbol: "EUR/USD" },
  { symbol: "GBP/USD", apiSymbol: "GBP/USD" },
  { symbol: "USD/JPY", apiSymbol: "USD/JPY" },
  { symbol: "OIL", apiSymbol: "WTI" },
];

export async function GET() {
  if (!API_KEY) {
    return NextResponse.json(
      { error: "Missing TWELVE_DATA_API_KEY" },
      { status: 500 }
    );
  }

  try {
    const results = await Promise.all(
      SYMBOLS.map(async (item) => {
        const url = new URL("https://api.twelvedata.com/quote");
        url.searchParams.set("symbol", item.apiSymbol);
        url.searchParams.set("apikey", API_KEY);

        const response = await fetch(url.toString(), {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error(`Twelve Data request failed: ${item.symbol}`);
        }

        const data = await response.json();

        if (data.status === "error" || !data.close) {
          return {
            symbol: item.symbol,
            price: "Unavailable",
            change: "—",
            color: "text-gray-400",
          };
        }

        const changeValue = Number(data.percent_change ?? 0);
        const sign = changeValue > 0 ? "+" : "";

        return {
          symbol: item.symbol,
          price: Number(data.close).toLocaleString("en-US", {
            maximumFractionDigits: 5,
          }),
          change: `${sign}${changeValue.toFixed(2)}%`,
          color:
            changeValue > 0
              ? "text-emerald-400"
              : changeValue < 0
              ? "text-rose-400"
              : "text-gray-400",
        };
      })
    );

    return NextResponse.json(results, {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    });
  } catch (error) {
    console.error("Market API error:", error);

    return NextResponse.json(
      { error: "Unable to fetch market data" },
      { status: 502 }
    );
  }
}
