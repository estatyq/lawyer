import { prisma } from "@/lib/prisma";
import { safeQuery } from "@/lib/safe-db";

export interface MenuItem {
  id: string;
  label: string;
  url: string;
  order: number;
  parentId: string | null;
  children?: MenuItem[];
}

const defaultSettings: Record<string, string> = {
  phone: "+380 (XX) XXX-XX-XX",
  email: "info@example.com",
  address: "м. Харків",
  telegram: "",
  viber: "",
  facebook: "",
  instagram: "",
  logo: "",
  siteName: "Адвокат — Юридичні послуги",
  siteDescription: "Професійна юридична допомога",
};

const defaultMenuItems: MenuItem[] = [
  { id: "1", label: "Головна", url: "/", order: 0, parentId: null, children: [] },
  { id: "2", label: "Про нас", url: "/about", order: 1, parentId: null, children: [] },
  { id: "3", label: "Послуги", url: "/services", order: 2, parentId: null, children: [] },
  { id: "4", label: "Практика", url: "/cases", order: 3, parentId: null, children: [] },
  { id: "5", label: "Блог", url: "/blog", order: 4, parentId: null, children: [] },
  { id: "6", label: "Ціни", url: "/prices", order: 5, parentId: null, children: [] },
  { id: "7", label: "Контакти", url: "/contacts", order: 6, parentId: null, children: [] },
];

export async function getSettings(): Promise<Record<string, string>> {
  return safeQuery(async () => {
    const settings = await prisma.siteSettings.findMany();
    const result: Record<string, string> = {};
    for (const s of settings) {
      result[s.key] = s.value;
    }
    return Object.keys(result).length > 0 ? result : defaultSettings;
  }, defaultSettings);
}

export async function getMenuItems(): Promise<MenuItem[]> {
  return safeQuery<MenuItem[]>(
    () =>
      prisma.menuItem.findMany({
        where: { parentId: null },
        orderBy: { order: "asc" },
        include: { children: { orderBy: { order: "asc" } } },
      }),
    defaultMenuItems
  );
}
