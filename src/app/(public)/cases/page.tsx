import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { safeQuery } from "@/lib/safe-db";
import { Scale } from "lucide-react";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Судова практика — Адвокат",
  description: "Реальні кейси з нашої юридичної практики.",
};

export default async function CasesPage() {
  const cases = await safeQuery(() => prisma.case.findMany({
    where: { status: "published" },
    orderBy: { createdAt: "desc" },
    include: { category: true },
  }), []);

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Судова практика</h1>
      {cases.length === 0 ? (
        <p className="text-gray-500">Кейсів поки немає.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cases.map((c) => (
            <Link key={c.id} href={`/cases/${c.slug}`} className="group card-vizitka p-6">
              <Scale className="h-6 w-6 text-green-600 mb-3" />
              <h2 className="font-semibold mb-2 group-hover:text-blue-700">{c.title}</h2>
              {c.category && <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">{c.category.name}</span>}
              {c.result && <p className="text-sm text-gray-600 mt-3 line-clamp-3">{c.result.replace(/<[^>]+>/g, "")}</p>}
              {c.date && <p className="text-xs text-gray-400 mt-3">{c.date.toLocaleDateString("uk-UA")}</p>}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
