import Button from "@/components/ui/Button";
import { Users, GraduationCap } from "lucide-react";

export default function HeroSection() {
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
            <span>モンゴル日本同窓会</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            ЖУГАМО
          </h1>
          <p className="mt-3 text-xl font-medium text-white/90 sm:text-2xl">
            Монгол дахь Японд сургууль төгсөгчдийн нийгэмлэг
          </p>

          {/* Description */}
          <p className="mt-6 max-w-lg text-base leading-relaxed text-white/70 sm:text-lg">
            Японд суралцаж төгссөн Монгол иргэдийн хамтын нийгэмлэг. Бид
            гишүүдийн хоорондын харилцааг бэхжүүлж, Монгол-Японы найрамдлыг
            хөгжүүлэхэд хувь нэмрээ оруулж байна.
          </p>

          {/* Stats */}
          <div className="mt-8 flex gap-8">
            <div>
              <p className="text-3xl font-bold text-accent">500+</p>
              <p className="mt-1 text-sm text-white/60">Гишүүд</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-accent">10+</p>
              <p className="mt-1 text-sm text-white/60">Жилийн түүх</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-accent">50+</p>
              <p className="mt-1 text-sm text-white/60">Арга хэмжээ</p>
            </div>
          </div>

          {/* CTAs */}
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/about" size="lg" className="gap-2">
              <Users className="h-4 w-4" />
              Дэлгэрэнгүй
            </Button>
            <Button
              href="/members"
              variant="secondary"
              size="lg"
              className="border-white/30 text-white hover:bg-white/10 hover:text-white"
            >
              Гишүүн болох
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
