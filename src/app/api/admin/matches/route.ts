import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

type CsvMatch = {
  kickoffAt: string;
  home: string;
  away: string;
};

function parseCsv(text: string): CsvMatch[] {
  const rows = text.trim().split(/\r?\n/).filter(Boolean);
  const dataRows = rows[0].toLowerCase().includes("kickoff") ? rows.slice(1) : rows;
  return dataRows.map((line) => {
    const [kickoffAt, home, away] = line.split(",").map((s) => s.trim());
    return { kickoffAt, home, away } as CsvMatch;
  });
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const body = await req.json();
  const { gameWeekId, csv } = body ?? {};
  if (!gameWeekId || !csv) return NextResponse.json({ error: "Missing fields" }, { status: 400 });

  const rows = parseCsv(csv);
  if (rows.length === 0) return NextResponse.json({ error: "No rows parsed" }, { status: 400 });

  const created = [] as string[];
  for (const r of rows) {
    const [homeTeam, awayTeam] = await Promise.all([
      prisma.team.upsert({
        where: { name: r.home },
        create: { name: r.home },
        update: {},
      }),
      prisma.team.upsert({
        where: { name: r.away },
        create: { name: r.away },
        update: {},
      }),
    ]);

    const match = await prisma.match.create({
      data: {
        gameWeekId,
        homeTeamId: homeTeam.id,
        awayTeamId: awayTeam.id,
        kickoffAt: new Date(r.kickoffAt),
      },
      select: { id: true },
    });
    created.push(match.id);
  }

  return NextResponse.json({ createdCount: created.length });
}


