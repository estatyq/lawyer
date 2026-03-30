import Link from "next/link";
import { Phone, MessageCircle } from "lucide-react";
import { getMenuItems, getSettings, type MenuItem } from "@/lib/settings";
import Logo from "@/components/public/logo";
import MobileNav from "@/components/public/mobile-nav";

export default async function Header() {
  const [menuItems, settings] = await Promise.all([
    getMenuItems(),
    getSettings(),
  ]);

  const navItems = menuItems.map((item: MenuItem) => ({
    id: item.id,
    label: item.label,
    url: item.url,
  }));

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 py-3 2xl:flex-nowrap">
          {/* Logo */}
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <Logo className="h-10 w-10" />
            <div className="leading-tight">
              <span className="font-bold text-[#1e3a5f] text-sm block">Жупинський</span>
              <span className="text-[10px] text-gray-500 uppercase tracking-widest">Адвокат</span>
            </div>
          </Link>

          {/* Desktop nav — hidden on mobile */}
          <nav className="order-3 hidden w-full lg:flex lg:flex-wrap lg:items-center lg:justify-center lg:gap-x-4 lg:gap-y-2 2xl:order-none 2xl:w-auto 2xl:flex-1 2xl:flex-nowrap 2xl:gap-5">
            {navItems.map((item) => (
              <Link
                key={item.id}
                href={item.url}
                className="text-sm font-medium text-gray-600 hover:text-blue-700 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right side: contacts + burger */}
          <div className="flex shrink-0 flex-wrap items-center justify-end gap-2">
            {settings.telegram && (
              <a href={settings.telegram} target="_blank" rel="noreferrer" className="hidden md:flex items-center gap-1 text-xs font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg px-3 py-2 transition-colors">
                <MessageCircle className="h-3.5 w-3.5" />Telegram
              </a>
            )}
            {settings.phone && (
              <a href={`tel:${settings.phone.replace(/\s+/g, "")}`} className="hidden md:flex items-center gap-1 text-sm font-semibold text-green-700">
                <Phone className="h-4 w-4" />{settings.phone}
              </a>
            )}
            <a
              href={`tel:${(settings.phone || "").replace(/\s+/g, "")}`}
              className="rounded-lg bg-green-600 hover:bg-green-700 px-4 py-2 text-sm font-medium text-white transition-colors"
            >
              Консультація
            </a>

            {/* Burger menu — mobile only */}
            <MobileNav
              items={navItems}
              phone={settings.phone}
              telegram={settings.telegram}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
