import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { safeQuery } from "@/lib/safe-db";
import { Briefcase } from "lucide-react";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Послуги — Адвокат",
  description: "Повний спектр юридичних послуг: кримінальне право, цивільне право, сімейне право, господарське право.",
};

export default async function ServicesPage() {
  const [services] = await Promise.all([
    safeQuery(() => prisma.service.findMany({ where: { status: "published" }, orderBy: { order: "asc" }, include: { category: true } }), []),
  ]);

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Послуги</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <Link key={service.id} href={`/services/${service.slug}`} className="group card-vizitka p-6">
            <Briefcase className="h-8 w-8 text-blue-700 mb-4 transition-transform group-hover:scale-110" />
            <h2 className="text-lg font-semibold mb-2 group-hover:text-blue-700 transition-colors">{service.title}</h2>
            {service.category && <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">{service.category.name}</span>}
            <p className="text-sm text-gray-600 mt-3">{service.shortDescription}</p>
            {service.price && <p className="mt-3 text-sm font-medium text-blue-700">{service.price}</p>}
          </Link>
        ))}
      </div>
    </div>
  );
}
