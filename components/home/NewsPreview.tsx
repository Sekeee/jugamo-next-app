"use client";

import { news } from "@/data/news";
import Card from "@/components/ui/Card";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { ArrowRight, Calendar } from "lucide-react";
import { useLang } from "@/lib/LanguageContext";

export default function NewsPreview() {
  const { lang } = useLang();
  const latestNews = news.slice(0, 3);

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title={lang === "mn" ? "Мэдээ" : "ニュース"}
          subtitle={
            lang === "mn"
              ? "Нийгэмлэгийн сүүлийн үеийн мэдээ мэдээлэл"
              : "協会の最新ニュース"
          }
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latestNews.map((item) => (
            <Card
              key={item.id}
              image={item.image}
              imageAlt={lang === "mn" ? item.title : (item.titleJp || item.title)}
              href={`/news/${item.slug}`}
            >
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Calendar className="h-3.5 w-3.5" />
                <time dateTime={item.date}>
                  {new Date(item.date).toLocaleDateString(
                    lang === "mn" ? "mn-MN" : "ja-JP",
                    { year: "numeric", month: "long", day: "numeric" }
                  )}
                </time>
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium uppercase text-primary">
                  {item.category === "news"
                    ? lang === "mn" ? "Мэдээ" : "ニュース"
                    : lang === "mn" ? "Үйл ажиллагаа" : "活動"}
                </span>
              </div>
              <h3 className="mt-2.5 line-clamp-2 text-base font-semibold leading-snug text-foreground">
                {lang === "mn" ? item.title : (item.titleJp || item.title)}
              </h3>
              <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                {item.excerpt}
              </p>
            </Card>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button href="/news" variant="secondary" className="gap-2">
            {lang === "mn" ? "Бүгдийг харах" : "すべて見る"}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
