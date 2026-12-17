import type { Metadata } from "next";
import GalleryGrid from "./gallerygrid";
import PageTitle from "../components/pagetitle";
import { getPhotos } from "@/lib/photos";

export const metadata: Metadata = { title: "photos" };

export default function PhotosPage() {
  return (
    <>
      <PageTitle>Photos</PageTitle>
      <p className="mb-6 text-muted">photos taken by yours truly</p>
      <GalleryGrid photos={getPhotos()} />
    </>
  );
}
