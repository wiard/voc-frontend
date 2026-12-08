import { lastPunk } from "./plato-inventory.json";

export type Avatar = {
  id: string;
  name: string;
  archetypeName?: string;
  originalName?: string;
  color?: "turquoise" | "purple" | "coral" | "blue";
};

// These identifiers keep previously chosen archetypes linked to their profiles.
export const archetypes: readonly Avatar[] = ([
  { id: "denker", name: "De Denker", originalName: "The Thinker", color: "purple" },
  { id: "rebel", name: "De Rebel", originalName: "The Rebel", color: "coral" },
  { id: "bouwer", name: "De Bouwer", originalName: "The Builder", color: "turquoise" },
  { id: "ontdekker", name: "De Ontdekker", originalName: "The Explorer", color: "blue" },
  { id: "beschermer", name: "De Beschermer", originalName: "The Guardian", color: "coral" },
  { id: "schepper", name: "De Schepper", originalName: "The Creator", color: "blue" },
  { id: "verbinder", name: "De Verbinder", originalName: "The Connector", color: "purple" },
  { id: "vrijdenker", name: "De Vrijdenker", originalName: "The Free Mind", color: "turquoise" },
] as const).map(({ name, ...avatar }, index) => ({
  ...avatar,
  name: `Punk #${String(49 + index).padStart(4, "0")}`,
  archetypeName: name,
}));

export const collection: readonly Avatar[] = Array.from({ length: 48 }, (_, index) => {
  const number = String(index + 1).padStart(4, "0");
  return { id: `avatar-${number}`, name: `Punk #${number}` };
});

export const recentAvatars: readonly Avatar[] = Array.from({ length: lastPunk - 56 }, (_, index) => {
  const number = String(index + 57).padStart(4, "0");
  return { id: `avatar-${number}`, name: `Punk #${number}` };
});

export const allAvatars = [...collection, ...archetypes, ...recentAvatars];
export const collectionAvatars = [...collection, ...recentAvatars];

export function avatarImage(id: string) {
  return `${import.meta.env.BASE_URL}assets/plato-pixels-${id}.png`;
}
