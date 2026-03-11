"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { LogOut, Layers } from "lucide-react";

export function SiteHeader() {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  }

  return (
    <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        <Link
          href="/projects"
          className="flex items-center gap-2 text-sm font-semibold tracking-tight hover:text-primary transition-colors"
        >
          <Layers className="w-4 h-4" />
          Concept Review
        </Link>

        <button
          onClick={handleLogout}
          className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          Sign out
        </button>
      </div>
    </header>
  );
}
