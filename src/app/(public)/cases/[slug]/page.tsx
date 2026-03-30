import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = await prisma.case.findUnique({ where: { slug } });
  if (!c) return {};
  return { title: `${c.title} — Судова практика` };
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const c = await prisma.case.findUnique({
    where: { slug, status: "published" },
    include: { category: true },
  });
  if (!c) notFound();

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <nav className="text-sm text-gray-500 mb-4">
        <Link href="/cases" className="hover:text-blue-700">Практика</Link> / {c.title}
      </nav>
      <h1 className="text-3xl font-bold mb-4">{c.title}</h1>
      {c.category && <span className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded">{c.category.name}</span>}
      {c.date && <p className="text-sm text-gray-500 mt-2">{c.date.toLocaleDateString("uk-UA")}</p>}

      {c.situation && (
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-3">Ситуація</h2>
          <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: c.situation }} />
        </div>
      )}
      {c.actions && (
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-3">Наші дії</h2>
          <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: c.actions }} />
        </div>
      )}
      {c.result && (
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-3">Результат</h2>
          <div className="prose max-w-none bg-green-50 rounded-lg p-6" dangerouslySetInnerHTML={{ __html: c.result }} />
        </div>
      )}
    </div>
  );
}
