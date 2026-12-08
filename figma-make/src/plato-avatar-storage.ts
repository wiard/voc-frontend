import { allAvatars, type Avatar } from "./plato-avatars";
import type { AvatarTraits } from "./plato-layers";
import { avatarOptions, isAvatarTraits, traitFields, type TraitField } from "./plato-renderer";

export const avatarStorageKey = "voc.plato-studio.avatar.v1";
export type PunkEdits = Partial<Pick<AvatarTraits, TraitField>>;
export type AvatarSelection = { avatar: Avatar; traits?: AvatarTraits; edits?: PunkEdits };

export function isPunkEdits(data: unknown): data is PunkEdits {
  if (!data || typeof data !== "object" || Array.isArray(data)) return false;
  const edits = data as Record<string, unknown>;
  return !(edits.bril === "vizier" && edits.hoofddeksel === "werkbril") &&
    Object.entries(edits).every(([field, value]) => traitFields.some((name) =>
      name === field && avatarOptions[name].some((option) => option === value),
    ));
}

export function readAvatarSelection(): AvatarSelection | null {
  try {
    const raw = localStorage.getItem(avatarStorageKey);
    if (!raw) return null;
    const { id, traits, edits } = JSON.parse(raw);
    const avatar = allAvatars.find((item) => item.id === id);
    if (!avatar || (traits !== undefined && !isAvatarTraits(traits))) return null;
    return { avatar, traits, edits: traits === undefined && isPunkEdits(edits) ? edits : undefined };
  } catch {
    return null;
  }
}

export function saveAvatarSelection({ avatar, traits, edits }: AvatarSelection) {
  localStorage.setItem(avatarStorageKey, JSON.stringify({ id: avatar.id, traits, edits }));
}
