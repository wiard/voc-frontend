import { useSyncExternalStore } from "react";
import { permanentCardRegistry } from "./permanent-cards";

const storageKey = "voc:plato:saved-cards:v1";
const changeEvent = "voc-plato-bookmarks-change";

export function platoCardId(number: string) {
  return `PLATO-${number}`;
}

const publishedIds = new Set(
  Object.values(permanentCardRegistry)
    .filter((entry) => entry.publicatiestatus === "gepubliceerd")
    .map((entry) => platoCardId(entry.nummer)),
);

function readStorage() {
  try {
    return localStorage.getItem(storageKey) ?? "[]";
  } catch {
    return null;
  }
}

function readIds(raw: string | null): string[] {
  try {
    const entries: unknown = JSON.parse(raw ?? "[]");
    if (Array.isArray(entries)) {
      return [...new Set(entries.filter((id): id is string => typeof id === "string" && publishedIds.has(id)))];
    }
  } catch {
    // An invalid local value is treated as an empty collection.
  }
  return [];
}

function subscribe(onChange: () => void) {
  window.addEventListener(changeEvent, onChange);
  window.addEventListener("storage", onChange);
  window.addEventListener("pageshow", onChange);
  return () => {
    window.removeEventListener(changeEvent, onChange);
    window.removeEventListener("storage", onChange);
    window.removeEventListener("pageshow", onChange);
  };
}

export function usePlatoBookmarks() {
  const raw = useSyncExternalStore(subscribe, readStorage);
  return { ids: readIds(raw), available: raw !== null };
}

export async function setPlatoBookmark(id: string, saved: boolean) {
  if (!publishedIds.has(id)) throw new Error("Onbekende permanente PLATO Kaart.");

  function update() {
    const raw = readStorage();
    if (raw === null) throw new Error("Browseropslag is niet beschikbaar.");
    const ids = new Set(readIds(raw));
    if (saved) ids.add(id);
    else ids.delete(id);
    localStorage.setItem(storageKey, JSON.stringify([...ids]));
    window.dispatchEvent(new Event(changeEvent));
  }

  if (navigator.locks) await navigator.locks.request(storageKey, update);
  else update();
}
