import { Database, AlertTriangle, CheckCircle2 } from "lucide-react";

interface SetupBannerProps {
  mode: "missing-env" | "missing-data" | "db-error";
  errorMessage?: string | null;
}

export function SetupBanner({ mode, errorMessage }: SetupBannerProps) {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="max-w-2xl w-full bg-white border border-slate-200 rounded-2xl shadow-sm p-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-11 w-11 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700">
            {mode === "db-error" ? (
              <AlertTriangle className="h-6 w-6 text-amber-600" />
            ) : (
              <Database className="h-6 w-6" />
            )}
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">
              {mode === "missing-env"
                ? "Supabase Setup Required"
                : mode === "missing-data"
                  ? "Database Seed Required"
                  : "Database Connection Issue"}
            </h1>
            <p className="text-sm text-slate-600">
              Janaseva Kendra reads all services, timings, and settings from Supabase.
            </p>
          </div>
        </div>

        {errorMessage && (
          <div className="mb-5 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-800">
            <strong>Error:</strong> {errorMessage}
          </div>
        )}

        <ol className="space-y-3 text-sm text-slate-700 list-decimal list-inside bg-slate-50 rounded-xl p-5 border border-slate-200">
          <li>
            Copy <code className="px-1.5 py-0.5 bg-white border rounded">.env.example</code> to{" "}
            <code className="px-1.5 py-0.5 bg-white border rounded">.env.local</code> and add{" "}
            <code className="px-1.5 py-0.5 bg-white border rounded">NEXT_PUBLIC_SUPABASE_URL</code>{" "}
            and{" "}
            <code className="px-1.5 py-0.5 bg-white border rounded">
              NEXT_PUBLIC_SUPABASE_ANON_KEY
            </code>
            .
          </li>
          <li>
            Run{" "}
            <code className="px-1.5 py-0.5 bg-white border rounded">
              supabase/migrations/001_initial_schema.sql
            </code>{" "}
            in the Supabase SQL Editor.
          </li>
          <li>
            Run{" "}
            <code className="px-1.5 py-0.5 bg-white border rounded">supabase/seed.sql</code> to
            populate sample services, weekly hours, and site settings.
          </li>
          <li>Restart the development server and refresh this page.</li>
        </ol>

        <div className="mt-5 flex items-center gap-2 text-xs text-slate-500">
          <CheckCircle2 className="h-4 w-4 text-teal-600 shrink-0" />
          <span>See README.md for step-by-step Supabase and Vercel setup instructions.</span>
        </div>
      </div>
    </div>
  );
}
