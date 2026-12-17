import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import ThemeToggle from "./components/themetoggle";
import { site } from "@/lib/site";
import "./globals.css";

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

// The menu is plain text links, the way Bear Blog and Zen do it.
const navLinks = [
  { href: "/", label: "home" },
  { href: "/blog", label: "blog" },
  { href: "/code", label: "code" },
  { href: "/photos", label: "photos" },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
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
        {/* One narrow centred column (about 65 characters), like both themes. */}
        <div className="mx-auto flex min-h-screen w-full max-w-[42rem] flex-col px-5 py-8 sm:py-12">
          <header className="mb-10">
            <Link href="/" className="text-ink no-underline visited:text-ink">
              <span className="text-3xl font-bold">Clark</span>
            </Link>
            <nav className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              ))}
              <ThemeToggle />
            </nav>
          </header>

          <main className="flex-1">{children}</main>

          <footer className="mt-16 flex flex-wrap gap-x-4 gap-y-1 border-t border-rule pt-5 text-base text-muted">
            <a href="https://github.com/HoodedTissue">github</a>
            <a href="mailto:clark.liang@duke.edu">email</a>
            <a href="/rss.xml">rss</a>
            {/* Small on purpose: most visitors won't care, but an engineer
                reviewing Clark's work sometimes likes to read the source. */}
            <a href="https://github.com/HoodedTissue/hoodedtissue.github.io" className="ml-auto text-sm">
              source
            </a>
          </footer>
        </div>
      </body>
    </html>
  );
}
