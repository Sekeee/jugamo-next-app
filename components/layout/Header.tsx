"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Globe } from "lucide-react";
import { useLang } from "@/lib/LanguageContext";

const navLinks = [
  { href: "/", label: "Нүүр", labelJp: "ホーム" },
  { href: "/news", label: "Мэдээ", labelJp: "ニュース" },
  { href: "/activities", label: "Үйл ажиллагаа", labelJp: "活動" },
  { href: "/gallery", label: "Зургийн цомог", labelJp: "ギャラリー" },
  { href: "/books", label: "Ном", labelJp: "書籍" },
  { href: "/about", label: "Бидний тухай", labelJp: "概要" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lang, toggleLang } = useLang();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white transition-shadow duration-300 ${
        scrolled ? "shadow-md" : "shadow-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold tracking-tight text-primary">
            ЖУГАМО
          </span>
          <span className="hidden text-xs leading-tight text-muted-foreground sm:block">
            {lang === "mn" ? (
              <>
                Монгол дахь Японд
                <br />
                төгсөгчдийн нийгэмлэг
              </>
            ) : (
              <>
                モンゴル日本
                <br />
                同窓会
              </>
            )}
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                isActive(link.href)
                  ? "bg-primary/10 text-primary"
                  : "text-foreground/70 hover:bg-muted hover:text-foreground"
              }`}
            >
              {lang === "mn" ? link.label : link.labelJp}
            </Link>
          ))}
        </nav>

        {/* Right side: language switcher + mobile toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleLang}
            className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-foreground/70 transition-colors hover:border-primary hover:text-primary"
          >
            <Globe className="h-3.5 w-3.5" />
            {lang === "mn" ? "日本語" : "MN"}
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-md p-2 text-foreground/70 hover:bg-muted lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <nav className="border-t border-border bg-white px-4 pb-4 pt-2 lg:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`block rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive(link.href)
                  ? "bg-primary/10 text-primary"
                  : "text-foreground/70 hover:bg-muted hover:text-foreground"
              }`}
            >
              {lang === "mn" ? link.label : link.labelJp}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
