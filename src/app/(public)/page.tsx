import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getSettings } from "@/lib/settings";
import { safeQuery } from "@/lib/safe-db";
import HeroSection from "@/components/public/hero-section";
import Credentials from "@/components/public/credentials";
import StatsBar from "@/components/public/stats-bar";
import WhyChoose from "@/components/public/why-choose";
import DirectionsSection from "@/components/public/directions-section";
import WonCases from "@/components/public/won-cases";
import ProcessSection from "@/components/public/process-section";
import FAQSection from "@/components/public/faq-section";

import CTASection from "@/components/public/cta-section";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [cases, articles, settings] = await Promise.all([
    safeQuery(() => prisma.case.findMany({ where: { status: "published" }, orderBy: { createdAt: "desc" }, take: 3 }), []),
    safeQuery(() => prisma.article.findMany({ where: { status: "published" }, orderBy: { createdAt: "desc" }, take: 3 }), []),
    getSettings(),
  ]);

  return (
    <div>
      <HeroSection s={settings} />
      <Credentials />
      <StatsBar />
      <WhyChoose />
      <DirectionsSection />
      <WonCases hasDbCases={cases.length > 0} />
      <ProcessSection />

      {articles.length > 0 && (
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-3">Корисні статті</h2>
            <p className="text-gray-500 text-center mb-12">Юридичні поради та роз&apos;яснення</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {articles.map((a: any) => (
                <Link key={a.id} href={`/blog/${a.slug}`} className="group rounded-xl border p-6 hover:shadow-lg transition-all">
                  <h3 className="font-semibold mb-2 group-hover:text-blue-700">{a.title}</h3>
                  {a.excerpt && <p className="text-sm text-gray-600 line-clamp-3">{a.excerpt}</p>}
                  <p className="text-xs text-gray-400 mt-3">{new Date(a.createdAt).toLocaleDateString("uk-UA")}</p>
                </Link>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link href="/blog" className="text-blue-700 font-medium hover:underline">Всі статті →</Link>
            </div>
          </div>
        </section>
      )}

      <FAQSection />
      <CTASection s={settings} />
    </div>
  );
}
