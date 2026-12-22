"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Lock, ArrowRight, Loader2 } from "lucide-react";

export function AdminLogin({
  demoHint,
}: {
  demoHint: string | null;
}) {
  const router = useRouter();
  const [passcode, setPasscode] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      const json = (await res.json()) as {
        authenticated?: boolean;
        error?: string;
      };
      if (!res.ok || !json.authenticated) {
        setError(json.error ?? "Invalid passcode.");
        return;
      }
      router.refresh();
    } catch {
      setError("Network error while signing in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto flex min-h-[70vh] max-w-md items-center px-4 py-16">
      <div className="w-full space-y-6 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
        <div className="space-y-2">
          <div className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-secondary text-primary">
            <Lock className="size-4" />
          </div>
          <h1 className="font-serif text-3xl font-semibold tracking-tight text-foreground">
            Final Touch Admin
          </h1>
          <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
            Enter your showroom passcode to manage lighting products,
            categories, brand partners, hero lamps, reviews, and store details.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="admin-passcode"
              className="text-xs font-medium text-foreground"
            >
              Passcode
            </label>
            <input
              id="admin-passcode"
              type="password"
              required
              autoFocus
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="Enter admin passcode"
              className="h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary"
            />
          </div>

          {error && <p className="text-xs text-destructive">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                <span>Verifying...</span>
              </>
            ) : (
              <>
                <span>Enter Store Manager</span>
                <ArrowRight className="size-4" />
              </>
            )}
          </button>
        </form>

        {demoHint && (
          <div className="rounded-xl border border-border bg-secondary/55 p-3.5 text-xs text-muted-foreground">
            <p className="font-medium text-foreground">
              Demo Passcode: <code className="font-mono">{demoHint}</code>
            </p>
            <p className="mt-1">
              For production security on Vercel, set{" "}
              <code className="font-mono text-foreground">ADMIN_PASSWORD</code>{" "}
              in your environment variables.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
