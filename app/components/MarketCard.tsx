
"use client";

type Props = {
  icon: string;
  symbol: string;
  name: string;
  price: string;
  change: string;
  color: string;
};

export default function MarketCard({
  icon,
  symbol,
  name,
  price,
  change,
  color,
}: Props) {
  return (
    <div className="
      group relative min-w-0 overflow-hidden
      rounded-2xl
      border border-[#C8A96B]/20
      bg-[#1B1B1B]
      p-4
      shadow-lg shadow-black/20
      transition-all duration-300
      hover:-translate-y-1
      hover:border-[#C8A96B]/60
      hover:shadow-[0_12px_35px_rgba(200,169,107,0.10)]
    ">

      {/* GOLD DECORATION */}
      <div className="
        pointer-events-none absolute
        -right-10 -top-10
        h-28 w-28 rounded-full
        bg-[#C8A96B]/5 blur-2xl
        transition group-hover:bg-[#C8A96B]/10
      " />

      {/* HEADER */}
      <div className="relative flex items-center gap-3">

        <div className="
          flex h-12 w-12 shrink-0
          items-center justify-center
          rounded-xl
          border border-[#C8A96B]/20
          bg-[#25221C]
          text-3xl
        ">
          {icon}
        </div>

        <div className="min-w-0">

          <div className="
            truncate text-base font-bold
            text-[#F5F2EB] sm:text-lg
          ">
            {symbol}
          </div>

          <div className="truncate text-sm text-[#A5A197]">
            {name}
          </div>

        </div>

      </div>

      {/* PRICE */}
      <div className="relative mt-6 min-w-0">

        <div className="
          truncate text-2xl font-black
          tracking-tight tabular-nums
          text-[#F5F2EB]
          sm:text-3xl
        ">
          {price}
        </div>

        <div
          className="mt-2 text-sm font-bold tabular-nums sm:text-base"
          style={{ color }}
        >
          {change}
        </div>

      </div>

      {/* CHART */}
      <div className="
        relative mt-5 flex h-16
        items-center justify-center
        overflow-hidden rounded-xl
        border border-[#C8A96B]/10
        bg-gradient-to-r
        from-[#C8A96B]/5
        via-[#C8A96B]/10
        to-[#C8A96B]/5
      ">

        <svg
          viewBox="0 0 300 50"
          width="100%"
          height="50"
          preserveAspectRatio="none"
          role="img"
          aria-label={`${symbol} price movement`}
        >

          <polyline
            fill="none"
            stroke={color}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            points="
              0,40
              30,38
              60,32
              90,30
              120,28
              150,18
              180,20
              210,12
              240,8
              270,10
              300,5
            "
          />

        </svg>

      </div>

      {/* BOTTOM GOLD LINE */}
      <div className="
        absolute bottom-0 left-4 right-4
        h-[1px]
        bg-gradient-to-r
        from-transparent
        via-[#C8A96B]/30
        to-transparent
      " />

    </div>
  );
}
