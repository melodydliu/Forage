"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { ForagingEntry } from "@/lib/types";
import { formatDate } from "@/lib/utils";

delete (L.Icon.Default.prototype as any)._getIconUrl;

function makeIcon() {
  return L.divIcon({
    className: "",
    html: `<div style="width:28px;height:36px;">
      <svg viewBox="0 0 28 36" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;filter:drop-shadow(0 2px 4px rgba(0,0,0,0.25))">
        <path d="M14 0C6.268 0 0 6.268 0 14c0 9.333 14 22 14 22S28 23.333 28 14C28 6.268 21.732 0 14 0z" fill="oklch(0.42 0.115 145)"/>
        <circle cx="14" cy="14" r="5" fill="white"/>
      </svg>
    </div>`,
    iconSize: [28, 36],
    iconAnchor: [14, 36],
    popupAnchor: [0, -40],
  });
}

interface MapAllInnerProps {
  entries: ForagingEntry[];
}

export function MapAllInner({ entries }: MapAllInnerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const center =
      entries.length > 0
        ? ([entries[0].location.lat, entries[0].location.lng] as [number, number])
        : ([37.7749, -122.4194] as [number, number]);

    const map = L.map(containerRef.current, {
      center,
      zoom: 12,
      zoomControl: true,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
      maxZoom: 19,
    }).addTo(map);

    const markers: L.Marker[] = [];

    entries.forEach((entry) => {
      const marker = L.marker([entry.location.lat, entry.location.lng], {
        icon: makeIcon(),
      }).addTo(map);

      marker.bindPopup(
        `<div style="font-family:inherit;padding:4px 2px;min-width:140px;">
          <p style="font-weight:600;font-size:15px;margin:0 0 4px;">${entry.name}</p>
          ${entry.location.label ? `<p style="font-size:12px;color:#666;margin:0 0 2px;">📍 ${entry.location.label}</p>` : ""}
          <p style="font-size:12px;color:#666;margin:0 0 8px;">🗓 ${formatDate(entry.createdAt)}</p>
          <a href="/entries/${entry.id}" style="display:inline-block;background:oklch(0.42 0.115 145);color:white;padding:5px 12px;border-radius:6px;font-size:12px;text-decoration:none;font-weight:500;">View</a>
        </div>`
      );
      markers.push(marker);
    });

    // Fit bounds if multiple entries
    if (entries.length > 1) {
      const group = L.featureGroup(markers);
      map.fitBounds(group.getBounds().pad(0.2));
    }

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <div ref={containerRef} className="w-full h-full" />;
}
