"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import {
  ArrowLeft,
  MapPin,
  Calendar,
  FileText,
  Pencil,
  Trash2,
  Leaf,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { getEntry, deleteEntry } from "@/lib/storage";
import { ForagingEntry } from "@/lib/types";
import { formatDateTime } from "@/lib/utils";
import { MapAll } from "@/components/map-all";

export default function EntryDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [entry, setEntry] = useState<ForagingEntry | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  useEffect(() => {
    const found = getEntry(id);
    if (!found) {
      router.replace("/entries");
      return;
    }
    setEntry(found);
  }, [id, router]);

  function handleDelete() {
    deleteEntry(id);
    toast.success("Sighting deleted");
    router.replace("/entries");
  }

  if (!entry) return null;

  return (
    <div className="max-w-lg mx-auto pb-10">
      {/* Photo header */}
      <div className="relative w-full h-72 bg-secondary">
        {entry.photo ? (
          <Image
            src={entry.photo}
            alt={entry.name}
            fill
            className="object-cover"
            priority
          />
        ) : (
          <div className="flex items-center justify-center h-full">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
              <Leaf className="w-10 h-10 text-primary/40" />
            </div>
          </div>
        )}

        {/* Back button overlay */}
        <Link
          href="/entries"
          className="absolute top-4 left-4 w-9 h-9 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-foreground shadow-sm hover:bg-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>

        {/* Edit button overlay */}
        <Link
          href={`/entries/${entry.id}/edit`}
          className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 backdrop-blur-sm text-sm font-medium text-foreground shadow-sm hover:bg-white transition-colors"
        >
          <Pencil className="w-3.5 h-3.5" />
          Edit
        </Link>
      </div>

      <div className="px-5 pt-6">
        {/* Name & date */}
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight">
          {entry.name}
        </h1>

        <div className="flex items-center gap-1.5 mt-2 text-sm text-muted-foreground">
          <Calendar className="w-3.5 h-3.5 text-primary/60" />
          <span>{formatDateTime(entry.createdAt)}</span>
        </div>

        {/* Divider */}
        <div className="border-t border-border my-5" />

        {/* Location */}
        <div className="mb-5">
          <div className="flex items-center gap-2 mb-3">
            <MapPin className="w-4 h-4 text-primary/70" />
            <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Location
            </h2>
          </div>
          {entry.location.label && (
            <p className="text-base font-medium mb-3">{entry.location.label}</p>
          )}
          <div className="rounded-2xl overflow-hidden h-44 border border-border/60">
            <MapAll entries={[entry]} />
          </div>
          <p className="text-xs text-muted-foreground mt-2 text-center">
            {entry.location.lat.toFixed(5)}, {entry.location.lng.toFixed(5)}
          </p>
        </div>

        {/* Notes */}
        {entry.notes && (
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-3">
              <FileText className="w-4 h-4 text-primary/70" />
              <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Notes
              </h2>
            </div>
            <p className="text-base leading-relaxed whitespace-pre-wrap">
              {entry.notes}
            </p>
          </div>
        )}

        {/* Delete */}
        <button
          onClick={() => setConfirmOpen(true)}
          className="flex items-center gap-2 text-sm text-destructive/70 hover:text-destructive transition-colors mt-2"
        >
          <Trash2 className="w-4 h-4" />
          Delete this sighting
        </button>
      </div>

      {/* Delete confirmation */}
      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent className="rounded-2xl mx-4">
          <DialogHeader>
            <DialogTitle>Delete sighting?</DialogTitle>
            <DialogDescription>
              &ldquo;{entry.name}&rdquo; will be permanently removed. This
              can&apos;t be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setConfirmOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={deleting}
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
