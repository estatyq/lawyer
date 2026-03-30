import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";
import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not configured");
}

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  // ===== ADMIN USER (from .env) =====
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD must be set in .env");
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (!existing) {
    await prisma.user.create({
      data: {
        email,
        password: await hash(password, 12),
        name: "Адміністратор",
        role: "admin",
      },
    });
    console.log(`Admin user created: ${email}`);
  } else {
    console.log(`Admin user already exists: ${email}`);
  }

  // ===== EMPTY SETTINGS (fill via admin panel → Налаштування) =====
  const settingKeys = [
    // Контакти
    "phone", "email", "address", "telegram", "viber",
    "facebook", "instagram", "logo", "siteName", "siteDescription",
    // Hero секція (головна)
    "heroBadge", "heroTitle", "heroAccent", "heroSubtitle", "heroDescription",
    // Про адвоката
    "aboutTitle", "aboutContent", "aboutSpecializations",
  ];

  for (const key of settingKeys) {
    await prisma.siteSettings.upsert({
      where: { key },
      update: {},
      create: { key, value: "" },
    });
  }
  console.log("Empty settings created — fill them in admin panel.");

  // ===== DEFAULT MENU =====
  const menuItems = [
    { label: "Головна", url: "/", order: 0 },
    { label: "Про адвоката", url: "/about", order: 1 },
    { label: "Послуги", url: "/services", order: 2 },
    { label: "Практика", url: "/cases", order: 3 },
    { label: "Блог", url: "/blog", order: 4 },
    { label: "Ціни", url: "/prices", order: 5 },
    { label: "Контакти", url: "/contacts", order: 6 },
  ];

  const existingMenu = await prisma.menuItem.count();
  if (existingMenu === 0) {
    for (const item of menuItems) {
      await prisma.menuItem.create({ data: item });
    }
    console.log("Default menu created — editable in admin panel.");
  }

  console.log("\nSeed complete. Now go to /admin and fill in:");
  console.log("  1. Налаштування → phone, email, telegram, address");
  console.log("  2. Категорії → create categories for services, cases, articles");
  console.log("  3. Послуги → add services with prices");
  console.log("  4. Кейси → add cases");
  console.log("  5. Статті → add articles");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
