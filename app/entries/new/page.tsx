"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { v4 as uuidv4 } from "uuid";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PhotoCapture } from "@/components/photo-capture";
import { MapPicker } from "@/components/map-picker";
import { createEntry } from "@/lib/storage";

export default function NewEntryPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);
  const [lat, setLat] = useState<number | null>(null);
  const [lng, setLng] = useState<number | null>(null);
  const [locationLabel, setLocationLabel] = useState("");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);

  function handleLocationChange(newLat: number, newLng: number) {
    setLat(newLat);
    setLng(newLng);
  }

  function handleSave() {
    if (!name.trim()) {
      toast.error("Please give this sighting a name.");
      return;
    }
    if (lat === null || lng === null) {
      toast.error("Please set a location on the map.");
      return;
    }

    setSaving(true);
    const now = new Date().toISOString();
    createEntry({
      id: uuidv4(),
      name: name.trim(),
      photo,
      location: { lat, lng, label: locationLabel.trim() || undefined },
      notes: notes.trim(),
      createdAt: now,
      updatedAt: now,
    });
    toast.success("Sighting saved!");
    router.push("/entries");
  }

  return (
    <div className="max-w-lg mx-auto px-5 pt-6 pb-10">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <Link
          href="/entries"
          className="w-9 h-9 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <h1 className="font-[family-name:var(--font-display)] text-2xl font-semibold">
          New Sighting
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
            Tap the map or use GPS to pin where you found it.
          </p>
          <MapPicker lat={lat} lng={lng} onChange={handleLocationChange} />
          <div className="mt-3">
            <Input
              placeholder="Location name (optional, e.g. Golden Gate Park)"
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
          {saving ? "Saving…" : "Save Sighting"}
        </Button>
      </div>
    </div>
  );
}
