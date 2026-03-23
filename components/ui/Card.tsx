import Link from "next/link";
import { type ReactNode } from "react";
import ImageWithFallback from "./ImageWithFallback";

interface CardProps {
  image?: string;
  imageAlt?: string;
  href?: string;
  children: ReactNode;
  className?: string;
}

export default function Card({
  image,
  imageAlt = "",
  href,
  children,
  className = "",
}: CardProps) {
  const content = (
    <div
      className={`group overflow-hidden rounded-xl border border-border bg-white transition-shadow duration-300 hover:shadow-lg ${className}`}
    >
      {image && (
        <div className="relative aspect-[16/10] overflow-hidden">
          <ImageWithFallback
            src={image}
            alt={imageAlt}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      )}
      <div className="p-5">{children}</div>
    </div>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return content;
}
