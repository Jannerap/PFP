"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";
import Link from "next/link";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await signIn("credentials", { email, password, redirect: false });
    if (res?.error) setError(res.error);
    if (res?.ok) window.location.href = "/";
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <form onSubmit={onSubmit} className="w-full max-w-sm space-y-4 bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur">
        <h1 className="text-2xl font-semibold">Sign In</h1>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <div className="space-y-1">
          <label className="text-sm">Email</label>
          <input className="w-full px-3 py-2 rounded-md bg-black/30 border border-white/10" value={email} onChange={(e)=>setEmail(e.target.value)} />
        </div>
        <div className="space-y-1">
          <label className="text-sm">Password</label>
          <input type="password" className="w-full px-3 py-2 rounded-md bg-black/30 border border-white/10" value={password} onChange={(e)=>setPassword(e.target.value)} />
        </div>
        <button className="w-full py-2 rounded-md bg-[var(--primary)] hover:opacity-90 transition">Sign In</button>
        <p className="text-sm text-center">No account? <Link className="underline" href="/auth/register">Register</Link></p>
      </form>
    </div>
  );
}


