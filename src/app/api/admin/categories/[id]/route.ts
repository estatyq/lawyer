import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const { type, name, slug } = await req.json();

  if (type === "services") {
    const cat = await prisma.serviceCategory.update({ where: { id }, data: { name, slug } });
    return NextResponse.json(cat);
  } else if (type === "cases") {
    const cat = await prisma.caseCategory.update({ where: { id }, data: { name, slug } });
    return NextResponse.json(cat);
  } else if (type === "articles") {
    const cat = await prisma.articleCategory.update({ where: { id }, data: { name, slug } });
    return NextResponse.json(cat);
  }

  return NextResponse.json({ error: "Invalid type" }, { status: 400 });
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const type = req.nextUrl.searchParams.get("type");

  if (type === "services") {
    await prisma.serviceCategory.delete({ where: { id } });
  } else if (type === "cases") {
    await prisma.caseCategory.delete({ where: { id } });
  } else if (type === "articles") {
    await prisma.articleCategory.delete({ where: { id } });
  } else {
    return NextResponse.json({ error: "Invalid type" }, { status: 400 });
  }

  return NextResponse.json({ success: true });
}
