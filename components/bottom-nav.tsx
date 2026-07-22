"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { List, Map, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 inset-x-0 z-50 bg-card border-t border-border safe-area-pb">
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto px-4">
        <NavItem href="/entries" label="Sightings" active={pathname.startsWith("/entries")}>
          <List className="w-5 h-5" />
        </NavItem>

        {/* Center add button */}
        <Link
          href="/entries/new"
          aria-label="Add new sighting"
          className={cn(
            "flex items-center justify-center w-14 h-14 -mt-5 rounded-full shadow-lg transition-all active:scale-95",
            "bg-primary text-primary-foreground hover:bg-primary/90"
          )}
        >
          <Plus className="w-6 h-6 stroke-[2.5]" />
        </Link>

        <NavItem href="/map" label="Map" active={pathname === "/map"}>
          <Map className="w-5 h-5" />
        </NavItem>
      </div>
    </nav>
  );
}

function NavItem({
  href,
  label,
  active,
  children,
}: {
  href: string;
  label: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex flex-col items-center gap-0.5 px-4 py-2 rounded-xl transition-colors",
        active
          ? "text-primary"
          : "text-muted-foreground hover:text-foreground"
      )}
    >
      {children}
      <span className="text-[10px] font-medium tracking-wide">{label}</span>
    </Link>
  );
}
