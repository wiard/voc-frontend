import { allAvatars, avatarImage, type Avatar } from "./plato-avatars";
import { readAvatarSelection, saveAvatarSelection, type AvatarSelection } from "./plato-avatar-storage";
import portraits from "./plato-studio-portraits.json";

// Voorlopige bovengrens uit het productieoverzicht b3cd6b1.
const vanGoghLimit = 809;

export const studioStyles = [
  { id: "original", title: "Original Punks", description: "De eerste generatie, met de acht vertrouwde archetypen.", resolution: 64, cover: 49 },
  { id: "modern-anime", title: "Modern Anime", description: "Expressieve ogen, heldere kleuren en donkere contouren.", resolution: 64, cover: 4108 },
  { id: "silent-cinema", title: "Silent Cinema", description: "Licht, schaduw en sprekende blikken uit het tijdperk van de stomme film.", resolution: 64 },
  { id: "hollywood-1930s-pixel", title: "Hollywood 1930s Pixel", description: "Studiolicht, elegante kleding en jaren dertig-kapsels in pixelkunst.", resolution: 64 },
  { id: "swinging-sixties", title: "Swinging Sixties", description: "Film en muziek uit de jaren zestig, met markante kapsels en sterke kleurcontrasten.", resolution: 64, cover: 4177 },
  { id: "hollywood-classics", title: "Hollywood Classics", description: "Fotografische portretten in grijstinten, met de belichting van klassiek Hollywood.", resolution: 256 },
  { id: "3d-animation", title: "3D Animation", description: "Driedimensionale personages met een uitgesproken blik, kleur en belichting.", resolution: 256 },
  { id: "emerald-fantasy", title: "Emerald Fantasy — Wizard of Oz", description: "Betreed een wereld van smaragdgroene steden, fantastische kostuums en magische kleuren.", resolution: 256, target: 500 },
  { id: "cubist-dora-maar", title: "Cubist Art — Picasso / Dora Maar", description: "Ontdek gezichten vanuit meerdere perspectieven, met geometrische vormen en expressieve kleuren.", resolution: 256, target: 1000 },
  { id: "van-gogh", title: "Impressionist Masters — Van Gogh", description: "Portretten vol kleur, beweging en expressieve penseelstreken.", resolution: 256, target: vanGoghLimit },
  { id: "fabelwereld-punks", title: "Fabelwereld Punks", description: "Originele sprookjesfiguren met expressieve gezichten, warme kleuren en een klassieke animatiestijl.", resolution: 256 },
] as const;

export const sixtiesEditions = [
  { id: "sixties-film", title: "Swinging Sixties – Film" },
  { id: "sixties-music", title: "Swinging Sixties – Music" },
] as const;

const studioFacets = [
  { id: "ageAppearance", label: "Leeftijdsuitstraling" },
  { id: "clothingStyle", label: "Kledingstijl" },
  { id: "colour", label: "Kleur" },
  { id: "expression", label: "Gezichtsuitdrukking" },
] as const;

export type StudioStyle = typeof studioStyles[number]["id"];
type StudioEdition = typeof sixtiesEditions[number]["id"];
export type StudioFilter = "all" | "archetypes" | StudioStyle | StudioEdition;
export type StudioFacet = typeof studioFacets[number]["id"];
export type StudioFacetValues = Partial<Record<StudioFacet, string>>;
type StudioResolution = typeof studioStyles[number]["resolution"];
type StudioArtwork = Avatar & { resolution: StudioResolution; rendering: "pixelated" | "smooth"; asset?: string };
type StudioEntry = {
  status: string;
  style: string;
  number?: number | null;
  resolution?: number;
  edition?: string;
  facets?: StudioFacetValues;
};
type StudioPortrait = StudioArtwork & { number: number; style: StudioStyle; edition?: StudioEdition; facets?: StudioFacetValues };

export const studioExamples = new Map<StudioFilter, StudioArtwork>([
  ["hollywood-classics", { id: "HC-0001", name: "Hollywood Classics · HC-0001", resolution: 256, rendering: "smooth", asset: "assets/plato-studio/HC-0001.png" }],
  ["3d-animation", { id: "3DA-0001", name: "3D Animation · 3DA-0001", resolution: 256, rendering: "smooth", asset: "assets/plato-studio/3DA-0001.png" }],
]);
const examplesById = new Map([...studioExamples.values()].map(artwork => [artwork.id, artwork]));

const studioSelectionKey = "voc.plato-studio.gallery-avatar.v1";

