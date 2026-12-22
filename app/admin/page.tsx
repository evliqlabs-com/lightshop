import * as React from "react";
import type { Metadata } from "next";
import {
  getDemoPasscodeHint,
  isAdminAuthenticated,
} from "@/lib/admin-auth";
import {
  getStorageBackendStatus,
  readUncachedSiteStore,
} from "@/lib/site-store";
import { AdminLogin } from "@/components/admin/admin-login";
import { AdminDashboard } from "@/components/admin/admin-dashboard";

export const metadata: Metadata = {
  title: "Admin Console",
  robots: {
    index: false,
    follow: false,
  },
};

async function AdminGate() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return <AdminLogin demoHint={getDemoPasscodeHint()} />;
  }

  const [initialData, initialStorage] = await Promise.all([
    readUncachedSiteStore(),
    getStorageBackendStatus(),
  ]);

  return (
    <AdminDashboard
      initialData={initialData}
      initialStorage={initialStorage}
    />
  );
}

export default function AdminPage() {
  return (
    <React.Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16">
          <div className="h-48 animate-pulse rounded-2xl border border-border bg-card/60" />
        </div>
      }
    >
      <AdminGate />
    </React.Suspense>
  );
}
