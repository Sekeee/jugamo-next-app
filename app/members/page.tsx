import { Star, Calendar, BookOpen, Users } from "lucide-react";
import type { Metadata } from "next";
import LoginForm from "./LoginForm";

export const metadata: Metadata = {
  title: "Миний ЖУГАМО",
  description: "Жугамо нийгэмлэгийн гишүүдийн хэсэг",
};

const benefits = [
  {
    icon: Calendar,
    title: "Арга хэмжээнд оролцох",
    description: "Нийгэмлэгийн бүх арга хэмжээнд тэргүүн ээлжинд бүртгүүлэх",
  },
  {
    icon: Users,
    title: "Нетворкинг",
    description:
      "Японд суралцаж төгссөн 500+ гишүүдтэй холбогдох боломж",
  },
  {
    icon: BookOpen,
    title: "Мэдээлэл авах",
    description: "Япон-Монголын бизнес, боловсролын мэдээллийг тэргүүн ээлжинд авах",
  },
  {
    icon: Star,
    title: "Тусгай хөнгөлөлт",
    description: "Хамтрагч байгууллагуудын үйлчилгээний хөнгөлөлт эдлэх",
  },
];

export default function MembersPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-md">
          <LoginForm />
        </div>

        {/* Member benefits */}
        <div className="mx-auto mt-16 max-w-3xl">
          <h2 className="mb-8 text-center text-xl font-bold text-foreground">
            Гишүүнчлэлийн давуу тал
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {benefits.map((benefit, i) => (
              <div
                key={i}
                className="flex gap-4 rounded-xl border border-border bg-white p-5 transition-shadow hover:shadow-md"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <benefit.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">
                    {benefit.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
