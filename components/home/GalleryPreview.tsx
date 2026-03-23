"use client";

import ImageWithFallback from "@/components/ui/ImageWithFallback";
import { galleryImages } from "@/data/gallery";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/lib/LanguageContext";

export default function GalleryPreview() {
  const { lang } = useLang();
  const previewImages = galleryImages.slice(0, 8);

  return (
    <section className="bg-muted py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title={lang === "mn" ? "Зургийн цомог" : "ギャラリー"}
          subtitle={
            lang === "mn"
              ? "Арга хэмжээний дурсамжит зургууд"
              : "イベントの思い出の写真"
          }
        />

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {previewImages.map((img, index) => (
            <div
              key={img.id}
              className={`group relative overflow-hidden rounded-lg ${
                index === 0 || index === 5
                  ? "col-span-2 row-span-2 aspect-square"
                  : "aspect-square"
              }`}
            >
              <ImageWithFallback
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes={
                  index === 0 || index === 5
                    ? "(max-width: 640px) 100vw, 50vw"
                    : "(max-width: 640px) 50vw, 25vw"
                }
                fallbackSrc="https://placehold.co/600x400/1B365D/ffffff?text=JUGAMO"
              />
              <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/30" />
              <div className="absolute inset-0 flex items-end p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <p className="text-xs font-medium text-white drop-shadow-lg sm:text-sm">
                  {img.alt}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button href="/gallery" variant="secondary" className="gap-2">
            {lang === "mn" ? "Бүх зураг" : "すべての写真"}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
