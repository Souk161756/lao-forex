
"use client";

type Props = {
  icon: string;
  symbol: string;
  name: string;
  price: string;
  change: string;
  color: string;
};

function getMarketTheme(color: string, change: string) {
  const value = `${color} ${change}`.toLowerCase();

  if (
    value.includes("red") ||
    value.includes("rose") ||
    value.includes("negative") ||
    change.trim().startsWith("-")
  ) {
    return {
      text: "text-rose-400",
      dot: "bg-rose-400",
      border: "border-rose-400/20",
    };
  }

  if (
    value.includes("green") ||
    value.includes("emerald") ||
    value.includes("positive") ||
    change.trim().startsWith("+")
  ) {
    return {
      text: "text-emerald-400",
      dot: "bg-emerald-400",
      border: "border-emerald-400/20",
    };
  }

  return {
    text: "text-[#D9BD80]",
    dot: "bg-[#D9BD80]",
    border: "border-[#C8A96B]/20",
  };
}

export default function MarketCard({
  icon,
  symbol,
  name,
  price,
  change,
  color,
}: Props) {
  const theme = getMarketTheme(color, change);

  return (
    <article
      className="
        group relative min-w-0 overflow-hidden
        rounded-2xl
        border border-[#C8A96B]/20
        bg-gradient-to-br from-[#22211F] to-[#141414]
        p-4 sm:p-5
        shadow-[0_8px_30px_rgba(0,0,0,0.20)]
        transition-all duration-300
        hover:-translate-y-1
        hover:border-[#C8A96B]/50
        hover:shadow-[0_15px_40px_rgba(200,169,107,0.10)]
      "
    >
      {/* DECORATIVE GLOW */}
      <div
        className="
          pointer-events-none absolute
          -right-12 -top-12
          h-36 w-36 rounded-full
          bg-[#C8A96B]/[0.07]
          blur-3xl
          transition-all duration-500
          group-hover:bg-[#C8A96B]/[0.13]
        "
      />

      {/* TOP GOLD LINE */}
      <div
        className="
          absolute left-5 right-5 top-0
          h-px
          bg-gradient-to-r
          from-transparent via-[#C8A96B]/60 to-transparent
        "
      />

      {/* HEADER */}
      <div className="relative flex min-w-0 items-center gap-3">
        <div
          className="
            flex h-11 w-11 shrink-0 items-center justify-center
            rounded-xl
            border border-[#C8A96B]/25
            bg-[#C8A96B]/[0.07]
            text-2xl
          "
        >
          {icon}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="break-words text-base font-bold tracking-wide text-[#F5F2EB] sm:text-lg">
            {symbol}
          </h3>

          <p className="mt-0.5 break-words text-xs leading-relaxed text-[#A5A197] sm:text-sm">
            {name}
          </p>
        </div>

        <div className="shrink-0">
          <span
            className={`block h-2 w-2 rounded-full ${theme.dot}`}
            title="Market data indicator"
          />
        </div>
      </div>

      {/* PRICE */}
      <div className="relative mt-6 min-w-0">
        <p
          className="
            break-all
            text-[clamp(1.35rem,2.2vw,2rem)]
            font-bold tracking-tight
            tabular-nums leading-tight
            text-[#F8F5ED]
          "
        >
          {price}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span
            className={`
              inline-flex items-center rounded-lg
              border ${theme.border}
              bg-white/[0.025]
              px-2.5 py-1
              text-sm font-semibold tabular-nums
              ${theme.text}
            `}
          >
            {change}
          </span>

          <span className="text-[10px] uppercase tracking-wider text-[#77736B]">
            Change
          </span>
        </div>
      </div>

      {/* BOTTOM INFORMATION */}
      <div
        className="
          relative mt-6 flex items-center justify-between
          border-t border-white/[0.07]
          pt-3
        "
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#77736B]">
          Market Watch
        </span>

        <span className="text-[10px] font-medium text-[#B8A77F]">
          {symbol}
        </span>
      </div>

      {/* BOTTOM GOLD ACCENT */}
      <div
        className="
          absolute bottom-0 left-5 right-5
          h-px
          bg-gradient-to-r
          from-transparent via-[#C8A96B]/40 to-transparent
        "
      />
    </article>
  );
}
