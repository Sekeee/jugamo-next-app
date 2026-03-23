import ImageWithFallback from "@/components/ui/ImageWithFallback";
import { activities } from "@/data/activities";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  Calendar,
  MapPin,
  Target,
  Footprints,
  Trophy,
  Home,
  BookOpen,
  PartyPopper,
  Plane,
  GraduationCap,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Үйл ажиллагаа",
  description: "Жугамо нийгэмлэгийн зохион байгуулж буй арга хэмжээнүүд",
};

const annualPlan = [
  { icon: Footprints, label: "Явган аялал", period: "9 сар" },
  { icon: Trophy, label: "Спортын тэмцээн", period: "3-4 сар" },
  { icon: Home, label: "ЖАИКА Homestay хөтөлбөр", period: "5 сар" },
  { icon: BookOpen, label: "Бизнесийн семинар", period: "2 сар" },
  { icon: PartyPopper, label: "Шинэ жилийн баяр", period: "12 сар" },
  { icon: PartyPopper, label: "Halloween Party", period: "10 сар" },
  { icon: Plane, label: "Study Tour (Япон)", period: "11 сар" },
  { icon: GraduationCap, label: "Сургууль дээрх танилцуулга", period: "4 сар" },
];

export default function ActivitiesPage() {
  const sorted = [...activities].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Үйл ажиллагаа"
          subtitle="Нийгэмлэгийн зохион байгуулж буй арга хэмжээнүүд"
        />

        {/* Mission statement */}
        <div className="mx-auto mb-16 max-w-3xl rounded-2xl bg-secondary p-8 text-center text-white sm:p-10">
          <Target className="mx-auto mb-4 h-8 w-8 text-accent" />
          <h2 className="text-xl font-bold sm:text-2xl">Бидний зорилт</h2>
          <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
            Японд суралцаж төгссөн Монгол иргэдийн хоорондын харилцаа холбоог
            бэхжүүлж, мэдлэг туршлагаа хуваалцах, Монгол-Японы найрамдал,
            хамтын ажиллагааг хөгжүүлэхэд хувь нэмрээ оруулах.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 top-0 hidden h-full w-0.5 bg-border md:left-1/2 md:block md:-translate-x-px" />

          <div className="space-y-10 md:space-y-16">
            {sorted.map((activity, index) => {
              const isLeft = index % 2 === 0;

              return (
                <div key={activity.id} className="relative md:flex md:gap-8">
                  {/* Timeline dot */}
                  <div className="absolute left-4 top-0 z-10 hidden h-4 w-4 -translate-x-1/2 rounded-full border-4 border-white bg-primary md:left-1/2 md:block" />

                  {/* Spacer for alternating layout */}
                  {!isLeft && (
                    <div className="hidden md:block md:w-1/2" />
                  )}

                  {/* Card */}
                  <div
                    className={`group overflow-hidden rounded-xl border border-border bg-white shadow-sm transition-shadow hover:shadow-lg md:w-1/2 ${
                      isLeft ? "md:pr-8" : "md:pl-8"
                    }`}
                  >
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <ImageWithFallback
                        src={activity.image}
                        alt={activity.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        fallbackSrc="https://placehold.co/800x400/1B365D/ffffff?text=JUGAMO"
                      />
                    </div>
                    <div className="p-5 sm:p-6">
                      <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5" />
                          {new Date(activity.date).toLocaleDateString("mn-MN", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5" />
                          {activity.location}
                        </span>
                      </div>
                      <h3 className="mt-2.5 text-lg font-bold text-foreground">
                        {activity.title}
                      </h3>
                      {activity.titleJp && (
                        <p className="mt-0.5 text-sm text-muted-foreground">
                          {activity.titleJp}
                        </p>
                      )}
                      <p className="mt-3 text-sm leading-relaxed text-foreground/70">
                        {activity.description}
                      </p>
                    </div>
                  </div>

                  {/* Spacer for alternating layout */}
                  {isLeft && (
                    <div className="hidden md:block md:w-1/2" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Annual plan */}
        <div className="mt-20">
          <SectionHeading
            title="Жилийн төлөвлөгөө"
            subtitle="Жил бүр уламжлал болгон зохион байгуулагддаг арга хэмжээнүүд"
          />

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {annualPlan.map((item, i) => (
              <div
                key={i}
                className="group rounded-xl border border-border bg-white p-5 text-center transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <item.icon className="h-5 w-5" />
                </div>
                <h4 className="mt-3 text-sm font-semibold text-foreground">
                  {item.label}
                </h4>
                <p className="mt-1 text-xs text-muted-foreground">
                  {item.period}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
