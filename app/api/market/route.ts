
import { NextResponse } from "next/server";

export const revalidate = 1800;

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
    console.error("Missing TWELVE_DATA_API_KEY");

    return NextResponse.json(
      { error: "Market API key is not configured" },
      { status: 500 }
    );
  }

  const results = await Promise.all(
    SYMBOLS.map(async (item) => {
      try {
        const url = new URL("https://api.twelvedata.com/quote");

        url.searchParams.set("symbol", item.apiSymbol);
        url.searchParams.set("apikey", API_KEY);

        const response = await fetch(url.toString(), {
          next: { revalidate: 1800 },
          signal: AbortSignal.timeout(10000),
        });

        const data = await response.json();

        if (
          !response.ok ||
          data.status === "error" ||
          !data.close
        ) {
          console.error(
            `Failed ${item.symbol}:`,
            data.message || data.code || response.status
          );

          return {
            symbol: item.symbol,
            price: "Unavailable",
            change: "—",
            color: "text-gray-400",
          };
        }

        const price = Number(data.close);
        const changeValue = Number(data.percent_change ?? 0);

        if (!Number.isFinite(price)) {
          throw new Error("Invalid market price");
        }

        const sign = changeValue > 0 ? "+" : "";

        return {
          symbol: item.symbol,
          price: price.toLocaleString("en-US", {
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
      } catch (error) {
        console.error(
          `Market fetch failed: ${item.symbol}`,
          error
        );

        return {
          symbol: item.symbol,
          price: "Unavailable",
          change: "—",
          color: "text-gray-400",
        };
      }
    })
  );

  return NextResponse.json(results);
}
