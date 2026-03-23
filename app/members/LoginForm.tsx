"use client";

import { Lock, UserPlus } from "lucide-react";

export default function LoginForm() {
  return (
    <div className="rounded-2xl border border-border bg-white p-8 shadow-sm sm:p-10">
      <div className="mb-6 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
          <Lock className="h-6 w-6 text-primary" />
        </div>
        <h1 className="text-2xl font-bold text-foreground">Миний ЖУГАМО</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Гишүүний хэсэгт нэвтрэх
        </p>
      </div>

      <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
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
  );
}
