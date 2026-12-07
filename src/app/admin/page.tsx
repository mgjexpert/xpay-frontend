"use client";

import * as React from "react";
import { useAuth } from "@/stores/auth";
import { AdminConsole } from "@/components/admin/admin-console";
import { XPayLogo } from "@/components/brand/XPayLogo";

export default function AdminPage() {
  const hydrate = useAuth((s) => s.hydrate);
  const hydrated = useAuth((s) => s.hydrated);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    hydrate();
    setMounted(true);
  }, [hydrate]);

  if (!mounted || !hydrated) {
    return (
      <div className="grid min-h-screen place-items-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <XPayLogo variant="full" size="md" />
          <p className="text-xs text-muted-foreground">Carregando Admin Console…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6 lg:px-8">
        <AdminConsole standalone />
      </div>
    </div>
  );
}
