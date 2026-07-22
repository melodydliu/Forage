"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PhotoCapture } from "@/components/photo-capture";
import { MapPicker } from "@/components/map-picker";
import { getEntry, updateEntry } from "@/lib/storage";
import { ForagingEntry } from "@/lib/types";

export default function EditEntryPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [entry, setEntry] = useState<ForagingEntry | null>(null);
  const [name, setName] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);
  const [lat, setLat] = useState<number | null>(null);
  const [lng, setLng] = useState<number | null>(null);
  const [locationLabel, setLocationLabel] = useState("");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const found = getEntry(id);
    if (!found) {
      router.replace("/entries");
      return;
    }
    setEntry(found);
    setName(found.name);
    setPhoto(found.photo);
    setLat(found.location.lat);
    setLng(found.location.lng);
    setLocationLabel(found.location.label ?? "");
    setNotes(found.notes);
  }, [id, router]);

  function handleSave() {
    if (!name.trim()) {
      toast.error("Please give this sighting a name.");
      return;
    }
    if (!entry || lat === null || lng === null) return;

    setSaving(true);
    updateEntry({
      ...entry,
      name: name.trim(),
      photo,
      location: { lat, lng, label: locationLabel.trim() || undefined },
      notes: notes.trim(),
      updatedAt: new Date().toISOString(),
    });
    toast.success("Sighting updated!");
    router.push(`/entries/${entry.id}`);
  }

  if (!entry) return null;

  return (
    <div className="max-w-lg mx-auto px-5 pt-6 pb-10">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <Link
          href={`/entries/${id}`}
          className="w-9 h-9 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <h1 className="font-[family-name:var(--font-display)] text-2xl font-semibold">
          Edit Sighting
        </h1>
      </div>

      <div className="flex flex-col gap-7">
        {/* Photo */}
        <section>
          <Label className="text-base font-medium mb-3 block">Photo</Label>
          <PhotoCapture value={photo} onChange={setPhoto} />
        </section>

        {/* Name */}
        <section>
          <Label htmlFor="name" className="text-base font-medium mb-2 block">
            Plant name <span className="text-destructive">*</span>
          </Label>
          <Input
            id="name"
            placeholder="e.g. Wild Blackberries"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="text-base h-12 rounded-xl"
          />
        </section>

        {/* Location */}
        <section>
          <Label className="text-base font-medium mb-1 block">Location</Label>
          <p className="text-sm text-muted-foreground mb-3">
            Tap the map or drag the pin to adjust.
          </p>
          <MapPicker lat={lat} lng={lng} onChange={(la, lo) => { setLat(la); setLng(lo); }} />
          <div className="mt-3">
            <Input
              placeholder="Location name (optional)"
              value={locationLabel}
              onChange={(e) => setLocationLabel(e.target.value)}
              className="rounded-xl"
            />
          </div>
        </section>

        {/* Notes */}
        <section>
          <Label htmlFor="notes" className="text-base font-medium mb-2 block">
            Notes{" "}
            <span className="text-muted-foreground font-normal">(optional)</span>
          </Label>
          <Textarea
            id="notes"
            placeholder="Season, trail details, what you noticed…"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={4}
            className="rounded-xl resize-none text-base leading-relaxed"
          />
        </section>

        {/* Save */}
        <Button
          onClick={handleSave}
          disabled={saving}
          size="lg"
          className="w-full rounded-2xl h-13 text-base font-semibold"
        >
          {saving ? "Saving…" : "Save Changes"}
        </Button>
      </div>
    </div>
  );
}
