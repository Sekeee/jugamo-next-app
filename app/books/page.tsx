import ImageWithFallback from "@/components/ui/ImageWithFallback";
import { books } from "@/data/books";
import SectionHeading from "@/components/ui/SectionHeading";
import { BookOpen } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ном",
  description: "Жугамо нийгэмлэгтэй холбоотой номын сан",
};

export default function BooksPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Ном"
          subtitle="Жугамо нийгэмлэгтэй холбоотой болон Японд суралцахтай холбоотой номнууд"
        />

        {/* Books grid */}
        <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4">
          {books.map((book) => (
            <div key={book.id} className="group">
              {/* Cover */}
              <div className="relative mx-auto aspect-[3/4] w-full overflow-hidden rounded-xl shadow-md transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-2xl">
                <ImageWithFallback
                  src={book.cover}
                  alt={book.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  fallbackSrc="https://placehold.co/300x400/1B365D/ffffff?text=Ном"
                />
                {/* Hover overlay with description */}
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <p className="line-clamp-4 text-xs leading-relaxed text-white sm:text-sm">
                    {book.description}
                  </p>
                </div>
              </div>

              {/* Info */}
              <div className="mt-4 text-center">
                <h3 className="text-sm font-bold text-foreground sm:text-base">
                  {book.title}
                </h3>
                {book.titleJp && (
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {book.titleJp}
                  </p>
                )}
                <p className="mt-1.5 text-xs text-muted-foreground sm:text-sm">
                  {book.author}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Info section */}
        <div className="mx-auto mt-16 max-w-2xl rounded-2xl border border-border bg-white p-8 text-center sm:p-10">
          <BookOpen className="mx-auto mb-4 h-8 w-8 text-primary" />
          <h2 className="text-lg font-bold text-foreground sm:text-xl">
            Ном захиалах
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Дээрх номнуудыг худалдан авах болон дэлгэрэнгүй мэдээлэл авахыг
            хүсвэл Жугамо нийгэмлэгтэй холбогдоно уу.
          </p>
          <a
            href="mailto:jugamo.mn@gmail.com"
            className="mt-4 inline-block text-sm font-medium text-primary transition-colors hover:text-primary-dark"
          >
            jugamo.mn@gmail.com →
          </a>
        </div>
      </div>
    </div>
  );
}
