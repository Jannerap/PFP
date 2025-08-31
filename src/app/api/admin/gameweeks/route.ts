import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { utcToZonedTime, zonedTimeToUtc } from "date-fns-tz";

function computeNextTuesdayTenLondon(fromUtc: Date): Date {
  const tz = "Europe/London";
  const fromLondon = utcToZonedTime(fromUtc, tz);
  const day = fromLondon.getDay(); // 0=Sun..2=Tue
  const daysUntilTue = (2 - day + 7) % 7 || 0; // if same day and before 10:00, we still set today at 10
  const candidate = new Date(fromLondon);
  candidate.setDate(fromLondon.getDate() + daysUntilTue);
  candidate.setHours(10, 0, 0, 0);
  // if it's already past 10:00 that day, move to next week's Tuesday
  if (candidate <= fromLondon) {
    candidate.setDate(candidate.getDate() + 7);
  }
  return zonedTimeToUtc(candidate, tz);
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const body = await req.json();
  const { id, weekNumber, startAt, lockAt, endAt, isActive = true } = body ?? {};
  if (!weekNumber || !startAt || !endAt) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }
  const startAtDate = new Date(startAt);
  const lockAtDate: Date = lockAt ? new Date(lockAt) : computeNextTuesdayTenLondon(startAtDate);
  const data = {
    weekNumber: Number(weekNumber),
    startAt: startAtDate,
    lockAt: lockAtDate,
    endAt: new Date(endAt),
    isActive: Boolean(isActive),
    curatorUserId: session.user.id,
  } as const;
  const gw = id
    ? await prisma.gameWeek.update({ where: { id }, data })
    : await prisma.gameWeek.create({ data });
  return NextResponse.json({ gameWeek: gw });
}

export async function GET() {
  const gameWeeks = await prisma.gameWeek.findMany({ orderBy: { weekNumber: "desc" } });
  return NextResponse.json({ gameWeeks });
}


