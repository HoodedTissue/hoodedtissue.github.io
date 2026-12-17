import type { Metadata } from "next";
import GalleryGrid from "./gallerygrid";
import PageTitle from "../components/pagetitle";
import { getPhotos } from "@/lib/photos";

export const metadata: Metadata = { title: "gallery" };

export default function GalleryPage() {
  const photos = getPhotos();

  return (
    <>
      <PageTitle>Gallery</PageTitle>
      <p className="mb-8 text-muted">photos taken by yours truly</p>
      {/* The text column is narrow; photos break out of it to a wider width. */}
      <div className="relative left-1/2 w-[min(64rem,calc(100vw-2.5rem))] -translate-x-1/2">
        <GalleryGrid photos={photos} />
      </div>
    </>
  );
}
