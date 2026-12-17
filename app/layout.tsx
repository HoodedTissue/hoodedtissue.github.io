import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { Cormorant_Garamond } from "next/font/google";
import ThemeToggle from "./components/themetoggle";
import GitHubIcon from "./components/githubicon";
import { site } from "@/lib/site";
import "./globals.css";

// next/font downloads the font at build time and serves it from this site,
// so there's no request to Google when someone visits and no layout shift.
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s · ${site.title}`,
  },
  description: site.description,
  // Lets feed readers and browsers discover the RSS feed from any page.
  alternates: {
    types: { "application/rss+xml": "/rss.xml" },
  },
};

const navLinks = [
  { href: "/code", label: "code" },
  { href: "/gallery", label: "gallery" },
  { href: "/blog", label: "blog" },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={cormorant.variable} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.jpg" />
        {/* Runs before the page paints, so a dark-mode visitor never sees a white flash. */}
        <Script id="theme-init" strategy="beforeInteractive">
          {`
            (function () {
              const saved = localStorage.getItem("theme");
              const isDark = saved === "dark" || (saved !== "light" && window.matchMedia("(prefers-color-scheme: dark)").matches);
              if (isDark) document.documentElement.classList.add("dark");
            })();
          `}
        </Script>
      </head>
      <body>
        <div className="mx-auto flex min-h-screen w-full max-w-2xl flex-col px-5 py-10">
          <header className="mb-12 flex items-baseline justify-between gap-6">
            <Link href="/" className="font-serif text-4xl no-underline hover:text-fg">
              Clark
            </Link>
            <nav className="flex items-center gap-5 text-muted">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} className="no-underline">
                  {link.label}
                </Link>
              ))}
              <ThemeToggle />
            </nav>
          </header>

          <main className="flex-1">{children}</main>

          <footer className="mt-16 flex items-center justify-center gap-2 border-t border-line pt-6 text-sm text-muted">
            <span>clark.liang[at]duke.edu</span>
            <a href="/rss.xml" className="text-muted">
              rss
            </a>
            <a
              href="https://github.com/HoodedTissue"
              aria-label="GitHub"
              target="_blank"
              rel="noreferrer"
              className="inline-flex text-muted"
            >
              <GitHubIcon />
            </a>
          </footer>
        </div>
      </body>
    </html>
  );
}
