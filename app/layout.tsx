
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://laoforex.org"),

  title: {
    default: "LaoForex.org | ໂບກເກີ Forex ທີ່ດີທີ່ສຸດໃນລາວ",
    template: "%s | LaoForex.org",
  },

  manifest: "/manifest.webmanifest",

  description:
    "ປຽບທຽບ XM, Exness, Vantage, IUX, HFM ແລະ Broker ອື່ນໆ ພ້ອມ Cashback, Spread, ຂ່າວ Forex ແລະ XAUUSD ສໍາລັບຄົນລາວ.",

  keywords: [
    "Forex Laos",
    "LaoForex",
    "XM",
    "Exness",
    "Vantage",
    "IUX",
    "HFM",
    "Gold",
    "XAUUSD",
    "Cashback",
  ],

  openGraph: {
    title: "LaoForex.org",
    description: "ເວັບລວມ Broker Forex ສໍາລັບຄົນລາວ",
    url: "https://laoforex.org",
    siteName: "LaoForex",
    locale: "lo_LA",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "LaoForex.org",
    description: "Forex Broker ສໍາລັບຄົນລາວ",
    images: ["/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="lo">
      <body
        style={{
          margin: 0,
          padding: 0,
          background: "#0B0B0D",
          color: "#F5F1E8",
          fontFamily: "'Noto Serif Lao', 'Phetsarath OT', serif",
        }}
      >
        {/* SEO STRUCTURED DATA */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "LaoForex.org",
              url: "https://laoforex.org",
              logo: "https://laoforex.org/logo.png",
              description:
                "ເວັບລວມໂບກເກີ Forex ສໍາລັບຄົນລາວ",
              sameAs: [
                "https://www.facebook.com/",
                "https://t.me/laofx_org",
              ],
            }),
          }}
        />

        {/* GLOBAL LUXURY STYLES */}
        <style>{`
          :root {
            --background: #0B0B0D;
            --surface: #141416;
            --surface-light: #1B1B1E;
            --gold: #C8A96B;
            --gold-light: #E6D3A3;
            --text: #F5F1E8;
            --muted: #858585;
            --border: rgba(200,169,107,0.18);
          }

          html {
            background: var(--background);
            scroll-behavior: smooth;
          }

          body {
            background: var(--background) !important;
            color: var(--text);
          }

          .nav-link {
            color: #B5B0A5;
            font-size: 13px;
            font-weight: 600;
            text-decoration: none;
            padding: 8px 12px;
            border-radius: 8px;
            transition: all 0.25s ease;
          }

          .nav-link:hover {
            color: var(--gold-light);
            background: rgba(200,169,107,0.08);
          }

          .nav-desktop {
            display: flex;
            align-items: center;
            gap: 6px;
          }

          .nav-mobile {
            display: none;
            align-items: center;
            gap: 8px;
          }

          .luxury-social {
            background: linear-gradient(135deg,#E6D3A3,#C8A96B);
            color: #111111;
            padding: 9px 16px;
            border-radius: 12px;
            font-size: 12px;
            font-weight: 800;
            text-decoration: none;
            display: flex;
            align-items: center;
            gap: 6px;
            transition: all 0.25s ease;
            box-shadow: 0 4px 18px rgba(200,169,107,0.12);
          }

          .luxury-social:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 24px rgba(200,169,107,0.25);
          }

          .float-btn {
            background: linear-gradient(135deg,#E6D3A3,#C8A96B);
            color: #111111;
            transition: all 0.25s ease;
          }

          .float-btn:hover {
            transform: scale(1.08);
          }

          ::selection {
            background: #C8A96B;
            color: #111111;
          }

          @media (max-width: 768px) {
            .nav-desktop {
              display: none !important;
            }

            .nav-mobile {
              display: flex !important;
            }
          }
        `}</style>

        {/* GLOBAL NAVBAR */}
        <nav
          style={{
            position: "sticky",
            top: 0,
            zIndex: 100,
            background: "rgba(11,11,13,0.97)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            borderBottom: "1px solid rgba(200,169,107,0.20)",
          }}
        >
          <div
            style={{
              maxWidth: "1440px",
              margin: "0 auto",
              padding: "10px 24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            {/* LOGO */}
            <a
              href="/"
              style={{
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "14px",
                  overflow: "hidden",
                  background: "#171719",
                  border: "1px solid rgba(200,169,107,0.28)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <img
                  src="/logo.png"
                  alt="LaoForex"
                  style={{
                    width: "38px",
                    height: "38px",
                    objectFit: "contain",
                  }}
                />
              </div>

              <div>
                <div
                  style={{
                    fontWeight: 900,
                    fontSize: "23px",
                    color: "#E6D3A3",
                    lineHeight: 1,
                    letterSpacing: "0.3px",
                  }}
                >
                  LaoForex
                </div>

                <div
                  style={{
                    fontSize: "10px",
                    color: "#858585",
                    lineHeight: 1,
                    marginTop: "5px",
                  }}
                >
                  ໂບກເກີ Forex ສໍາລັບຄົນລາວ
                </div>
              </div>
            </a>

            {/* DESKTOP NAVIGATION */}
            <div className="nav-desktop">
              <a href="/" className="nav-link">
                ໜ້າຫຼັກ
              </a>

              <a href="/reviews" className="nav-link">
                ລີວິວ
              </a>

              <a
                href="/blog/how-to-start-forex-laos"
                className="nav-link"
              >
                ບົດຄວາມ
              </a>

              <a href="/#brokers" className="nav-link">
                ໂບກເກີ້
              </a>

              <a href="/tools" className="nav-link">
                Tools
              </a>

              <div
                style={{
                  width: "1px",
                  height: "24px",
                  background: "rgba(200,169,107,0.25)",
                  margin: "0 8px",
                }}
              />

              <a
                href="https://wa.me/8562029826898"
                target="_blank"
                rel="noopener noreferrer"
                className="luxury-social"
              >
                💬 WhatsApp
              </a>

              <a
                href="https://t.me/laofx_org"
                target="_blank"
                rel="noopener noreferrer"
                className="luxury-social"
              >
                ✈️ Telegram
              </a>
            </div>

            {/* MOBILE NAVIGATION */}
            <div className="nav-mobile">
              <a
                href="https://wa.me/8562029826898"
                target="_blank"
                rel="noopener noreferrer"
                className="luxury-social"
                style={{
                  width: "38px",
                  height: "38px",
                  padding: 0,
                  justifyContent: "center",
                  borderRadius: "50%",
                }}
              >
                💬
              </a>

              <a
                href="https://t.me/laofx_org"
                target="_blank"
                rel="noopener noreferrer"
                className="luxury-social"
                style={{
                  width: "38px",
                  height: "38px",
                  padding: 0,
                  justifyContent: "center",
                  borderRadius: "50%",
                }}
              >
                ✈️
              </a>
            </div>
          </div>
        </nav>

        {/* PAGE CONTENT */}
        {children}

        {/* FLOATING CONTACT BUTTONS */}
        <div
          style={{
            position: "fixed",
            bottom: "24px",
            right: "24px",
            zIndex: 50,
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          <a
            href="https://wa.me/8562029826898"
            target="_blank"
            rel="noopener noreferrer"
            className="float-btn"
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              textDecoration: "none",
              boxShadow: "0 8px 24px rgba(200,169,107,0.22)",
            }}
            title="WhatsApp"
          >
            💬
          </a>

          <a
            href="https://t.me/laofx_org"
            target="_blank"
            rel="noopener noreferrer"
            className="float-btn"
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              textDecoration: "none",
              boxShadow: "0 8px 24px rgba(200,169,107,0.22)",
            }}
            title="Telegram"
          >
            ✈️
          </a>
        </div>

        {/* GOOGLE ANALYTICS */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-KE4H9XCRXN"
        />

        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-KE4H9XCRXN');
            `,
          }}
        />
      </body>
    </html>
  );
}
