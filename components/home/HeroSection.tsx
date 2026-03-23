"use client";

import Button from "@/components/ui/Button";
import { Users, GraduationCap } from "lucide-react";
import { useLang } from "@/lib/LanguageContext";

export default function HeroSection() {
  const { lang } = useLang();

  return (
    <section className="relative overflow-hidden bg-secondary text-white">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-primary" />
        <div className="absolute -bottom-32 -left-32 h-[500px] w-[500px] rounded-full bg-accent" />
        <div className="absolute right-1/4 top-1/2 h-64 w-64 rounded-full bg-white" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm backdrop-blur-sm">
            <GraduationCap className="h-4 w-4 text-accent" />
            <span>帰国留学生会</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            ЖУГАМО
          </h1>
          <p className="mt-3 text-xl font-medium text-white/90 sm:text-2xl">
            {lang === "mn"
              ? "Монгол дахь Японд сургууль төгсөгчдийн нийгэмлэг"
              : "帰国留学生会"}
          </p>

          {/* Description */}
          <p className="mt-6 max-w-lg text-base leading-relaxed text-white/70 sm:text-lg">
            {lang === "mn"
              ? "Японд суралцаж төгссөн Монгол иргэдийн хамтын нийгэмлэг. Бид гишүүдийн хоорондын харилцааг бэхжүүлж, Монгол-Японы найрамдлыг хөгжүүлэхэд хувь нэмрээ оруулж байна."
              : "日本で学んだモンゴル人の同窓会です。会員間の交流を深め、モンゴルと日本の友好関係の発展に貢献しています。"}
          </p>

          {/* Stats */}
          <div className="mt-8 flex gap-8">
            <div>
              <p className="text-3xl font-bold text-accent">500+</p>
              <p className="mt-1 text-sm text-white/60">
                {lang === "mn" ? "Гишүүд" : "会員"}
              </p>
            </div>
            <div>
              <p className="text-3xl font-bold text-accent">30+</p>
              <p className="mt-1 text-sm text-white/60">
                {lang === "mn" ? "Жилийн түүх" : "年の歴史"}
              </p>
            </div>
            <div>
              <p className="text-3xl font-bold text-accent">50+</p>
              <p className="mt-1 text-sm text-white/60">
                {lang === "mn" ? "Арга хэмжээ" : "イベント"}
              </p>
            </div>
          </div>

          {/* CTAs */}
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/about" size="lg" className="gap-2">
              <Users className="h-4 w-4" />
              {lang === "mn" ? "Дэлгэрэнгүй" : "詳細"}
            </Button>
            <Button
              href="https://forms.gle/g2AAkL2rX1jFKaCDA"
              variant="secondary"
              size="lg"
              className="border-white/30 text-white hover:bg-white/10 hover:text-white"
            >
              {lang === "mn" ? "Гишүүн болох" : "会員になる"}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
