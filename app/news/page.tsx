"use client";

import { useState } from "react";
import { news } from "@/data/news";
import Card from "@/components/ui/Card";
import SectionHeading from "@/components/ui/SectionHeading";
import { Calendar } from "lucide-react";
import { useLang } from "@/lib/LanguageContext";

type Filter = "all" | "news" | "activity";

const filterTabs: { value: Filter; label: string; labelJp: string }[] = [
  { value: "all", label: "Бүгд", labelJp: "すべて" },
  { value: "news", label: "Мэдээ", labelJp: "ニュース" },
  { value: "activity", label: "Үйл ажиллагаа", labelJp: "活動" },
];

export default function NewsPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const { lang } = useLang();

  const filtered =
    filter === "all" ? news : news.filter((n) => n.category === filter);

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title={lang === "mn" ? "Мэдээ" : "ニュース"}
          subtitle={
            lang === "mn"
              ? "Нийгэмлэгийн мэдээ мэдээлэл, үйл ажиллагааны тайлан"
              : "協会のニュースと活動報告"
          }
        />

        {/* Filter tabs */}
        <div className="mb-8 flex justify-center gap-2">
          {filterTabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setFilter(tab.value)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                filter === tab.value
                  ? "bg-primary text-white shadow-sm"
                  : "bg-white text-foreground/70 hover:bg-muted"
              }`}
            >
              {lang === "mn" ? tab.label : tab.labelJp}
            </button>
          ))}
        </div>

        {/* News grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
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
              <p className="mt-3 text-sm font-medium text-primary">
                {lang === "mn" ? "Дэлгэрэнгүй →" : "詳細 →"}
              </p>
            </Card>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="py-20 text-center text-muted-foreground">
            {lang === "mn"
              ? "Энэ ангиллын мэдээ олдсонгүй."
              : "該当するニュースが見つかりませんでした。"}
          </p>
        )}
      </div>
    </div>
  );
}
