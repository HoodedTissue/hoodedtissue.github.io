"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import type { Photo } from "@/lib/photos";

// Masonry: each photo goes into whichever column is currently shortest, so
// columns end at about the same height even with a mix of portrait and
// landscape shots. Heights come from each photo's own width and height, so
// this runs the same on the server and in the browser (no layout shift).
function toColumns(photos: Photo[], count: number) {
  const columns: { photo: Photo; index: number }[][] = Array.from({ length: count }, () => []);
  const heights = new Array<number>(count).fill(0);
  photos.forEach((photo, index) => {
    const shortest = heights.indexOf(Math.min(...heights));
    columns[shortest].push({ photo, index });
    heights[shortest] += photo.height / photo.width;
  });
  return columns;
}

export default function GalleryGrid({ photos }: { photos: Photo[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selected = selectedIndex === null ? null : photos[selectedIndex];

  // A native <dialog> opened with showModal() handles the hard parts for us:
  // Escape closes it, focus moves inside it, and the page behind is inert.
  function open(index: number) {
    setSelectedIndex(index);
    dialogRef.current?.showModal();
  }

  function step(by: number) {
    setSelectedIndex((i) => (i === null ? null : (i + by + photos.length) % photos.length));
  }

  const renderColumns = (count: number) => (
    <div className="flex gap-3">
      {toColumns(photos, count).map((column, c) => (
        <div key={c} className="flex min-w-0 flex-1 flex-col gap-3">
          {column.map(({ photo, index }) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => open(index)}
              aria-label={`Open photo ${index + 1} of ${photos.length}`}
              className="group block cursor-zoom-in"
            >
              <Image
                src={photo.thumbSrc}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                loading={index < 3 ? "eager" : "lazy"}
                sizes="(max-width: 640px) 50vw, 14rem"
                // The width and height above reserve each photo's space before
                // it loads. The 1px outline in pure black or white keeps pale
                // edges from melting into the page.
                className="block h-auto w-full outline outline-1 -outline-offset-1 outline-black/10 transition-opacity duration-150 group-hover:opacity-85 dark:outline-white/10"
              />
            </button>
          ))}
        </div>
      ))}
    </div>
  );

  return (
    <>
      <div className="hidden sm:block">{renderColumns(3)}</div>
      <div className="sm:hidden">{renderColumns(2)}</div>

      <dialog
        ref={dialogRef}
        onClose={() => setSelectedIndex(null)}
        // A click on the dark backdrop (the dialog itself, not its contents) closes it.
        onClick={(e) => e.target === e.currentTarget && dialogRef.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        className="photo-dialog m-0 h-dvh max-h-none w-dvw max-w-none overscroll-contain bg-transparent p-0 text-white"
      >
        {selected && (
          <div className="flex h-full items-center justify-center" onClick={() => dialogRef.current?.close()}>
            <Image
              src={selected.src}
              alt={selected.alt}
              width={selected.width}
              height={selected.height}
              sizes="90vw"
              className="h-auto max-h-[88vh] w-auto max-w-[90vw] object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        )}
        <button
          type="button"
          autoFocus
          onClick={() => dialogRef.current?.close()}
          aria-label="Close"
          className="absolute top-3 right-4 cursor-pointer p-2 text-3xl leading-none"
        >
          ×
        </button>
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous photo"
          className="absolute top-1/2 left-2 -translate-y-1/2 cursor-pointer p-3 text-4xl leading-none"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next photo"
          className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer p-3 text-4xl leading-none"
        >
          ›
        </button>
      </dialog>
    </>
  );
}
