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
        <figure key={photo.src} className="m-0 cursor-pointer" onClick={() => setSelectedIndex(index)}>
            <Image
                src={photo.thumbSrc}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                priority={index === 0}
                loading={index === 0 ? "eager" : "lazy"}
                sizes="(max-width: 600px) 50vw, 33vw"
                className="block h-auto w-full"
            />
        </figure>
    );

    const renderColumns = (columnCount: number) => (
        <div className="flex gap-3">
            {Array.from({ length: columnCount }, (_, columnIndex) => (
                <div className="flex min-w-0 flex-1 flex-col gap-3" key={columnIndex}>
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
            <div className="hidden sm:block">{renderColumns(3)}</div>
            <div className="sm:hidden">{renderColumns(2)}</div>

            {selected && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90" onClick={() => setSelectedIndex(null)}>
                    <button
                        className="absolute top-5 right-5 cursor-pointer text-3xl leading-none text-white"
                        onClick={(e) => {
                            e.stopPropagation();
                            setSelectedIndex(null);
                        }}
                        aria-label="close"
                    >
                            ×
                        </button>

                    <button
                        className="absolute top-1/2 left-5 -translate-y-1/2 cursor-pointer text-3xl leading-none text-white"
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
                        className="h-auto max-h-[90vh] w-auto max-w-[90vw] object-contain"
                        onClick={(e) => e.stopPropagation()}
                    />
    
                    <button
                        className="absolute top-1/2 right-5 -translate-y-1/2 cursor-pointer text-3xl leading-none text-white"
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
