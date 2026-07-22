"use client";

import { useEffect, useState } from "react";
import { MapAll } from "@/components/map-all";
import { getAllEntries } from "@/lib/storage";
import { ForagingEntry } from "@/lib/types";
import { Leaf } from "lucide-react";

export default function MapPage() {
  const [entries, setEntries] = useState<ForagingEntry[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setEntries(getAllEntries());
    setLoaded(true);
  }, []);

  return (
    <div className="flex flex-col h-[calc(100dvh-4rem)]">
      {/* Header */}
      <div className="px-5 pt-8 pb-4 max-w-lg mx-auto w-full">
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold">
          Map View
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          {loaded
            ? `${entries.length} sighting${entries.length === 1 ? "" : "s"} pinned`
            : "Loading…"}
        </p>
      </div>

      {/* Map fills remaining space */}
      <div className="flex-1 mx-5 mb-5 rounded-2xl overflow-hidden border border-border/60 shadow-sm">
        {loaded && entries.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full gap-3 bg-muted">
            <div className="w-14 h-14 rounded-full bg-background flex items-center justify-center">
              <Leaf className="w-7 h-7 text-primary/50" />
            </div>
            <p className="text-sm text-muted-foreground">
              Add a sighting to see it on the map
            </p>
          </div>
        ) : (
          loaded && <MapAll entries={entries} />
        )}
      </div>
    </div>
  );
}
