"use client";

import { useEffect, useState } from "react";
import { EntryCard } from "@/components/entry-card";
import { getAllEntries } from "@/lib/storage";
import { ForagingEntry } from "@/lib/types";
import { Leaf, Plus } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function EntriesPage() {
  const [entries, setEntries] = useState<ForagingEntry[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setEntries(getAllEntries());
    setLoaded(true);
  }, []);

  if (!loaded) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Leaf className="w-8 h-8 text-primary/30 animate-pulse" />
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-5 pt-8 pb-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold text-foreground">
          My Sightings
        </h1>
        <p className="text-muted-foreground mt-1 text-sm">
          {entries.length === 0
            ? "Start building your foraging journal"
            : `${entries.length} plant${entries.length === 1 ? "" : "s"} discovered`}
        </p>
      </div>

      {/* Empty state */}
      {entries.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
          <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center">
            <Leaf className="w-9 h-9 text-primary/60" />
          </div>
          <div>
            <p className="font-[family-name:var(--font-display)] text-lg font-medium">
              Nothing here yet
            </p>
            <p className="text-sm text-muted-foreground mt-1 max-w-[220px]">
              Go outside and find something beautiful to record.
            </p>
          </div>
          <Link
            href="/entries/new"
            className={cn(buttonVariants(), "mt-2 gap-2 rounded-full px-6")}
          >
            <Plus className="w-4 h-4" />
            Add your first sighting
          </Link>
        </div>
      ) : (
        <div className="grid gap-4">
          {entries.map((entry) => (
            <EntryCard key={entry.id} entry={entry} />
          ))}
        </div>
      )}
    </div>
  );
}
