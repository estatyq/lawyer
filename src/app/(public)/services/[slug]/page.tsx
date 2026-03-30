import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import LeadForm from "@/components/public/lead-form";
import Link from "next/link";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = await prisma.service.findUnique({ where: { slug } });
  if (!service) return {};
  return {
    title: service.seoTitle || `${service.title} — Адвокат`,
    description: service.seoDescription || service.shortDescription || "",
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = await prisma.service.findUnique({
    where: { slug, status: "published" },
    include: { category: true },
  });

  if (!service) notFound();

  const relatedCases = await prisma.case.findMany({
    where: { status: "published" },
    take: 3,
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <nav className="text-sm text-gray-500 mb-4">
            <Link href="/services" className="hover:text-blue-700">Послуги</Link> / {service.title}
          </nav>
          <h1 className="text-3xl font-bold mb-4">{service.title}</h1>
          {service.category && (
            <span className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded mb-4 inline-block">{service.category.name}</span>
          )}
          {service.price && <p className="text-lg font-semibold text-blue-700 mb-6">{service.price}</p>}
          {service.content && (
            <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: service.content }} />
          )}

          {relatedCases.length > 0 && (
            <div className="mt-12">
              <h2 className="text-2xl font-bold mb-4">Пов&apos;язані кейси</h2>
              <div className="space-y-3">
                {relatedCases.map((c) => (
                  <Link key={c.id} href={`/cases/${c.slug}`} className="block rounded-lg border p-4 hover:shadow-md transition-shadow">
                    <h3 className="font-medium">{c.title}</h3>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
        <div>
          <div className="sticky top-20 bg-gray-50 rounded-xl p-6">
            <LeadForm source={`service-${service.slug}`} title="Замовити консультацію" />
          </div>
        </div>
      </div>
    </div>
  );
}
