export type Avatar = {
  id: string;
  name: string;
  originalName?: string;
  color?: "turquoise" | "purple" | "coral" | "blue";
};

// Names and ordering are from ARCHETYPES in the original concept.py.
export const archetypes: readonly Avatar[] = [
  { id: "denker", name: "De Denker", originalName: "The Thinker", color: "purple" },
  { id: "rebel", name: "De Rebel", originalName: "The Rebel", color: "coral" },
  { id: "bouwer", name: "De Bouwer", originalName: "The Builder", color: "turquoise" },
  { id: "ontdekker", name: "De Ontdekker", originalName: "The Explorer", color: "blue" },
  { id: "beschermer", name: "De Beschermer", originalName: "The Guardian", color: "coral" },
  { id: "schepper", name: "De Schepper", originalName: "The Creator", color: "blue" },
  { id: "verbinder", name: "De Verbinder", originalName: "The Connector", color: "purple" },
  { id: "vrijdenker", name: "De Vrijdenker", originalName: "The Free Mind", color: "turquoise" },
];

export const collection: readonly Avatar[] = Array.from({ length: 48 }, (_, index) => {
  const number = String(index + 1).padStart(4, "0");
  return { id: `avatar-${number}`, name: `Avatar ${number}` };
});

export function avatarImage(id: string) {
  return `${import.meta.env.BASE_URL}assets/plato-pixels-${id}.png`;
}
