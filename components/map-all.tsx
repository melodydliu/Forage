"use client";

import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";
import { ForagingEntry } from "@/lib/types";

const MapAllInner = dynamic(
  () => import("./map-all-inner").then((m) => ({ default: m.MapAllInner })),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center bg-muted">
        <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
      </div>
    ),
  }
);

interface MapAllProps {
  entries: ForagingEntry[];
}

export function MapAll({ entries }: MapAllProps) {
  return <MapAllInner entries={entries} />;
}
