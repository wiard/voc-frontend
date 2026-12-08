import { archetypes, collection, type Avatar } from "./plato-avatars";
import type { AvatarTraits } from "./plato-layers";
import { isAvatarTraits } from "./plato-renderer";

export const avatarStorageKey = "voc.plato-studio.avatar.v1";
export type AvatarSelection = { avatar: Avatar; traits?: AvatarTraits };

export function readAvatarSelection(): AvatarSelection | null {
  try {
    const raw = localStorage.getItem(avatarStorageKey);
    if (!raw) return null;
    const { id, traits } = JSON.parse(raw);
    const avatar = [...collection, ...archetypes].find((item) => item.id === id);
    if (!avatar || (traits !== undefined && !isAvatarTraits(traits))) return null;
    return { avatar, traits };
  } catch {
    return null;
  }
}

export function saveAvatarSelection({ avatar, traits }: AvatarSelection) {
  localStorage.setItem(avatarStorageKey, JSON.stringify({ id: avatar.id, traits }));
}
