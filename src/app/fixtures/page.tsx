import { prisma } from "@/lib/prisma";
import { format } from "date-fns";

function groupByDay<T extends { kickoffAt: Date }>(matches: T[]) {
  return matches.reduce<Record<string, T[]>>((acc, m) => {
    const key = format(m.kickoffAt, "EEEE dd MMM");
    (acc[key] ||= []).push(m);
    return acc;
  }, {});
}

export default async function FixturesPage() {
  const now = new Date();
  const gw = await prisma.gameWeek.findFirst({
    where: { isActive: true, endAt: { gte: now } },
    orderBy: { weekNumber: "desc" },
  });

  const matches = gw
    ? await prisma.match.findMany({
        where: { gameWeekId: gw.id },
        include: { homeTeam: true, awayTeam: true },
        orderBy: { kickoffAt: "asc" },
      })
    : [];

  const grouped = groupByDay(matches);

  return (
    <div className="max-w-3xl mx-auto p-6 grid gap-6">
      <h1 className="text-2xl font-semibold">Fixtures{gw ? ` - Week ${gw.weekNumber}` : ""}</h1>
      {Object.entries(grouped).map(([day, list]) => (
        <section key={day} className="rounded-xl border border-white/10 bg-black/30">
          <div className="px-4 py-2 border-b border-white/10 font-semibold">{day}</div>
          <ul className="divide-y divide-white/10">
            {list.map((m) => (
              <li key={m.id} className="px-4 py-3 flex items-center justify-between">
                <span>{m.homeTeam.name} vs {m.awayTeam.name}</span>
                <span className="text-sm opacity-80">{format(m.kickoffAt, "EEE HH:mm")}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {matches.length === 0 && <p className="opacity-80">No fixtures yet.</p>}
    </div>
  );
}


