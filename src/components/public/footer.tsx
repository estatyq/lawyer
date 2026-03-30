import Link from "next/link";
import { Scale, Phone, Mail, MapPin } from "lucide-react";
import { getSettings } from "@/lib/settings";

export default async function Footer() {
  const settings = await getSettings();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Scale className="h-6 w-6 text-blue-400" />
              <span className="font-bold text-lg text-white">
                {settings.siteName || "Адвокат"}
              </span>
            </Link>
            <p className="text-sm text-gray-400">
              {settings.siteDescription || "Професійна юридична допомога"}
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Навігація</h3>
            <div className="space-y-2">
              <Link href="/services" className="block text-sm hover:text-white transition-colors">Послуги</Link>
              <Link href="/cases" className="block text-sm hover:text-white transition-colors">Практика</Link>
              <Link href="/blog" className="block text-sm hover:text-white transition-colors">Блог</Link>
              <Link href="/prices" className="block text-sm hover:text-white transition-colors">Ціни</Link>
              <Link href="/contacts" className="block text-sm hover:text-white transition-colors">Контакти</Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Контакти</h3>
            <div className="space-y-3">
              {settings.phone && (
                <a href={`tel:${settings.phone.replace(/\s+/g, "")}`} className="flex items-center gap-2 text-sm hover:text-white">
                  <Phone className="h-4 w-4 text-blue-400" />{settings.phone}
                </a>
              )}
              {settings.email && (
                <a href={`mailto:${settings.email}`} className="flex items-center gap-2 text-sm hover:text-white">
                  <Mail className="h-4 w-4 text-blue-400" />{settings.email}
                </a>
              )}
              {settings.address && (
                <div className="flex items-start gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-blue-400 mt-0.5" />{settings.address}
                </div>
              )}
            </div>
            <div className="flex gap-3 mt-4">
              {settings.telegram && (
                <a href={settings.telegram} target="_blank" rel="noopener noreferrer" className="text-xs bg-gray-800 px-3 py-1 rounded hover:bg-gray-700">Telegram</a>
              )}
              {settings.viber && (
                <a href={settings.viber} target="_blank" rel="noopener noreferrer" className="text-xs bg-gray-800 px-3 py-1 rounded hover:bg-gray-700">Viber</a>
              )}
              {settings.facebook && (
                <a href={settings.facebook} target="_blank" rel="noopener noreferrer" className="text-xs bg-gray-800 px-3 py-1 rounded hover:bg-gray-700">Facebook</a>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} {settings.siteName || "Адвокат"}. Усі права захищені.
        </div>
      </div>
    </footer>
  );
}
