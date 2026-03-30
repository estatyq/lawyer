import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { safeQuery } from "@/lib/safe-db";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Ціни — Адвокат",
  description: "Вартість юридичних послуг. Прозоре ціноутворення.",
};

export default async function PricesPage() {
  const services = await safeQuery(() => prisma.service.findMany({
    where: { status: "published" },
    orderBy: { order: "asc" },
    include: { category: true },
  }), []);

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-4">Вартість послуг</h1>
      <p className="text-gray-600 mb-8 max-w-2xl">
        Вартість юридичних послуг залежить від складності справи. Первинна консультація — безкоштовна.
        Зв&apos;яжіться з нами для точного розрахунку.
      </p>

      <div className="space-y-4">
        {services.map((service) => (
          <div key={service.id} className="flex items-center justify-between card-vizitka p-6">
            <div>
              <Link href={`/services/${service.slug}`} className="font-semibold text-lg hover:text-blue-700 transition-colors">
                {service.title}
              </Link>
              {service.category && (
                <p className="text-sm text-gray-500 mt-1">{service.category.name}</p>
              )}
              {service.shortDescription && (
                <p className="text-sm text-gray-600 mt-1">{service.shortDescription}</p>
              )}
            </div>
            <div className="text-right">
              {service.price ? (
                <span className="text-lg font-bold text-blue-700">{service.price}</span>
              ) : (
                <span className="text-sm text-gray-500">За домовленістю</span>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 bg-blue-50 rounded-xl p-8 text-center">
        <h2 className="text-xl font-semibold mb-2">Потрібна індивідуальна оцінка?</h2>
        <p className="text-gray-600 mb-4">Зв&apos;яжіться з нами для безкоштовної первинної консультації</p>
        <Link href="/contacts" className="inline-block rounded-lg bg-blue-700 text-white px-6 py-3 font-medium hover:bg-blue-800 transition-colors">
          Зв&apos;язатися
        </Link>
      </div>
    </div>
  );
}