export function createStudioCatalog(entries: readonly StudioEntry[]) {
  const legacy: StudioPortrait[] = allAvatars.map((avatar, index) => ({
    ...avatar,
    number: index + 1,
    style: "original",
    resolution: 64,
    rendering: "pixelated",
  }));
  const byFilter = new Map<StudioFilter, StudioPortrait[]>();
  for (const { id } of [...studioStyles, ...sixtiesEditions]) byFilter.set(id, []);
  const byNumber = new Map(legacy.map(portrait => [portrait.number, portrait]));
  const additions: StudioPortrait[] = [];

  for (const { status, number, style, resolution, edition, facets } of entries) {
    if (status !== "published") continue;
    const collection = studioStyles.find(entry => entry.id === style);
    if (!collection || typeof number !== "number" || !Number.isInteger(number) || number <= legacy.length || number > 10000 || byNumber.has(number)) {
      throw new Error(`Ongeldig of dubbel PLATO PUNK-nummer of stijl: ${number}, ${style}`);
    }
    const size = resolution ?? collection.resolution;
    if (size !== 64 && size !== 256) throw new Error(`Ongeldige resolutie voor PLATO PUNK ${number}`);
    const subcollection = sixtiesEditions.find(entry => entry.id === edition);
    if (edition !== undefined && (style !== "swinging-sixties" || !subcollection)) {
      throw new Error(`Ongeldige subcollectie voor PLATO PUNK ${number}: ${edition}`);
    }
    if (facets && Object.entries(facets).some(([id, value]) =>
      !studioFacets.some(facet => facet.id === id) || typeof value !== "string" || !value.trim() || value !== value.trim()
    )) {
      throw new Error(`Ongeldige filtermetadata voor PLATO PUNK ${number}`);
    }

    const fileNumber = String(number).padStart(5, "0");
    const portrait: StudioPortrait = {
      id: `studio-${fileNumber}`,
      number,
      style: collection.id,
      name: `Punk #${String(number).padStart(4, "0")}`,
      asset: `assets/plato-studio/punk-${fileNumber}.png`,
      resolution: size,
      rendering: collection.resolution === 64 ? "pixelated" : "smooth",
      edition: subcollection?.id,
      facets,
    };
    additions.push(portrait);
    byNumber.set(number, portrait);
  }

  const all = [...legacy, ...additions.sort((a, b) => a.number - b.number)];
  const archetypes = legacy.filter(portrait => portrait.archetypeName);
  byFilter.set("all", all);
  byFilter.set("archetypes", archetypes);
  for (const portrait of all) {
    byFilter.get(portrait.style)!.push(portrait);
    if (portrait.edition) byFilter.get(portrait.edition)!.push(portrait);
  }
  if (byFilter.get("van-gogh")!.length > vanGoghLimit) {
    throw new Error(`Van Gogh kan maximaal ${vanGoghLimit} Punks bevatten binnen de collectie van 10.000`);
  }

  return {
    all,
    byNumber,
    byFilter,
    byId: new Map(all.map(portrait => [portrait.id, portrait])),
    archetypes,
  };
}

export const studioCatalog = createStudioCatalog(portraits);

export function studioImage(id: string) {
  const artwork = studioCatalog.byId.get(id) ?? examplesById.get(id);
  return {
    src: artwork?.asset ? `${import.meta.env.BASE_URL}${artwork.asset}` : avatarImage(id),
    resolution: artwork?.resolution ?? 64,
    rendering: artwork?.rendering ?? "pixelated",
  };
}

export function numberFromQuery(query: string) {
  const number = query.trim().replace(/^punk\s*/iu, "").replace(/^#\s*/u, "");
  return /^\d{1,5}$/u.test(number) ? Number(number) : 0;
}

export function studioFacetOptions(collection: readonly StudioPortrait[]) {
  return studioFacets.flatMap(facet => {
    const values = new Set<string>();
    for (const portrait of collection) {
      const value = portrait.facets?.[facet.id];
      if (value) values.add(value);
    }
    return values.size ? [{ ...facet, values: [...values].sort((a, b) => a.localeCompare(b, "nl")) }] : [];
  });
}

export function filterStudioPortraits(
  catalog: ReturnType<typeof createStudioCatalog>, filter: StudioFilter, query: string, facets: StudioFacetValues,
) {
  const collection = catalog.byFilter.get(filter)!;
  const constraints = studioFacets.filter(({ id }) => facets[id]);
  function matches(portrait: StudioPortrait) {
    return constraints.every(({ id }) => portrait.facets?.[id] === facets[id]);
  }
  if (query.trim()) {
    const portrait = catalog.byNumber.get(numberFromQuery(query));
    const inCollection = portrait && (filter === "all" || portrait.style === filter || portrait.edition === filter ||
      (filter === "archetypes" && portrait.archetypeName));
    return portrait && inCollection && matches(portrait) ? [portrait] : [];
  }
  return constraints.length ? collection.filter(matches) : collection;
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
  if (!portrait) throw new Error("Dit portret is nog niet kiesbaar.");
  if (portrait.asset) {
    localStorage.setItem(studioSelectionKey, String(portrait.number));
  } else {
    saveAvatarSelection(selection);
    localStorage.removeItem(studioSelectionKey);
  }
}
