"use client";

import ImageWithFallback from "@/components/ui/ImageWithFallback";
import { books } from "@/data/books";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/lib/LanguageContext";

export default function BooksPreview() {
  const { lang } = useLang();

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title={lang === "mn" ? "Ном" : "書籍"}
          subtitle={
            lang === "mn"
              ? "Жугамо нийгэмлэгтэй холбоотой номын сан"
              : "JUGAMO関連の書籍"
          }
        />

        <div className="grid grid-cols-2 gap-5 sm:gap-8 lg:grid-cols-4">
          {books.map((book) => (
            <div key={book.id} className="group text-center">
              <div className="relative mx-auto aspect-[3/4] w-full overflow-hidden rounded-lg shadow-md transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl">
                <ImageWithFallback
                  src={book.cover}
                  alt={lang === "mn" ? book.title : (book.titleJp || book.title)}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  fallbackSrc="https://placehold.co/300x400/1B365D/ffffff?text=Ном"
                />
              </div>
              <h3 className="mt-4 text-sm font-semibold text-foreground sm:text-base">
                {lang === "mn" ? book.title : (book.titleJp || book.title)}
              </h3>
              <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                {book.author}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button href="/books" variant="secondary" className="gap-2">
            {lang === "mn" ? "Бүх ном" : "すべての書籍"}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
