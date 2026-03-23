import { news } from "@/data/news";
import { notFound } from "next/navigation";
import NewsDetailClient from "./NewsDetailClient";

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

  const relatedNews = news.filter((n) => n.id !== article.id).slice(0, 3);

  return <NewsDetailClient article={article} relatedNews={relatedNews} />;
}
