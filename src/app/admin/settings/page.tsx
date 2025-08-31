"use client";
import { useEffect, useState } from "react";

export default function AdminSettingsPage() {
  const [siteName, setSiteName] = useState("PFP");
  const [primary, setPrimary] = useState("#00e5ff");
  const [secondary, setSecondary] = useState("#7c4dff");
  const [accent, setAccent] = useState("#00ff9d");

  useEffect(() => {
    fetch("/api/admin/settings").then(r=>r.json()).then(d=>{
      if (d.settings) {
        setSiteName(d.settings.siteName ?? siteName);
        setPrimary(d.settings.primaryColor ?? primary);
        setSecondary(d.settings.secondaryColor ?? secondary);
        setAccent(d.settings.accentColor ?? accent);
      }
    });
  }, []);

  async function save() {
    await fetch("/api/admin/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ siteName, primaryColor: primary, secondaryColor: secondary, accentColor: accent })
    });
    alert("Saved settings");
  }

  return (
    <div className="max-w-3xl mx-auto p-6 grid gap-4">
      <h1 className="text-2xl font-semibold">Site Settings</h1>
      <div className="grid sm:grid-cols-2 gap-3">
        <div className="grid gap-1">
          <label className="text-sm">Site Name</label>
          <input className="px-3 py-2 rounded bg-black/30 border border-white/10" value={siteName} onChange={(e)=>setSiteName(e.target.value)} />
        </div>
        <div className="grid gap-1">
          <label className="text-sm">Primary</label>
          <input type="color" className="h-10 w-full rounded bg-black/30 border border-white/10" value={primary} onChange={(e)=>setPrimary(e.target.value)} />
        </div>
        <div className="grid gap-1">
          <label className="text-sm">Secondary</label>
          <input type="color" className="h-10 w-full rounded bg-black/30 border border-white/10" value={secondary} onChange={(e)=>setSecondary(e.target.value)} />
        </div>
        <div className="grid gap-1">
          <label className="text-sm">Accent</label>
          <input type="color" className="h-10 w-full rounded bg-black/30 border border-white/10" value={accent} onChange={(e)=>setAccent(e.target.value)} />
        </div>
      </div>
      <button onClick={save} className="px-4 py-2 rounded bg-[var(--primary)]/80 hover:opacity-90 w-fit">Save</button>
    </div>
  );
}


