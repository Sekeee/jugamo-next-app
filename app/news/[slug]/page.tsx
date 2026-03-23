import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { news } from "@/data/news";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { ArrowLeft, Calendar, User, ChevronRight } from "lucide-react";

export function generateStaticParams() {
  return news.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = news.find((n) => n.slug === slug);
  if (!article) return { title: "Мэдээ олдсонгүй" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = news.find((n) => n.slug === slug);

  if (!article) notFound();

  const relatedNews = news
    .filter((n) => n.id !== article.id)
    .slice(0, 3);

  return (
    <div className="py-8 sm:py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-1.5 text-sm text-muted-foreground">
          <Link href="/" className="transition-colors hover:text-primary">
            Нүүр
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/news" className="transition-colors hover:text-primary">
            Мэдээ
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="line-clamp-1 max-w-[200px] text-foreground">
            {article.title}
          </span>
        </nav>

        {/* Back button */}
        <Button
          href="/news"
          variant="secondary"
          size="sm"
          className="mb-6 gap-1.5"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Буцах
        </Button>

        {/* Article header */}
        <article>
          <div className="mb-4 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              <time dateTime={article.date}>
                {new Date(article.date).toLocaleDateString("mn-MN", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
            </span>
            <span className="flex items-center gap-1.5">
              <User className="h-4 w-4" />
              {article.author}
            </span>
            <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
              {article.category === "news" ? "Мэдээ" : "Үйл ажиллагаа"}
            </span>
          </div>

          <h1 className="text-2xl font-bold leading-tight text-foreground sm:text-3xl lg:text-4xl">
            {article.title}
          </h1>

          {article.titleJp && (
            <p className="mt-2 text-base text-muted-foreground">
              {article.titleJp}
            </p>
          )}

          {/* Hero image */}
          <div className="relative mt-6 aspect-[2/1] overflow-hidden rounded-xl">
            <Image
              src={article.image}
              alt={article.title}
              fill
              className="object-cover"
              sizes="(max-width: 896px) 100vw, 896px"
              priority
            />
          </div>

          {/* Content */}
          <div className="mt-8 text-base leading-relaxed text-foreground/80 sm:text-lg sm:leading-relaxed">
            <p>{article.content}</p>
          </div>
        </article>

        {/* Divider */}
        <hr className="my-12 border-border" />

        {/* Related news */}
        <section>
          <h2 className="mb-6 text-xl font-bold text-foreground">
            Бусад мэдээ
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {relatedNews.map((item) => (
              <Card
                key={item.id}
                image={item.image}
                imageAlt={item.title}
                href={`/news/${item.slug}`}
              >
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  <time dateTime={item.date}>
                    {new Date(item.date).toLocaleDateString("mn-MN", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </time>
                </div>
                <h3 className="mt-2 line-clamp-2 text-sm font-semibold text-foreground">
                  {item.title}
                </h3>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
