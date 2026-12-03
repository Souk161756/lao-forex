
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

const features = [
  {
    number: "01",
    title: "Broker Reviews",
    detail: "ປຽບທຽບໂບຣກເກີ",
  },
  {
    number: "02",
    title: "Trading Tools",
    detail: "ເຄື່ອງມືການເທຣດ",
  },
  {
    number: "03",
    title: "Forex Knowledge",
    detail: "ຄວາມຮູ້ Forex",
  },
];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0B0B0A] text-[#F5F2EB]">

      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_12%_12%,rgba(200,169,107,0.12),transparent_40%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_90%_65%,rgba(200,169,107,0.08),transparent_42%)]" />
        <div className="absolute inset-0 opacity-[0.025] [background-image:linear-gradient(rgba(200,169,107,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(200,169,107,0.3)_1px,transparent_1px)] [background-size:64px_64px]" />
        <div className="absolute -left-48 top-20 h-[420px] w-[420px] rounded-full bg-[#C8A96B]/10 blur-[150px]" />
        <div className="absolute -right-48 bottom-0 h-[460px] w-[460px] rounded-full bg-[#C8A96B]/10 blur-[150px]" />
      </div>

      <div className="mx-auto max-w-[1440px] px-5 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-14 lg:px-10 lg:pt-16">

        {/* MAIN LAYOUT */}
        <div className="grid items-start gap-12 lg:grid-cols-[0.86fr_1.14fr] lg:gap-12 xl:gap-16">

          {/* LEFT: BRAND INTRO */}
          <div className="relative z-10 min-w-0 lg:sticky lg:top-24 lg:pt-8">

            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#C8A96B]/30 bg-[#C8A96B]/[0.07] px-4 py-2.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C8A96B] opacity-40" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#C8A96B]" />
              </span>
              <span className="text-xs font-bold tracking-[0.1em] text-[#E6D3A3] sm:text-sm">
                ຊຸມຊົນນັກເທຣດຄົນລາວ
              </span>
            </div>

            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#C8A96B]">
              Welcome to LaoForex
            </p>

            <h1 className="max-w-2xl text-5xl font-black leading-[1.12] tracking-tight sm:text-6xl xl:text-[72px]">
              ເທຣດ
              <span className="block bg-gradient-to-r from-[#F1DDAA] via-[#C8A96B] to-[#A9874E] bg-clip-text text-transparent">
                Forex
              </span>
              <span className="block text-[#F5F2EB]">
                ຢ່າງມືອາຊີບ
              </span>
            </h1>

            <div className="mt-7 h-[2px] w-20 bg-gradient-to-r from-[#E6D3A3] to-transparent" />

            <p className="mt-7 max-w-xl text-base leading-8 text-[#B8B2A6] sm:text-lg sm:leading-9">
              LaoForex ລວບລວມ Broker ຊັ້ນນຳ,
              Cashback, Bonus, ຂ່າວ Forex,
              ບົດຮຽນ ແລະເຄື່ອງມືການເທຣດ
              ເພື່ອຊ່ວຍໃຫ້ຄົນລາວເຂົ້າເຖິງຂໍ້ມູນ
              ແລະຮຽນຮູ້ການເທຣດໃນບ່ອນດຽວ.
            </p>

            {/* ACTION BUTTONS */}
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#brokers"
                className="group inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#E6D3A3] to-[#C8A96B] px-6 py-4 font-extrabold text-[#15130F] shadow-[0_10px_35px_rgba(200,169,107,0.18)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(200,169,107,0.3)]"
              >
                <span>🚀 ເລີ່ມເທຣດ</span>
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>

              <a
                href="/blog"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#C8A96B]/35 bg-white/[0.03] px-6 py-4 font-bold text-[#E6D3A3] transition duration-300 hover:-translate-y-1 hover:border-[#C8A96B] hover:bg-[#C8A96B]/10"
              >
                📚 ຮຽນ Forex
              </a>
            </div>

            {/* FEATURES */}
            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {features.map((item) => (
                <div
                  key={item.number}
                  className="rounded-xl border border-[#C8A96B]/15 bg-white/[0.025] p-4 transition duration-300 hover:border-[#C8A96B]/40 hover:bg-[#C8A96B]/[0.06]"
                >
                  <span className="text-xs font-bold tracking-widest text-[#C8A96B]">
                    {item.number}
                  </span>
                  <p className="mt-2 text-sm font-bold text-[#F5F2EB]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs text-[#89847A]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* BRAND SIGNATURE */}
            <div className="mt-9 hidden items-center gap-3 lg:flex">
              <div className="h-px w-10 bg-[#C8A96B]/50" />
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#8F805F]">
                Trade With Knowledge
              </span>
            </div>
          </div>

          {/* RIGHT: TRADING DASHBOARD */}
          <div className="relative min-w-0">

            <div className="absolute -inset-4 rounded-[32px] bg-[#C8A96B]/[0.045] blur-2xl" />

            <div className="relative space-y-5">

              {/* MARKET OVERVIEW */}
              <section className="rounded-[24px] border border-[#C8A96B]/20 bg-[#151513]/90 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.25)] sm:p-5">

                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#C8A96B]">
                      Market Overview
                    </p>
                    <h2 className="mt-1 text-xl font-bold text-[#F5F2EB]">
                      ພາບລວມຕະຫຼາດ
                    </h2>
                  </div>

                  <span className="rounded-full border border-[#C8A96B]/20 bg-[#C8A96B]/[0.07] px-3 py-1.5 text-[10px] font-bold tracking-wider text-[#D7BD83]">
                    MARKET WATCH
                  </span>
                </div>

                <MarketCards />

              </section>

              {/* TRADINGVIEW CHART */}
              <section className="overflow-hidden rounded-[24px] border border-[#C8A96B]/25 bg-[#151513] shadow-[0_25px_80px_rgba(0,0,0,0.4)]">

                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#C8A96B]/15 px-5 py-5 sm:px-7">

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A5A197]">
                      Trading Chart
                    </p>
                    <h2 className="mt-1 text-2xl font-black tracking-tight text-[#F5F2EB] sm:text-3xl">
                      XAU/USD
                    </h2>
                    <p className="mt-1 text-xs text-[#89847A]">
                      Gold vs US Dollar
                    </p>
                  </div>

                  <div className="flex items-center gap-2 rounded-full border border-[#C8A96B]/25 bg-[#C8A96B]/[0.08] px-3 py-2">
                    <span className="h-2 w-2 rounded-full bg-[#C8A96B]" />
                    <span className="text-[10px] font-bold tracking-widest text-[#E6D3A3]">
                      TRADINGVIEW
                    </span>
                  </div>

                </div>

                <div className="p-3 sm:p-5">
                  <div className="overflow-hidden rounded-xl border border-white/[0.07] bg-[#0D0D0C]">
                    <TradingViewGold />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#C8A96B]/15 px-5 py-4 sm:px-7">
                  <div>
                    <p className="text-xs text-[#89847A]">
                      Trading market
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#E6D3A3]">
                      Gold · XAU/USD
                    </p>
                  </div>

                  <p className="text-xs text-[#89847A]">
                    Chart provided by TradingView
                  </p>
                </div>

              </section>

              {/* BROKER PARTNERS */}
              <section className="rounded-[22px] border border-[#C8A96B]/20 bg-[#151513]/90 p-5 shadow-[0_15px_45px_rgba(0,0,0,0.2)] sm:p-6">

                <div className="mb-5 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#C8A96B]">
                      Our Broker Partners
                    </p>
                    <h3 className="mt-1 text-base font-bold text-[#F5F2EB]">
                      ໂບຣກເກີທີ່ແນະນຳ
                    </h3>
                  </div>

                  <span className="text-xs text-[#89847A]">
                    Explore
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {brokers.map((broker) => (
                    <div
                      key={broker.name}
                      className="flex h-16 items-center justify-center rounded-xl border border-[#C8A96B]/15 bg-[#20201D] p-3 transition duration-300 hover:-translate-y-1 hover:border-[#C8A96B]/50 hover:bg-[#28251E]"
                    >
                      <Image
                        src={broker.image}
                        alt={broker.name}
                        width={110}
                        height={40}
                        className="h-8 w-auto max-w-full object-contain"
                      />
                    </div>
                  ))}
                </div>

              </section>

            </div>
          </div>

        </div>

        {/* BOTTOM BRAND LINE */}
        <div className="mt-14 flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C8A96B]/30" />
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#8F805F]">
            LaoForex · Trade With Knowledge
          </span>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C8A96B]/30" />
        </div>

      </div>
    </section>
  );
}
