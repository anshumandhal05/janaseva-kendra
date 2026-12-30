"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Lock } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { loginSchema } from "@/lib/validations";
import { useToast } from "@/components/ui/ToastProvider";

export default function AdminLoginPage() {
  const router = useRouter();
  const { showToast } = useToast();
  const configured = isSupabaseConfigured();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      setErrorMsg(parsed.error.issues[0]?.message || "Invalid credentials");
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({
        email: parsed.data.email,
        password: parsed.data.password,
      });

      if (error) {
        setErrorMsg(error.message);
        setLoading(false);
        return;
      }

      if (typeof window !== "undefined") {
        window.sessionStorage.setItem("jk_fresh_login", "1");
      }
      showToast("Signed in successfully", "success");
      router.push("/admin?freshLogin=1");
      router.refresh();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Login failed");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7FBF9] flex flex-col justify-center items-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-3">
          <div className="relative h-16 w-48 mx-auto rounded-xl bg-white border border-[#DCE8E3] p-1.5 shadow-xs overflow-hidden">
            <Image
              src="/brand/logo-full.jpg"
              alt="Anshuman Communication Janaseva Kendra logo"
              fill
              sizes="192px"
              priority
              className="object-contain p-1"
            />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#073B4C]">
              Admin Portal
            </h1>
            <p className="text-sm text-[#5B6B72] mt-0.5">
              Sign in with your authorized admin account
            </p>
          </div>
        </div>

        {!configured ? (
          <div className="rounded-2xl border border-[#F58220]/40 bg-[#FFF1E6] p-5 sm:p-6 text-sm text-[#102A33] space-y-2">
            <p className="font-bold text-[#9A3412]">Supabase Not Configured</p>
            <p>
              Add <code className="bg-white px-1 rounded">NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
              <code className="bg-white px-1 rounded">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to{" "}
              <code className="bg-white px-1 rounded">.env.local</code> to enable admin
              authentication.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-[#DCE8E3] bg-white p-5 sm:p-8 shadow-xs space-y-4"
          >
            {errorMsg && (
              <div
                role="alert"
                className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-800"
              >
                {errorMsg}
              </div>
            )}

            <div>
              <label
                htmlFor="admin-email"
                className="block text-sm font-medium text-[#102A33] mb-1.5"
              >
                Email Address
              </label>
              <input
                id="admin-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                className="w-full rounded-xl border border-[#DCE8E3] px-3.5 min-h-[44px] text-base sm:text-sm text-[#102A33] focus:border-[#008C7A] focus:outline-none focus:ring-2 focus:ring-[#008C7A]/20"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-sm font-medium text-[#102A33] mb-1.5"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-[#DCE8E3] px-3.5 min-h-[44px] text-base sm:text-sm text-[#102A33] focus:border-[#008C7A] focus:outline-none focus:ring-2 focus:ring-[#008C7A]/20"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#073B4C] px-5 min-h-[44px] text-sm font-semibold text-white hover:bg-[#0B4F6C] disabled:opacity-60 transition-colors focus:outline-none focus:ring-2 focus:ring-[#008C7A] focus:ring-offset-2"
            >
              <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{loading ? "Signing in..." : "Sign In"}</span>
            </button>
          </form>
        )}

        <div className="text-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 text-sm font-medium text-[#5B6B72] hover:text-[#073B4C]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Return to Public Website</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
