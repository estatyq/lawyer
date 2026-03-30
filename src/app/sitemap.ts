import { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";
import { safeQuery } from "@/lib/safe-db";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";

  const [services, cases, articles] = await Promise.all([
    safeQuery<Array<{ slug: string; updatedAt: Date }>>(
      () =>
        prisma.service.findMany({
          where: { status: "published" },
          select: { slug: true, updatedAt: true },
        }),
      []
    ),
    safeQuery<Array<{ slug: string; updatedAt: Date }>>(
      () =>
        prisma.case.findMany({
          where: { status: "published" },
          select: { slug: true, updatedAt: true },
        }),
      []
    ),
    safeQuery<Array<{ slug: string; updatedAt: Date }>>(
      () =>
        prisma.article.findMany({
          where: { status: "published" },
          select: { slug: true, updatedAt: true },
        }),
      []
    ),
  ]);

  return [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/services`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/cases`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/blog`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/prices`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/contacts`, changeFrequency: "monthly", priority: 0.7 },
    ...services.map((s) => ({
      url: `${baseUrl}/services/${s.slug}`,
      lastModified: s.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...cases.map((c) => ({
      url: `${baseUrl}/cases/${c.slug}`,
      lastModified: c.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...articles.map((a) => ({
      url: `${baseUrl}/blog/${a.slug}`,
      lastModified: a.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
