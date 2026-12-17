"use client";

import { useSyncExternalStore } from "react";

// Reads the `dark` class on <html>, which the inline script in layout.tsx
// sets before first paint. A MutationObserver keeps React in sync with it.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

const getSnapshot = () => document.documentElement.classList.contains("dark");
const getServerSnapshot = () => false;

// Flip the theme with every CSS transition switched off for one frame.
// Without this, each link's 150ms colour transition fires at the same moment
// and the switch looks smeared instead of clean.
function applyTheme(dark: boolean) {
  const style = document.createElement("style");
  style.textContent = "*,*::before,*::after{transition:none!important}";
  document.head.appendChild(style);

  document.documentElement.classList.toggle("dark", dark);
  localStorage.setItem("theme", dark ? "dark" : "light");

  // Force the browser to apply the new colours now, then restore transitions.
  void window.getComputedStyle(document.body).opacity;
  requestAnimationFrame(() => requestAnimationFrame(() => style.remove()));
}

// A plain text button ("dark" / "light") that sits in the menu like a link.
export default function ThemeToggle() {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function toggle() {
    const next = !isDark;
    // Where the browser supports view transitions, the old and new pages
    // cross-fade (200ms, see globals.css). Elsewhere the switch is instant.
    if (document.startViewTransition) {
      document.startViewTransition(() => applyTheme(next));
    } else {
      applyTheme(next);
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="cursor-pointer text-muted underline decoration-1 underline-offset-[0.15em] transition-colors duration-150 hover:text-ink"
    >
      {/* Before hydration the server doesn't know the theme, so the label
          may say "dark" for a moment on a dark page; it corrects on load. */}
      {isDark ? "light" : "dark"}
    </button>
  );
}
