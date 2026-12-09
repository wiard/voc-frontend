import { allAvatars, avatarImage, type Avatar } from "./plato-avatars";
import { readAvatarSelection, saveAvatarSelection, type AvatarSelection } from "./plato-avatar-storage";
import portraits from "./plato-studio-portraits.json";

export const studioStyles = [
  { id: "original", title: "Original Punks", description: "De eerste generatie, met de acht vertrouwde archetypen.", cover: 49 },
  { id: "anime", title: "Anime Punks", description: "Expressieve ogen, heldere kleuren en donkere contouren.", cover: 4108 },
  { id: "silent-cinema", title: "Silent Cinema", description: "Licht, schaduw en sprekende blikken uit het tijdperk van de stomme film." },
  { id: "hollywood-1930s", title: "Hollywood 1930s", description: "Studiolicht, elegante kleding en kapsels uit het Hollywood van de jaren dertig." },
  { id: "sixties-film", title: "Swinging Sixties – Film", description: "Filmmode uit de jaren zestig, met markante kapsels en sterke kleurcontrasten.", cover: 4177 },
  { id: "sixties-music", title: "Swinging Sixties – Music", description: "Van soul tot folk en Britse mod, met opvallende patronen en accessoires.", cover: 4302 },
] as const;

export type StudioStyle = typeof studioStyles[number]["id"];
export type StudioFilter = "all" | "archetypes" | StudioStyle;
export type StudioPortrait = Avatar & { number: number; style: StudioStyle; asset?: string };

const studioSelectionKey = "voc.plato-studio.gallery-avatar.v1";

export function createStudioCatalog(entries: readonly { number: number; style: string }[]) {
  const legacy: StudioPortrait[] = allAvatars.map((avatar, index) => ({
    ...avatar,
    number: index + 1,
    style: "original",
  }));
  const byStyle = new Map(studioStyles.map(({ id }) => [id, [] as StudioPortrait[]]));
  const byNumber = new Map(legacy.map(portrait => [portrait.number, portrait]));
  const additions: StudioPortrait[] = [];

  for (const { number, style } of entries) {
    const collection = studioStyles.find(entry => entry.id === style);
    if (!collection || !Number.isInteger(number) || number <= legacy.length || number > 10000 || byNumber.has(number)) {
      throw new Error(`Ongeldig of dubbel PLATO PUNK-nummer of stijl: ${number}, ${style}`);
    }

    const fileNumber = String(number).padStart(5, "0");
    const portrait = {
      id: `studio-${fileNumber}`,
      number,
      style: collection.id,
      name: `Punk #${String(number).padStart(4, "0")}`,
      asset: `assets/plato-studio/punk-${fileNumber}.png`,
    };
    additions.push(portrait);
    byNumber.set(number, portrait);
  }

  const all = [...legacy, ...additions.sort((a, b) => a.number - b.number)];
  for (const portrait of all) byStyle.get(portrait.style)!.push(portrait);

  return {
    all,
    byNumber,
    byStyle,
    byId: new Map(all.map(portrait => [portrait.id, portrait])),
    archetypes: legacy.filter(portrait => portrait.archetypeName),
  };
}

export const studioCatalog = createStudioCatalog(portraits);

export function studioPortraitImage(id: string) {
  const asset = studioCatalog.byId.get(id)?.asset;
  return asset ? `${import.meta.env.BASE_URL}${asset}` : avatarImage(id);
}

export function numberFromQuery(query: string) {
  const number = query.trim().replace(/^punk\s*/iu, "").replace(/^#\s*/u, "");
  return /^\d{1,5}$/u.test(number) ? Number(number) : 0;
}

export function readStudioSelection(): AvatarSelection | null {
  const original = readAvatarSelection();
  if (original && window.location.hash === "#mijn-plato") return original;

  try {
    const portrait = studioCatalog.byNumber.get(Number(localStorage.getItem(studioSelectionKey)));
    if (portrait?.asset) return { avatar: portrait };
  } catch {
    // The existing reader also handles unavailable browser storage.
  }
  return original;
}

export function saveStudioSelection(selection: AvatarSelection) {
  const portrait = studioCatalog.byId.get(selection.avatar.id);
  if (portrait?.asset) {
    localStorage.setItem(studioSelectionKey, String(portrait.number));
  } else {
    saveAvatarSelection(selection);
    localStorage.removeItem(studioSelectionKey);
  }
}
