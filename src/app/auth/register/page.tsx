"use client";
import { useState } from "react";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    const json = await res.json();
    if (!res.ok) setMessage(json.error || "Failed to register");
    else setMessage("Registered. You can sign in now.");
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <form onSubmit={onSubmit} className="w-full max-w-sm space-y-4 bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur">
        <h1 className="text-2xl font-semibold">Register</h1>
        {message && <p className="text-sm">{message}</p>}
        <div className="space-y-1">
          <label className="text-sm">Name</label>
          <input className="w-full px-3 py-2 rounded-md bg-black/30 border border-white/10" value={name} onChange={(e)=>setName(e.target.value)} />
        </div>
        <div className="space-y-1">
          <label className="text-sm">Email</label>
          <input className="w-full px-3 py-2 rounded-md bg-black/30 border border-white/10" value={email} onChange={(e)=>setEmail(e.target.value)} />
        </div>
        <div className="space-y-1">
          <label className="text-sm">Password</label>
          <input type="password" className="w-full px-3 py-2 rounded-md bg-black/30 border border-white/10" value={password} onChange={(e)=>setPassword(e.target.value)} />
        </div>
        <button className="w-full py-2 rounded-md bg-[var(--primary)] hover:opacity-90 transition">Create account</button>
      </form>
    </div>
  );
}


