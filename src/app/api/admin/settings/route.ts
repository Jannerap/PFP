import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const settings = await prisma.siteSettings.findUnique({ where: { id: "site" } });
  return NextResponse.json({ settings });
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const body = await req.json();
  const { siteName, primaryColor, secondaryColor, accentColor } = body ?? {};
  const settings = await prisma.siteSettings.upsert({
    where: { id: "site" },
    create: { id: "site", siteName, primaryColor, secondaryColor, accentColor },
    update: { siteName, primaryColor, secondaryColor, accentColor },
  });
  return NextResponse.json({ settings });
}


