import Credentials from "@/components/public/credentials";
import { getSettings } from "@/lib/settings";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return {
    title: s.aboutTitle ? `${s.aboutTitle} — ${s.siteName || "Адвокат"}` : "Про адвоката",
    description: s.siteDescription || "",
  };
}

export default async function AboutPage() {
  const s = await getSettings();

  const specializations = s.aboutSpecializations
    ? s.aboutSpecializations.split("\n").map((l: string) => l.trim()).filter(Boolean)
    : [];

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Про адвоката</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        <div>
          {s.aboutTitle && <h2 className="text-2xl font-semibold mb-4">{s.aboutTitle}</h2>}
          {s.aboutContent && (
            <div className="prose max-w-none text-gray-600" dangerouslySetInnerHTML={{ __html: s.aboutContent }} />
          )}
          {!s.aboutContent && (
            <p className="text-gray-400 italic">Заповніть інформацію про адвоката в адмін-панелі → Налаштування</p>
          )}
        </div>
        <div>
          <Credentials />
        </div>
      </div>

      {specializations.length > 0 && (
        <div>
          <h2 className="text-2xl font-semibold mb-6">Спеціалізація</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {specializations.map((spec: string) => (
              <div key={spec} className="flex items-center gap-3 card-vizitka p-4">
                <div className="h-2 w-2 rounded-full bg-blue-700" />
                <span className="font-medium">{spec}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
