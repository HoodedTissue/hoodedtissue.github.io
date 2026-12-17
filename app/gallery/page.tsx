import type { Metadata } from "next";
import Link from "next/link";

// The photos page used to live at /gallery. GitHub Pages can't send real
// redirects, so this page refreshes to /photos straight away; anyone with an
// old link still lands in the right place.
export const metadata: Metadata = {
  title: "photos",
  robots: { index: false },
};

export default function GalleryRedirect() {
  return (
    <>
      {/* React moves this <meta> into <head>. It must be http-equiv, which
          Next's metadata API can't emit, so it's written by hand here. */}
      <meta httpEquiv="refresh" content="0;url=/photos" />
      <p>
        this page moved to <Link href="/photos">photos</Link>.
      </p>
    </>
  );
}
