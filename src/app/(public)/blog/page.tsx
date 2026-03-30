import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { safeQuery } from "@/lib/safe-db";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Блог — Адвокат",
  description: "Корисні статті з юридичної тематики.",
};

export default async function BlogPage() {
  const articles = await safeQuery(() => prisma.article.findMany({
    where: { status: "published" },
    orderBy: { createdAt: "desc" },
    include: { category: true },
  }), []);

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Блог</h1>
      {articles.length === 0 ? (
        <p className="text-gray-500">Статей поки немає.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((a) => (
            <Link key={a.id} href={`/blog/${a.slug}`} className="group card-vizitka overflow-hidden">
              {a.image && <img src={a.image} alt={a.title} className="w-full h-48 object-cover" />}
              <div className="p-6">
                <h2 className="font-semibold text-lg mb-2 group-hover:text-blue-700 transition-colors">{a.title}</h2>
                {a.category && <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">{a.category.name}</span>}
                {a.excerpt && <p className="text-sm text-gray-600 mt-3 line-clamp-3">{a.excerpt}</p>}
                <p className="text-xs text-gray-400 mt-3">{a.createdAt.toLocaleDateString("uk-UA")}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
