import GalleryGrid from "./gallerygrid";
import { getPhotos } from "@/lib/photos"; 

export default function GalleryPage() {
    const photos = getPhotos();

    return (
    <>
        <h3>Gallery</h3>
        <p>photos taken by yours truly</p>
        <GalleryGrid photos={photos} />
    </>
  );
}
