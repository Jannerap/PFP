"use client";
import { useEffect, useMemo, useState } from "react";
import { utcToZonedTime, zonedTimeToUtc } from "date-fns-tz";

type GameWeek = {
  id: string;
  weekNumber: number;
  startAt: string;
  lockAt: string;
  endAt: string;
  isActive: boolean;
};

export default function AdminPage() {
  const [gameWeeks, setGameWeeks] = useState<GameWeek[]>([]);
  const [weekNumber, setWeekNumber] = useState(1);
  const [startAt, setStartAt] = useState("");
  const [lockAt, setLockAt] = useState("");
  const [endAt, setEndAt] = useState("");
  const [csv, setCsv] = useState("kickoffAt,home,away\n");
  const [selectedWeekId, setSelectedWeekId] = useState<string | null>(null);
  const selectedWeek = useMemo(() => gameWeeks.find(g=>g.id===selectedWeekId)||null,[gameWeeks,selectedWeekId]);

  useEffect(() => {
    fetch("/api/admin/gameweeks").then(r=>r.json()).then(d=>setGameWeeks(d.gameWeeks));
  }, []);

  // Auto-calc Tuesday 10:00 Europe/London when startAt changes
  useEffect(() => {
    if (!startAt) return;
    try {
      const tz = "Europe/London";
      const startDateUtc = new Date(startAt);
      const startLondon = utcToZonedTime(startDateUtc, tz);
      const day = startLondon.getDay();
      const daysUntilTue = (2 - day + 7) % 7 || 0;
      const candidate = new Date(startLondon);
      candidate.setDate(startLondon.getDate() + daysUntilTue);
      candidate.setHours(10, 0, 0, 0);
      if (candidate <= startLondon) candidate.setDate(candidate.getDate() + 7);
      const candidateUtc = zonedTimeToUtc(candidate, tz);
      setLockAt(candidateUtc.toISOString());
    } catch {}
  }, [startAt]);

  async function createGameWeek() {
    const res = await fetch("/api/admin/gameweeks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ weekNumber, startAt, lockAt, endAt })
    });
    if (res.ok) {
      const d = await res.json();
      setGameWeeks((prev)=>[d.gameWeek, ...prev]);
      setSelectedWeekId(d.gameWeek.id);
    }
  }

  async function importMatches() {
    if (!selectedWeekId) return;
    await fetch("/api/admin/matches", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ gameWeekId: selectedWeekId, csv })
    });
    alert("Imported matches for selected week.");
  }

  return (
    <div className="max-w-5xl mx-auto p-6 grid gap-6">
      <h1 className="text-2xl font-semibold">Admin</h1>
      <section className="rounded-xl border border-white/10 bg-black/30 p-4 grid gap-3">
        <h2 className="font-semibold">Create Game Week</h2>
        <div className="grid sm:grid-cols-4 gap-2">
          <input className="px-3 py-2 rounded bg-black/30 border border-white/10" placeholder="Week number" type="number" value={weekNumber} onChange={(e)=>setWeekNumber(parseInt(e.target.value||"1"))} />
          <input className="px-3 py-2 rounded bg-black/30 border border-white/10" placeholder="Start datetime (ISO)" value={startAt} onChange={(e)=>setStartAt(e.target.value)} />
          <input className="px-3 py-2 rounded bg-black/30 border border-white/10" placeholder="Lock datetime (auto Tuesday 10:00 UK)" value={lockAt} onChange={(e)=>setLockAt(e.target.value)} />
          <input className="px-3 py-2 rounded bg-black/30 border border-white/10" placeholder="End datetime" value={endAt} onChange={(e)=>setEndAt(e.target.value)} />
        </div>
        <button onClick={createGameWeek} className="px-4 py-2 rounded bg-[var(--primary)]/80 hover:opacity-90">Save Game Week</button>
      </section>

      <section className="rounded-xl border border-white/10 bg-black/30 p-4 grid gap-3">
        <h2 className="font-semibold">Bulk Import Matches (CSV)</h2>
        <div className="grid sm:grid-cols-2 gap-2 items-start">
          <div className="grid gap-2">
            <label className="text-sm opacity-80">Select Week</label>
            <select className="px-3 py-2 rounded bg-black/30 border border-white/10" value={selectedWeekId ?? ""} onChange={(e)=>setSelectedWeekId(e.target.value)}>
              <option value="">Choose…</option>
              {gameWeeks.map((g)=> (
                <option key={g.id} value={g.id}>Week {g.weekNumber}</option>
              ))}
            </select>
          </div>
          {selectedWeek && (
            <div className="text-sm opacity-80">
              <div>Start: {new Date(selectedWeek.startAt).toLocaleString()}</div>
              <div>Lock: {new Date(selectedWeek.lockAt).toLocaleString()}</div>
              <div>End: {new Date(selectedWeek.endAt).toLocaleString()}</div>
            </div>
          )}
        </div>
        <textarea className="w-full min-h-40 px-3 py-2 rounded bg-black/30 border border-white/10 font-mono text-sm" value={csv} onChange={(e)=>setCsv(e.target.value)} placeholder="kickoffAt,home,away" />
        <button onClick={importMatches} disabled={!selectedWeekId} className="px-4 py-2 rounded bg-[var(--secondary)]/80 hover:opacity-90 disabled:opacity-50">Import CSV</button>
      </section>
    </div>
  );
}


