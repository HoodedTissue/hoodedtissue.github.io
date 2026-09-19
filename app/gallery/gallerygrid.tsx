"use client";

import { useState } from "react";
import Image from "next/image";

interface Photo {
    src: string;
    thumbSrc: string;
    alt: string;
    width: number;
    height: number;
}

export default function GalleryGrid({ photos }: { photos: Photo[] }) {
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

    const showPrev = () => {
        setSelectedIndex((i) => (i === null ? null : (i - 1 + photos.length) % photos.length));
    };

    const showNext = () => {
        setSelectedIndex((i) => (i === null ? null : (i + 1) % photos.length));
    };

    const selected = selectedIndex !== null ? photos[selectedIndex] : null;

    const renderPhoto = (photo: Photo, index: number) => (
        <figure key={photo.src} onClick={() => setSelectedIndex(index)}>
            <Image
                src={photo.thumbSrc}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                priority={index === 0}
                loading={index === 0 ? "eager" : "lazy"}
                sizes="(max-width: 600px) 50vw, 33vw"
            />
        </figure>
    );

    const renderColumns = (columnCount: number) => (
        <div className="gallery-grid">
            {Array.from({ length: columnCount }, (_, columnIndex) => (
                <div className="gallery-column" key={columnIndex}>
                    {photos
                        .map((photo, index) => ({ photo, index }))
                        .filter(({ index }) => index % columnCount === columnIndex)
                        .map(({ photo, index }) => renderPhoto(photo, index))}
                </div>
            ))}
        </div>
    );

    return (
        <>
            <div className="gallery-grid-desktop">{renderColumns(3)}</div>
            <div className="gallery-grid-mobile">{renderColumns(2)}</div>

            {selected && (
                <div className="lightbox-overlay" onClick={() => setSelectedIndex(null)}>
                    <button
                        className="lightbox-close"
                        onClick={(e) => {
                            e.stopPropagation();
                            setSelectedIndex(null);
                        }}
                        aria-label="close"
                    >
                            ×
                        </button>

                    <button
                        className="lightbox-prev"
                        onClick={(e) => {
                            e.stopPropagation();
                            showPrev();
                        }}
                        aria-label="previous"
                    >
                        ‹
                    </button>
                    <Image
                        src={selected.src}
                        alt={selected.alt} 
                        width={selected.width}
                        height={selected.height}
                        className="lightbox-image"
                        onClick={(e) => e.stopPropagation()}
                    />
    
                    <button
                        className="lightbox-next"
                        onClick={(e) => {
                            e.stopPropagation();
                            showNext();
                        }}
                        aria-label="next"
                    >
                        ›
                    </button>
                </div>
            )}
        </>
    )
}
