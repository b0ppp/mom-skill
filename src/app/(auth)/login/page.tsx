"use client";

import React, { useState } from "react"; // ⬅️ React HARUS ada
import { useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (
    e: React.FormEvent<HTMLFormElement> // ⬅️ lebih spesifik
  ) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    router.push("/jobs");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50">
      <div className="w-full max-w-md bg-white rounded-xl border shadow-sm p-8">
        <h1 className="text-2xl font-semibold text-center mb-1">
          Masuk ke MomSkill
        </h1>
        <p className="text-sm text-neutral-500 text-center mb-6">
          Kelola pekerjaan, workshop, dan komunitas
        </p>

        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full rounded-lg border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full rounded-lg border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-black text-white py-2 font-medium hover:bg-neutral-800 transition disabled:opacity-50"
          >
            {loading ? "Masuk..." : "Login"}
          </button>

          {error && <p className="text-sm text-red-600 text-center">{error}</p>}
        </form>

        <p className="text-sm text-center text-neutral-600 mt-6">
          Belum punya akun?{" "}
          <a href="/register" className="font-medium underline">
            Daftar
          </a>
        </p>
      </div>
    </div>
  );
}
