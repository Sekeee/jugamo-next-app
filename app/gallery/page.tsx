"use client";

import { useState, useCallback } from "react";
import ImageWithFallback from "@/components/ui/ImageWithFallback";
import { galleryImages } from "@/data/gallery";
import SectionHeading from "@/components/ui/SectionHeading";
import Lightbox from "@/components/ui/Lightbox";

const albums = ["Бүгд", "Явган аялал", "Баяр ёслол", "Семинар", "Спорт"];

export default function GalleryPage() {
  const [activeAlbum, setActiveAlbum] = useState("Бүгд");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeAlbum === "Бүгд"
      ? galleryImages
      : galleryImages.filter((img) => img.album === activeAlbum);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const goPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : prev <= 0 ? filtered.length - 1 : prev - 1
    );
  }, [filtered.length]);

  const goNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : prev >= filtered.length - 1 ? 0 : prev + 1
    );
  }, [filtered.length]);

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Зургийн цомог"
          subtitle="Арга хэмжээний дурсамжит зургууд"
        />

        {/* Album filter tabs */}
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {albums.map((album) => (
            <button
              key={album}
              onClick={() => {
                setActiveAlbum(album);
                setLightboxIndex(null);
              }}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                activeAlbum === album
                  ? "bg-primary text-white shadow-sm"
                  : "bg-white text-foreground/70 hover:bg-muted"
              }`}
            >
              {album}
            </button>
          ))}
        </div>

        {/* Photo grid */}
        <div className="columns-2 gap-3 sm:columns-3 sm:gap-4 lg:columns-4">
          {filtered.map((img, index) => (
            <button
              key={img.id}
              onClick={() => openLightbox(index)}
              className="group relative mb-3 block w-full overflow-hidden rounded-lg sm:mb-4"
            >
              <ImageWithFallback
                src={img.src}
                alt={img.alt}
                width={600}
                height={400}
                className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                fallbackSrc="https://placehold.co/600x400/1B365D/ffffff?text=JUGAMO"
              />
              <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/30" />
              <div className="absolute inset-0 flex items-end p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div>
                  <p className="text-left text-xs font-medium text-white drop-shadow-lg sm:text-sm">
                    {img.alt}
                  </p>
                  <p className="mt-0.5 text-left text-[10px] text-white/70">
                    {img.album}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="py-20 text-center text-muted-foreground">
            Энэ цомгийн зураг олдсонгүй.
          </p>
        )}
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          images={filtered}
          currentIndex={lightboxIndex}
          onClose={closeLightbox}
          onPrev={goPrev}
          onNext={goNext}
        />
      )}
    </div>
  );
}
