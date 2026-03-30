import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendTelegramMessage } from "@/lib/telegram";

const rateLimitMap = new Map<string, number>();

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") || "unknown";
  const now = Date.now();
  const lastRequest = rateLimitMap.get(ip);

  if (lastRequest && now - lastRequest < 30000) {
    return NextResponse.json(
      { error: "Занадто багато запитів. Спробуйте через 30 секунд." },
      { status: 429 }
    );
  }
  rateLimitMap.set(ip, now);

  try {
    const { name, phone, message, source } = await req.json();

    if (!name || !phone) {
      return NextResponse.json(
        { error: "Ім'я та телефон обов'язкові" },
        { status: 400 }
      );
    }

    const lead = await prisma.leadRequest.create({
      data: { name, phone, message: message || "", source: source || "website" },
    });

    const telegramText = `📩 <b>Нова заявка з сайту</b>\n\n👤 Ім'я: ${name}\n📞 Телефон: ${phone}${message ? `\n💬 Повідомлення: ${message}` : ""}\n📅 ${new Date().toLocaleString("uk-UA")}`;
    await sendTelegramMessage(telegramText);

    return NextResponse.json({ success: true, id: lead.id });
  } catch (error) {
    console.error("Lead creation error:", error);
    return NextResponse.json(
      { error: "Помилка сервера" },
      { status: 500 }
    );
  }
}
