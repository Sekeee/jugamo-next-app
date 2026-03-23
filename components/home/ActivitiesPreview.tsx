"use client";

import ImageWithFallback from "@/components/ui/ImageWithFallback";
import Link from "next/link";
import { activities } from "@/data/activities";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import { useLang } from "@/lib/LanguageContext";

export default function ActivitiesPreview() {
  const { lang } = useLang();
  const highlighted = activities.slice(0, 3);
  const locale = lang === "mn" ? "mn-MN" : "ja-JP";

  return (
    <section className="bg-muted py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title={lang === "mn" ? "Үйл ажиллагаа" : "活動"}
          subtitle={
            lang === "mn"
              ? "Нийгэмлэгийн зохион байгуулж буй арга хэмжээнүүд"
              : "協会が主催するイベント"
          }
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Featured large card */}
          <Link
            href="/activities"
            className="group relative col-span-1 overflow-hidden rounded-xl lg:col-span-2 lg:row-span-2"
          >
            <div className="relative aspect-[16/9] lg:aspect-auto lg:h-full">
              <ImageWithFallback
                src={highlighted[0].image}
                alt={lang === "mn" ? highlighted[0].title : (highlighted[0].titleJp || highlighted[0].title)}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 66vw"
                fallbackSrc="https://placehold.co/800x400/1B365D/ffffff?text=JUGAMO"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-3 text-xs text-white/80">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {new Date(highlighted[0].date).toLocaleDateString(locale, {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {highlighted[0].location}
                  </span>
                </div>
                <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                  {lang === "mn" ? highlighted[0].title : (highlighted[0].titleJp || highlighted[0].title)}
                </h3>
                <p className="mt-2 max-w-md text-sm text-white/70">
                  {highlighted[0].description}
                </p>
              </div>
            </div>
          </Link>

          {/* Two smaller cards */}
          {highlighted.slice(1, 3).map((activity) => (
            <Link
              key={activity.id}
              href="/activities"
              className="group relative overflow-hidden rounded-xl"
            >
              <div className="relative aspect-[16/10]">
                <ImageWithFallback
                  src={activity.image}
                  alt={lang === "mn" ? activity.title : (activity.titleJp || activity.title)}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  fallbackSrc="https://placehold.co/800x400/1B365D/ffffff?text=JUGAMO"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-5">
                  <div className="flex items-center gap-2 text-xs text-white/70">
                    <Calendar className="h-3 w-3" />
                    {new Date(activity.date).toLocaleDateString(locale, {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </div>
                  <h3 className="mt-1.5 text-base font-semibold text-white">
                    {lang === "mn" ? activity.title : (activity.titleJp || activity.title)}
                  </h3>
                  <p className="mt-1 flex items-center gap-1 text-xs text-white/60">
                    <MapPin className="h-3 w-3" />
                    {activity.location}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button href="/activities" variant="secondary" className="gap-2">
            {lang === "mn" ? "Бүх арга хэмжээ" : "すべてのイベント"}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
