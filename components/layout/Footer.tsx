import Link from "next/link";
import { Mail, Phone, Facebook, Instagram } from "lucide-react";

const quickLinks = [
  { href: "/", label: "Нүүр" },
  { href: "/news", label: "Мэдээ" },
  { href: "/activities", label: "Үйл ажиллагаа" },
  { href: "/gallery", label: "Зургийн цомог" },
  { href: "/books", label: "Ном" },
  { href: "/about", label: "Бидний тухай" },
  { href: "/members", label: "Миний ЖУГАМО" },
];

export default function Footer() {
  return (
    <footer className="bg-secondary text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* Column 1: Logo & description */}
          <div>
            <h3 className="text-2xl font-bold tracking-tight">ЖУГАМО</h3>
            <p className="mt-1 text-sm text-white/60">JUGAMO</p>
            <p className="mt-4 text-sm leading-relaxed text-white/80">
              Монгол дахь Японд сургууль төгсөгчдийн нийгэмлэг. Японд суралцаж
              төгссөн Монгол иргэдийн хоорондын харилцаа холбоог бэхжүүлж,
              Монгол-Японы найрамдлыг хөгжүүлэхэд хувь нэмрээ оруулж байна.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/60">
              Холбоосууд
            </h4>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/80 transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact info */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/60">
              Холбоо барих
            </h4>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href="mailto:jugamo.mn@gmail.com"
                  className="flex items-center gap-2.5 text-sm text-white/80 transition-colors hover:text-accent"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  jugamo.mn@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+97699158515"
                  className="flex items-center gap-2.5 text-sm text-white/80 transition-colors hover:text-accent"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  99158515
                </a>
              </li>
              <li>
                <a
                  href="tel:+97699103264"
                  className="flex items-center gap-2.5 text-sm text-white/80 transition-colors hover:text-accent"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  99103264
                </a>
              </li>
            </ul>
            <p className="mt-6 text-xs leading-relaxed text-white/50">
              Японд сургууль төгсөгчдийн
              <br />
              Жугамо нийгэмлэг
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/50">
          © 2015–2026 JUGAMO. Зохиогчийн эрх хуулиар хамгаалагдсан.
        </div>
      </div>
    </footer>
  );
}
