"use client";

import Link from "next/link";
import Image from "next/image";
import { MapPin, Calendar, Leaf } from "lucide-react";
import { ForagingEntry } from "@/lib/types";
import { formatDate } from "@/lib/utils";

interface EntryCardProps {
  entry: ForagingEntry;
}

export function EntryCard({ entry }: EntryCardProps) {
  return (
    <Link href={`/entries/${entry.id}`} className="block group">
      <div className="bg-card rounded-2xl overflow-hidden shadow-sm border border-border/60 transition-all duration-200 group-active:scale-[0.98] group-hover:shadow-md">
        {/* Photo */}
        <div className="relative w-full h-44 bg-secondary">
          {entry.photo ? (
            <Image
              src={entry.photo}
              alt={entry.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          ) : (
            <div className="flex flex-col items-center justify-center h-full gap-2">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Leaf className="w-6 h-6 text-primary/60" />
              </div>
              <span className="text-xs text-muted-foreground">No photo</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold leading-tight mb-2">
            {entry.name}
          </h3>

          <div className="flex flex-col gap-1.5">
            {entry.location.label && (
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="w-3.5 h-3.5 shrink-0 text-primary/70" />
                <span className="truncate">{entry.location.label}</span>
              </div>
            )}
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Calendar className="w-3.5 h-3.5 shrink-0 text-primary/70" />
              <span>{formatDate(entry.createdAt)}</span>
            </div>
          </div>

          {entry.notes && (
            <p className="mt-3 text-sm text-muted-foreground line-clamp-2 leading-relaxed">
              {entry.notes}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
