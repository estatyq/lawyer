import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await prisma.article.findUnique({ where: { slug } });
  if (!article) return {};
  return {
    title: article.seoTitle || `${article.title} — Блог`,
    description: article.seoDescription || article.excerpt || "",
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await prisma.article.findUnique({
    where: { slug, status: "published" },
    include: { category: true },
  });
  if (!article) notFound();

  const relatedServices = await prisma.service.findMany({
    where: { status: "published" },
    take: 3,
    orderBy: { order: "asc" },
  });

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <nav className="text-sm text-gray-500 mb-4">
          <Link href="/blog" className="hover:text-blue-700">Блог</Link> / {article.title}
        </nav>
        {article.image && <img src={article.image} alt={article.title} className="w-full h-64 object-cover rounded-xl mb-6" />}
        <h1 className="text-3xl font-bold mb-3">{article.title}</h1>
        <div className="flex items-center gap-3 text-sm text-gray-500 mb-8">
          {article.category && <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded">{article.category.name}</span>}
          <span>{article.createdAt.toLocaleDateString("uk-UA")}</span>
        </div>
        {article.content && (
          <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: article.content }} />
        )}

        {relatedServices.length > 0 && (
          <div className="mt-12 border-t pt-8">
            <h2 className="text-xl font-semibold mb-4">Наші послуги</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedServices.map((s) => (
                <Link key={s.id} href={`/services/${s.slug}`} className="rounded-lg border p-4 hover:shadow-md transition-shadow">
                  <h3 className="font-medium text-sm">{s.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
