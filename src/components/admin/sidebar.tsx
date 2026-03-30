"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  FileText,
  Briefcase,
  Scale,
  BookOpen,
  MessageSquare,
  Menu,
  Settings,
  Image,
  FolderOpen,
  LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/admin", label: "Дашборд", icon: LayoutDashboard },
  { href: "/admin/pages", label: "Сторінки", icon: FileText },
  { href: "/admin/services", label: "Послуги", icon: Briefcase },
  { href: "/admin/cases", label: "Кейси", icon: Scale },
  { href: "/admin/articles", label: "Статті", icon: BookOpen },
  { href: "/admin/categories", label: "Категорії", icon: FolderOpen },
  { href: "/admin/leads", label: "Заявки", icon: MessageSquare },
  { href: "/admin/menu", label: "Меню", icon: Menu },
  { href: "/admin/media", label: "Медіа", icon: Image },
  { href: "/admin/settings", label: "Налаштування", icon: Settings },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-64 flex-col border-r bg-white">
      <div className="flex h-16 items-center border-b px-6">
        <Link href="/admin" className="flex items-center gap-2 font-bold text-lg">
          <Scale className="h-6 w-6 text-blue-600" />
          <span>Адмін-панель</span>
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto p-4 space-y-1">
        {navItems.map((item) => {
          const isActive =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-blue-50 text-blue-700"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t p-4">
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-gray-600"
          onClick={() => signOut({ callbackUrl: "/admin/login" })}
        >
          <LogOut className="h-4 w-4" />
          Вийти
        </Button>
        <Link
          href="/"
          className="mt-2 flex items-center justify-center rounded-lg border px-3 py-2 text-xs text-gray-500 hover:bg-gray-50"
        >
          Перейти на сайт →
        </Link>
      </div>
    </aside>
  );
}
