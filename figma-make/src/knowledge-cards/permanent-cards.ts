import registry from "./data/permanente-kaarten.json";

export const publicationStatuses = ["concept", "gecontroleerd", "goedgekeurd", "gepubliceerd"] as const;
export type PublicationStatus = (typeof publicationStatuses)[number];

type Publication = {
  nummer: string;
  publicatiestatus: PublicationStatus;
  goedgekeurdeVersieSha256?: string;
};

export const permanentCardRegistry = registry as Record<string, Publication>;
export const platoOrigin = "https://vocpartij.nl";

export function permanentCardFor(cardId: string) {
  const entry = permanentCardRegistry[cardId];
  return entry?.publicatiestatus === "gepubliceerd" ? entry : undefined;
}

export function permanentCardPath(number: string) {
  return `/plato/${number}/`;
}

export function permanentCardUrl(number: string) {
  return `${platoOrigin}${permanentCardPath(number)}`;
}
