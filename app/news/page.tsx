"use client";

import { useState } from "react";
import { news } from "@/data/news";
import Card from "@/components/ui/Card";
import SectionHeading from "@/components/ui/SectionHeading";
import { Calendar } from "lucide-react";

type Filter = "all" | "news" | "activity";

const filterTabs: { value: Filter; label: string }[] = [
  { value: "all", label: "Бүгд" },
  { value: "news", label: "Мэдээ" },
  { value: "activity", label: "Үйл ажиллагаа" },
];

export default function NewsPage() {
  const [filter, setFilter] = useState<Filter>("all");

  const filtered =
    filter === "all" ? news : news.filter((n) => n.category === filter);

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Мэдээ"
          subtitle="Нийгэмлэгийн мэдээ мэдээлэл, үйл ажиллагааны тайлан"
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
              {tab.label}
            </button>
          ))}
        </div>

        {/* News grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <Card
              key={item.id}
              image={item.image}
              imageAlt={item.title}
              href={`/news/${item.slug}`}
            >
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Calendar className="h-3.5 w-3.5" />
                <time dateTime={item.date}>
                  {new Date(item.date).toLocaleDateString("mn-MN", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium uppercase text-primary">
                  {item.category === "news" ? "Мэдээ" : "Үйл ажиллагаа"}
                </span>
              </div>
              <h3 className="mt-2.5 line-clamp-2 text-base font-semibold leading-snug text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                {item.excerpt}
              </p>
              <p className="mt-3 text-sm font-medium text-primary">
                Дэлгэрэнгүй →
              </p>
            </Card>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="py-20 text-center text-muted-foreground">
            Энэ ангиллын мэдээ олдсонгүй.
          </p>
        )}
      </div>
    </div>
  );
}
