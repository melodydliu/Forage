"use client";

import { useRef } from "react";
import Image from "next/image";
import { Camera, X, ImagePlus } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PhotoCaptureProps {
  value: string | null;
  onChange: (photo: string | null) => void;
}

export function PhotoCapture({ value, onChange }: PhotoCaptureProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const canvas = document.createElement("canvas");
    const img = document.createElement("img");
    const url = URL.createObjectURL(file);

    img.onload = () => {
      const MAX = 1200;
      let { width, height } = img;
      if (width > MAX || height > MAX) {
        if (width > height) {
          height = Math.round((height * MAX) / width);
          width = MAX;
        } else {
          width = Math.round((width * MAX) / height);
          height = MAX;
        }
      }
      canvas.width = width;
      canvas.height = height;
      canvas.getContext("2d")!.drawImage(img, 0, 0, width, height);
      onChange(canvas.toDataURL("image/jpeg", 0.82));
      URL.revokeObjectURL(url);
    };
    img.src = url;

    // Reset so same file can be re-selected
    e.target.value = "";
  }

  if (value) {
    return (
      <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-muted">
        <Image src={value} alt="Plant photo" fill className="object-cover" />
        <button
          type="button"
          onClick={() => onChange(null)}
          className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center backdrop-blur-sm hover:bg-black/70 transition-colors"
          aria-label="Remove photo"
        >
          <X className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="absolute bottom-2 right-2 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/50 text-white text-xs backdrop-blur-sm hover:bg-black/70 transition-colors"
        >
          <Camera className="w-3.5 h-3.5" />
          Replace
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={handleFile}
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => inputRef.current?.click()}
      className="w-full aspect-[4/3] rounded-2xl border-2 border-dashed border-border bg-muted/50 flex flex-col items-center justify-center gap-3 text-muted-foreground hover:border-primary/50 hover:bg-secondary/50 transition-colors group"
    >
      <div className="w-14 h-14 rounded-full bg-background flex items-center justify-center group-hover:bg-secondary transition-colors">
        <ImagePlus className="w-6 h-6 text-primary/60 group-hover:text-primary transition-colors" />
      </div>
      <div className="text-center">
        <p className="text-sm font-medium text-foreground/70">Add a photo</p>
        <p className="text-xs mt-0.5">Tap to use your camera or gallery</p>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={handleFile}
      />
    </button>
  );
}
