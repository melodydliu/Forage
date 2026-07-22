"use client";

import { ForagingEntry } from "./types";
import { SEED_ENTRIES } from "./data";

const STORAGE_KEY = "forage_entries";

function getAll(): ForagingEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      // First visit — seed with placeholder data
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_ENTRIES));
      return SEED_ENTRIES;
    }
    return JSON.parse(raw) as ForagingEntry[];
  } catch {
    return [];
  }
}

function save(entries: ForagingEntry[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

export function getAllEntries(): ForagingEntry[] {
  return getAll();
}

export function getEntry(id: string): ForagingEntry | null {
  return getAll().find((e) => e.id === id) ?? null;
}

export function createEntry(entry: ForagingEntry): void {
  const entries = getAll();
  save([entry, ...entries]);
}

export function updateEntry(updated: ForagingEntry): void {
  const entries = getAll().map((e) => (e.id === updated.id ? updated : e));
  save(entries);
}

export function deleteEntry(id: string): void {
  save(getAll().filter((e) => e.id !== id));
}
