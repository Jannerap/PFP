import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }
  const { message } = await req.json();
  const jr = await prisma.joinRequest.create({
    data: { userId: session.user.id, message },
  });
  return NextResponse.json({ id: jr.id });
}


