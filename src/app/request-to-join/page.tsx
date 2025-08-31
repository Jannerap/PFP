"use client";
import { useState } from "react";

export default function RequestToJoinPage() {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
    const res = await fetch("/api/request-to-join", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });
    const json = await res.json();
    if (!res.ok) setStatus(json.error || "Failed to submit request");
    else setStatus("Request submitted. We'll get back to you soon.");
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <form onSubmit={submit} className="w-full max-w-md space-y-4 bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur">
        <h1 className="text-2xl font-semibold">Request to Join</h1>
        {status && <p className="text-sm">{status}</p>}
        <div className="space-y-1">
          <label className="text-sm">Message</label>
          <textarea className="w-full px-3 py-2 rounded-md bg-black/30 border border-white/10 min-h-32" value={message} onChange={(e)=>setMessage(e.target.value)} />
        </div>
        <button className="w-full py-2 rounded-md bg-[var(--primary)] hover:opacity-90 transition">Send request</button>
      </form>
    </div>
  );
}


