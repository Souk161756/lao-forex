
"use client";

import Image from "next/image";
import TradingViewGold from "./TradingViewGold";
import MarketCards from "./MarketCards";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#111111]">

      {/* LUXURY BACKGROUND */}
      <div className="absolute inset-0 pointer-events-none">

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(200,169,107,0.10),transparent_45%)]" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(200,169,107,0.06),transparent_45%)]" />

        <div
          className="absolute -left-44 top-0 h-[650px] w-[650px] rounded-full blur-[180px]"
          style={{
            background: "rgba(200,169,107,0.07)",
          }}
        />

        <div
          className="absolute right-[-150px] top-28 h-[650px] w-[650px] rounded-full blur-[180px]"
          style={{
            background: "rgba(230,211,163,0.05)",
          }}
        />

      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-20 pb-20">

        {/* LIVE MARKET TICKER */}
        <div className="mb-10 overflow-hidden rounded-2xl border border-[#C8A96B]/20 bg-[#1B1B1B]/80 backdrop-blur-xl">

          <div className="flex whitespace-nowrap py-4 animate-[ticker_30s_linear_infinite]">

            {[
              "🥇 XAU/USD 3,352.84 ▲0.62%",
              "₿ BTC/USD 114,250 ▲1.25%",
              "💶 EUR/USD 1.1745 ▲0.08%",
              "🛢️ OIL 71.82 ▼0.42%",
              "🇺🇸 DXY 98.35 ▼0.18%",
              "🥈 SILVER 38.12 ▲0.55%",
              "🥇 XAU/USD 3,352.84 ▲0.62%",
              "₿ BTC/USD 114,250 ▲1.25%",
              "💶 EUR/USD 1.1745 ▲0.08%",
              "🛢️ OIL 71.82 ▼0.42%",
              "🇺🇸 DXY 98.35 ▼0.18%",
              "🥈 SILVER 38.12 ▲0.55%",
            ].map((item, i) => (
              <div
                key={i}
                className="mx-10 text-sm font-semibold text-[#E6D3A3]"
              >
                {item}
              </div>
            ))}

          </div>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr]">

          {/* LEFT CONTENT */}
          <div>

            {/* COMMUNITY BADGE */}
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#C8A96B]/30 bg-[#C8A96B]/10 px-6 py-3">

              <span className="h-3 w-3 animate-pulse rounded-full bg-[#C8A96B]" />

              <span className="font-bold text-[#E6D3A3]">
                ຊຸມຊົນນັກເທຣດຄົນລາວ
              </span>

            </div>

            {/* MAIN HEADING */}
            <h1 className="text-5xl font-black leading-tight text-[#F5F2EB] lg:text-7xl">

              ເທຣດ{" "}

              <span className="bg-gradient-to-r from-[#E6D3A3] via-[#C8A96B] to-[#A9874E] bg-clip-text text-transparent">
                Forex
              </span>

              <br />

              ຢ່າງມືອາຊີບ

            </h1>

            {/* DESCRIPTION */}
            <p className="mt-8 max-w-xl text-lg leading-10 text-[#B8B2A6]">

              LaoForex ລວບລວມ Broker ຊັ້ນນຳ,
              Cashback,
              Bonus,
              ຂ່າວ Forex,
              ບົດຮຽນ
              ແລະເຄື່ອງມືການເທຣດ
              ສຳລັບຄົນລາວໃນບ່ອນດຽວ.

            </p>

            {/* BUTTONS */}
            <div className="mt-10 flex flex-wrap gap-5">

              <a
                href="#brokers"
                className="rounded-xl px-9 py-4 font-bold text-[#111111] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_35px_rgba(200,169,107,0.25)]"
                style={{
                  background:
                    "linear-gradient(135deg,#E6D3A3,#C8A96B)",
                  boxShadow:
                    "0 10px 35px rgba(200,169,107,0.18)",
                }}
              >
                🚀 ເລີ່ມເທຣດ
              </a>

              <a
                href="/blog"
                className="rounded-xl border border-[#C8A96B]/30 bg-[#1B1B1B] px-9 py-4 font-bold text-[#E6D3A3] transition duration-300 hover:-translate-y-1 hover:border-[#C8A96B] hover:bg-[#25221C]"
              >
                📚 ຮຽນ Forex
              </a>

            </div>

            {/* STATISTICS */}
            <div className="mt-14 grid grid-cols-3 gap-3 sm:gap-5">

              <div className="rounded-2xl border border-[#C8A96B]/20 bg-[#1B1B1B] p-4 sm:p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-[#C8A96B]/60">

                <div className="text-3xl font-black text-[#C8A96B] sm:text-4xl">
                  20K+
                </div>

                <div className="mt-2 text-sm text-[#A5A197]">
                  ນັກເທຣດ
                </div>

              </div>

              <div className="rounded-2xl border border-[#C8A96B]/20 bg-[#1B1B1B] p-4 sm:p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-[#C8A96B]/60">

                <div className="text-3xl font-black text-[#C8A96B] sm:text-4xl">
                  $2M+
                </div>

                <div className="mt-2 text-sm text-[#A5A197]">
                  Cashback
                </div>

              </div>

              <div className="rounded-2xl border border-[#C8A96B]/20 bg-[#1B1B1B] p-4 sm:p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-[#C8A96B]/60">

                <div className="text-3xl font-black text-[#C8A96B] sm:text-4xl">
                  24/7
                </div>

                <div className="mt-2 text-sm text-[#A5A197]">
                  ບໍລິການ
                </div>

              </div>

            </div>

          </div>

          {/* RIGHT CONTENT */}
          <div>

            {/* MARKET CARDS */}
            <div className="mb-6">
              <MarketCards />
            </div>

            {/* TRADING DASHBOARD */}
            <div className="hero-card hero-glow overflow-hidden rounded-[28px] border border-[#C8A96B]/25 bg-[#1B1B1B] shadow-2xl transition-all duration-500 hover:border-[#C8A96B]/50">

              {/* DASHBOARD HEADER */}
              <div className="flex items-center justify-between border-b border-[#C8A96B]/15 px-7 py-5">

                <div>

                  <p className="text-sm text-[#A5A197]">
                    ຕະຫຼາດສົດ
                  </p>

                  <h2 className="text-3xl font-black text-[#F5F2EB]">
                    XAU/USD
                  </h2>

                </div>

                <div className="rounded-full border border-[#C8A96B]/20 bg-[#C8A96B]/10 px-5 py-2">

                  <span className="font-bold text-[#C8A96B]">
                    ● LIVE
                  </span>

                </div>

              </div>

              {/* TRADINGVIEW */}
              <div className="p-4">

                <div className="overflow-hidden rounded-2xl border border-[#C8A96B]/20 transition-all duration-300 hover:border-[#C8A96B]/60">

                  <TradingViewGold />

                </div>

              </div>

              {/* MARKET INFORMATION */}
              <div className="grid grid-cols-3 gap-3 px-4 pb-4">

                <div className="rounded-2xl border border-[#C8A96B]/15 bg-[#25221C] p-4 sm:p-5">

                  <div className="text-xs uppercase tracking-wider text-[#A5A197]">
                    ສະຖານະ
                  </div>

                  <div className="mt-3 text-xl font-black text-[#C8A96B] sm:text-2xl">
                    ເປີດ
                  </div>

                </div>

                <div className="rounded-2xl border border-[#C8A96B]/15 bg-[#25221C] p-4 sm:p-5">

                  <div className="text-xs uppercase tracking-wider text-[#A5A197]">
                    Session
                  </div>

                  <div className="mt-3 text-xl font-black text-[#F5F2EB] sm:text-2xl">
                    London
                  </div>

                </div>

                <div className="rounded-2xl border border-[#C8A96B]/15 bg-[#25221C] p-4 sm:p-5">

                  <div className="text-xs uppercase tracking-wider text-[#A5A197]">
                    Trend
                  </div>

                  <div className="mt-3 text-xl font-black text-[#C8A96B] sm:text-2xl">
                    Bullish
                  </div>

                </div>

              </div>

              {/* RECOMMENDED BROKERS */}
              <div className="border-t border-[#C8A96B]/15 px-6 py-5">

                <div className="mb-4 font-medium text-[#A5A197]">
                  ໂບຣກເກີແນະນຳ
                </div>

                <div className="grid grid-cols-4 gap-3">

                  {[
                    { name: "XM", image: "/brokers/xm.png" },
                    { name: "Exness", image: "/brokers/exness.png" },
                    { name: "IUX", image: "/brokers/iux.png" },
                    { name: "HFM", image: "/brokers/hfm.png" },
                  ].map((broker) => (

                    <div
                      key={broker.name}
                      className="flex items-center justify-center rounded-xl border border-[#C8A96B]/15 bg-[#25221C] p-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#C8A96B]/60"
                    >

                      <Image
                        src={broker.image}
                        alt={broker.name}
                        width={110}
                        height={40}
                        className="h-8 w-auto object-contain"
                      />

                    </div>

                  ))}

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
