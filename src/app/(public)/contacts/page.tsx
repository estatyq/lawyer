import { getSettings } from "@/lib/settings";
import LeadForm from "@/components/public/lead-form";
import { Phone, Mail, MapPin } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Контакти — Адвокат",
  description: "Зв'яжіться з нами для безкоштовної юридичної консультації.",
};

export default async function ContactsPage() {
  const settings = await getSettings();

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Контакти</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <div className="space-y-6 mb-8">
            {settings.phone && (
              <div className="flex items-start gap-4">
                <div className="rounded-lg bg-blue-50 p-3">
                  <Phone className="h-5 w-5 text-blue-700" />
                </div>
                <div>
                  <h3 className="font-semibold">Телефон</h3>
                  <a href={`tel:${settings.phone.replace(/\s+/g, "")}`} className="text-blue-700 hover:underline">
                    {settings.phone}
                  </a>
                </div>
              </div>
            )}
            {settings.email && (
              <div className="flex items-start gap-4">
                <div className="rounded-lg bg-blue-50 p-3">
                  <Mail className="h-5 w-5 text-blue-700" />
                </div>
                <div>
                  <h3 className="font-semibold">Email</h3>
                  <a href={`mailto:${settings.email}`} className="text-blue-700 hover:underline">
                    {settings.email}
                  </a>
                </div>
              </div>
            )}
            {settings.address && (
              <div className="flex items-start gap-4">
                <div className="rounded-lg bg-blue-50 p-3">
                  <MapPin className="h-5 w-5 text-blue-700" />
                </div>
                <div>
                  <h3 className="font-semibold">Адреса</h3>
                  <p className="text-gray-600">{settings.address}</p>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-3">
            {settings.telegram && (
              <a href={settings.telegram} target="_blank" rel="noopener noreferrer"
                className="rounded-lg bg-blue-500 text-white px-4 py-2 text-sm font-medium hover:bg-blue-600 transition-colors">
                Telegram
              </a>
            )}
            {settings.viber && (
              <a href={settings.viber} target="_blank" rel="noopener noreferrer"
                className="rounded-lg bg-purple-500 text-white px-4 py-2 text-sm font-medium hover:bg-purple-600 transition-colors">
                Viber
              </a>
            )}
            {settings.facebook && (
              <a href={settings.facebook} target="_blank" rel="noopener noreferrer"
                className="rounded-lg bg-blue-600 text-white px-4 py-2 text-sm font-medium hover:bg-blue-700 transition-colors">
                Facebook
              </a>
            )}
          </div>
        </div>

        <div className="bg-gray-50 rounded-xl p-8">
          <LeadForm source="contacts" title="Написати нам" />
        </div>
      </div>
    </div>
  );
}
