import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const type = req.nextUrl.searchParams.get("type");

  if (type === "services") {
    const cats = await prisma.serviceCategory.findMany({ orderBy: { name: "asc" } });
    return NextResponse.json(cats);
  } else if (type === "cases") {
    const cats = await prisma.caseCategory.findMany({ orderBy: { name: "asc" } });
    return NextResponse.json(cats);
  } else if (type === "articles") {
    const cats = await prisma.articleCategory.findMany({ orderBy: { name: "asc" } });
    return NextResponse.json(cats);
  }

  return NextResponse.json({ error: "Invalid type" }, { status: 400 });
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { type, name, slug } = await req.json();

  if (type === "services") {
    const cat = await prisma.serviceCategory.create({ data: { name, slug } });
    return NextResponse.json(cat);
  } else if (type === "cases") {
    const cat = await prisma.caseCategory.create({ data: { name, slug } });
    return NextResponse.json(cat);
  } else if (type === "articles") {
    const cat = await prisma.articleCategory.create({ data: { name, slug } });
    return NextResponse.json(cat);
  }

  return NextResponse.json({ error: "Invalid type" }, { status: 400 });
}
