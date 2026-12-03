
import Link from "next/link";

const menus = [
  { name: "ໜ້າຫຼັກ", href: "/" },
  { name: "ໂບຣກເກີ", href: "/reviews" },
  { name: "ຮຽນ Forex", href: "/blog" },
  { name: "ເຄື່ອງມື", href: "/tools" },
  { name: "ຕິດຕໍ່", href: "/contact" },
];

export default function Header() {
  return (
    <header className="
      sticky top-0 z-50
      border-b border-[#C8A96B]/20
      bg-[#111111]/95
      backdrop-blur-xl
      shadow-lg shadow-black/20
    ">

      <div className="
        mx-auto flex h-20 max-w-7xl
        items-center justify-between px-5
      ">

        {/* LOGO */}
        <Link
          href="/"
          className="group flex items-center gap-3"
        >

          <div className="
            flex h-12 w-12 items-center justify-center
            rounded-xl
            border border-[#C8A96B]/30
            bg-gradient-to-br
            from-[#E6D3A3]
            via-[#C8A96B]
            to-[#92713D]
            text-2xl
            shadow-lg shadow-[#C8A96B]/10
            transition duration-300
            group-hover:scale-105
          ">
            💹
          </div>

          <div>
            <h1 className="
              text-2xl font-black tracking-wide
              text-[#F5F2EB]
            ">
              Lao<span className="text-[#C8A96B]">Forex</span>
            </h1>

            <p className="
              text-[10px] uppercase
              tracking-[2.5px]
              text-[#A5A197]
            ">
              Broker Reviews
            </p>
          </div>

        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="
          hidden items-center gap-8 lg:flex
        ">

          {menus.map((menu) => (
            <Link
              key={menu.href}
              href={menu.href}
              className="
                relative font-medium
                text-[#C5C0B5]
                transition duration-300
                hover:text-[#E6D3A3]
                after:absolute
                after:left-0
                after:-bottom-2
                after:h-[2px]
                after:w-0
                after:bg-[#C8A96B]
                after:transition-all
                hover:after:w-full
              "
            >
              {menu.name}
            </Link>
          ))}

        </nav>

        {/* RIGHT ACTIONS */}
        <div className="flex items-center gap-3">

          {/* SEARCH */}
          <Link
            href="/search"
            className="
              hidden md:flex items-center gap-2
              rounded-xl
              border border-[#C8A96B]/20
              bg-[#1B1B1B]
              px-4 py-2.5
              text-sm text-[#C5C0B5]
              transition duration-300
              hover:border-[#C8A96B]
              hover:text-[#E6D3A3]
            "
          >
            🔍 ຄົ້ນຫາ
          </Link>

          {/* OPEN ACCOUNT */}
          <Link
            href="/exness"
            className="
              rounded-xl
              bg-gradient-to-r
              from-[#E6D3A3]
              to-[#C8A96B]
              px-4 py-3
              text-sm font-bold
              text-[#111111]
              shadow-lg shadow-[#C8A96B]/15
              transition duration-300
              hover:-translate-y-0.5
              hover:shadow-[#C8A96B]/30
              sm:px-5
            "
          >
            🚀 ເປີດບັນຊີ
          </Link>

        </div>

      </div>

    </header>
  );
}
