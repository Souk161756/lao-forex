
"use client";

import Image from "next/image";
import TradingViewGold from "./TradingViewGold";
import MarketCards from "./MarketCards";

const brokers = [
  { name: "XM", image: "/brokers/xm.png" },
  { name: "Exness", image: "/brokers/exness.png" },
  { name: "IUX", image: "/brokers/iux.png" },
  { name: "HFM", image: "/brokers/hfm.png" },
];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#090909] text-white">
      {/* Luxury background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[-180px] top-[-180px] h-[500px] w-[500px] rounded-full bg-[#C8A96B]/10 blur-[150px]" />
        <div className="absolute right-[-160px] top-[250px] h-[500px] w-[500px] rounded-full bg-[#C8A96B]/[0.07] blur-[160px]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.025),transparent_35%)]" />
      </div>

      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">

          {/* LEFT: INTRODUCTION */}
          <div className="max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#C8A96B]/30 bg-[#C8A96B]/[0.08] px-5 py-2.5">
              <span className="h-2 w-2 rounded-full bg-[#D9BC78] shadow-[0_0_12px_#D9BC78]" />
              <span className="text-sm font-semibold tracking-wide text-[#E6D3A3]">
                ຊຸມຊົນນັກເທຣດຄົນລາວ
              </span>
            </div>

            <p className="mb-5 text-xs font-bold uppercase tracking-[0.28em] text-[#C8A96B]">
              Your Trading. Your Advantage.
            </p>

            <h1 className="text-4xl font-black leading-[1.25] tracking-tight text-[#F5F2EB] sm:text-5xl lg:text-6xl xl:text-7xl">
              ເທຣດ Forex
              <span className="mt-2 block bg-gradient-to-r from-[#F0DDAA] via-[#C8A96B] to-[#9E7B43] bg-clip-text text-transparent">
                ຢ່າງມືອາຊີບ
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#AAA69D] sm:text-lg">
              LaoForex ແຫຼ່ງລວບລວມຂໍ້ມູນ Broker,
              Cashback, Bonus, ຂ່າວ Forex, ບົດຮຽນ
              ແລະເຄື່ອງມືການເທຣດ ສຳລັບຄົນລາວໃນບ່ອນດຽວ.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#brokers"
                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#E6D3A3] to-[#B89555] px-7 py-4 font-bold text-[#17130B] shadow-[0_8px_28px_rgba(200,169,107,0.18)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_35px_rgba(200,169,107,0.3)]"
              >
                ເບິ່ງ Broker ແນະນຳ
                <span className="ml-2">→</span>
              </a>

              <a
                href="/blog"
                className="inline-flex items-center justify-center rounded-xl border border-[#C8A96B]/35 bg-white/[0.025] px-7 py-4 font-semibold text-[#E6D3A3] transition duration-300 hover:-translate-y-1 hover:border-[#C8A96B] hover:bg-[#C8A96B]/[0.08]"
              >
                ຮຽນຮູ້ Forex
              </a>
            </div>

            {/* TRUST / SERVICE POINTS */}
            <div className="mt-12 grid grid-cols-3 border-t border-[#C8A96B]/20 pt-7">
              <div className="pr-3">
                <div className="text-lg font-bold text-[#E6D3A3] sm:text-xl">
                  Broker
                </div>
                <p className="mt-1 text-xs leading-5 text-[#88847B] sm:text-sm">
                  ປຽບທຽບໂບກເກີ
                </p>
              </div>

              <div className="border-x border-[#C8A96B]/20 px-3">
                <div className="text-lg font-bold text-[#E6D3A3] sm:text-xl">
                  Cashback
                </div>
                <p className="mt-1 text-xs leading-5 text-[#88847B] sm:text-sm">
                  ສິດປະໂຫຍດນັກເທຣດ
                </p>
              </div>

              <div className="pl-3">
                <div className="text-lg font-bold text-[#E6D3A3] sm:text-xl">
                  Tools
                </div>
                <p className="mt-1 text-xs leading-5 text-[#88847B] sm:text-sm">
                  ເຄື່ອງມືຄຳນວນ
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT: MARKET DASHBOARD */}
          <div className="min-w-0 space-y-5">
            <MarketCards />

            <div className="overflow-hidden rounded-3xl border border-[#C8A96B]/25 bg-[#141414] shadow-[0_25px_80px_rgba(0,0,0,0.45)]">
              <div className="flex items-center justify-between border-b border-[#C8A96B]/20 px-5 py-5 sm:px-7">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A69B82]">
                    Trading Chart
                  </p>
                  <h2 className="mt-1 text-2xl font-black text-[#F5F2EB] sm:text-3xl">
                    XAU/USD
                  </h2>
                  <p className="mt-1 text-xs text-[#77736B]">
                    Gold Market · TradingView
                  </p>
                </div>

                <div className="rounded-full border border-[#C8A96B]/30 bg-[#C8A96B]/[0.08] px-4 py-2">
                  <span className="text-xs font-bold tracking-wider text-[#D9BC78]">
                    MARKET CHART
                  </span>
                </div>
              </div>

              <div className="p-3 sm:p-5">
                <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0B0B]">
                  <TradingViewGold />
                </div>
              </div>

              <div className="border-t border-[#C8A96B]/15 px-5 py-5 sm:px-7">
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-sm font-semibold text-[#D8D1C3]">
                    Broker Partners
                  </p>
                  <span className="text-xs text-[#8E8779]">
                    Explore brokers
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-2 sm:gap-3">
                  {brokers.map((broker) => (
                    <div
                      key={broker.name}
                      className="flex h-14 items-center justify-center rounded-xl border border-[#C8A96B]/15 bg-[#1D1C19] px-2 transition duration-300 hover:border-[#C8A96B]/50 hover:bg-[#25221C]"
                    >
                      <Image
                        src={broker.image}
                        alt={`${broker.name} broker logo`}
                        width={110}
                        height={40}
                        className="h-7 w-auto max-w-full object-contain"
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
