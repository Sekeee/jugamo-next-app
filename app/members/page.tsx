import { Lock, UserPlus, Star, Calendar, BookOpen, Users } from "lucide-react";
import type { Metadata } from "next";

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
          {/* Login card */}
          <div className="rounded-2xl border border-border bg-white p-8 shadow-sm sm:p-10">
            <div className="mb-6 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <Lock className="h-6 w-6 text-primary" />
              </div>
              <h1 className="text-2xl font-bold text-foreground">
                Миний ЖУГАМО
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Гишүүний хэсэгт нэвтрэх
              </p>
            </div>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="space-y-4"
            >
              <div>
                <label
                  htmlFor="username"
                  className="mb-1.5 block text-sm font-medium text-foreground"
                >
                  Нэвтрэх нэр
                </label>
                <input
                  id="username"
                  type="text"
                  placeholder="Username"
                  className="w-full rounded-lg border border-border bg-muted px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="mb-1.5 block text-sm font-medium text-foreground"
                >
                  Нууц үг
                </label>
                <input
                  id="password"
                  type="password"
                  placeholder="Password"
                  className="w-full rounded-lg border border-border bg-muted px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-primary py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-primary-dark"
              >
                Нэвтрэх
              </button>
            </form>

            <div className="mt-5 flex items-center justify-center gap-2 text-sm">
              <UserPlus className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">Шинэ гишүүн үү?</span>
              <a
                href="mailto:jugamo.mn@gmail.com"
                className="font-medium text-primary hover:text-primary-dark"
              >
                Бүртгүүлэх
              </a>
            </div>

            <p className="mt-4 text-center text-xs text-muted-foreground/60">
              * Нэвтрэх систем удахгүй нэвтрүүлэгдэнэ
            </p>
          </div>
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
