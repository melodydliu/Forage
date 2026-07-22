"use client";

import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";

const MapPickerInner = dynamic(
  () => import("./map-picker-inner").then((m) => ({ default: m.MapPickerInner })),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-56 rounded-2xl bg-muted flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
      </div>
    ),
  }
);

interface MapPickerProps {
  lat: number | null;
  lng: number | null;
  onChange: (lat: number, lng: number) => void;
}

export function MapPicker({ lat, lng, onChange }: MapPickerProps) {
  return <MapPickerInner lat={lat} lng={lng} onChange={onChange} />;
}
