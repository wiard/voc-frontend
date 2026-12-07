import { accents, background, beard, beardShade, eyewear, hair, head, headwear, pixelSize, skin, type AvatarTraits, type PixelRun } from "./plato-layers.ts";

export const avatarOptions = {
  achtergrond: Object.keys(background),
  huid: Object.keys(skin),
  haar: Object.keys(hair),
  hoofddeksel: Object.keys(headwear),
  bril: Object.keys(eyewear),
  baard: [...beard],
};

export type TraitField = keyof typeof avatarOptions;
export const traitFields = Object.keys(avatarOptions) as TraitField[];

export function isAvatarTraits(data: unknown): data is AvatarTraits {
  if (!data || typeof data !== "object") return false;
  const traits = data as Record<string, unknown>;
  return traitFields.every((field) => {
    const option = traits[field];
    return avatarOptions[field].some((candidate) => candidate === option);
  }) && accents.some((accent) => accent === traits.accent)
    && !(traits.bril === "vizier" && traits.hoofddeksel === "werkbril");
}

const headRuns: readonly PixelRun[] = head.map((row, index) => [index, 0, row]);

function colorChannels(color: string) {
  const value = Number.parseInt(color.slice(1), 16);
  return [value >> 16, (value >> 8) & 255, value & 255] as const;
}

function mix(color: string, amount: number) {
  const channels = colorChannels(color).map((channel) => {
    const mixed = amount < 0 ? channel * (1 + amount) : channel + (255 - channel) * amount;
    return Math.trunc(mixed).toString(16).padStart(2, "0");
  });
  return `#${channels.join("")}`;
}

// Layer order and palette rules follow build() in the original concept.py.
export function renderAvatar(traits: AvatarTraits) {
  const skinColor = skin[traits.huid];
  const hairColor = hair[traits.haar];
  const beardColor = traits.huid === "goud" ? "#B8862A" : mix(hairColor, 0.08);
  const withBeard = traits.baard === "baard";
  const palette: Record<string, string> = {
    K: "#000000", S: skinColor, N: skinColor, C: "#EDE2C8", H: hairColor,
    h: traits.haar === "zwart" ? "#4A3A32" : mix(hairColor, -0.35),
    B: withBeard ? beardColor : skinColor, c: mix(beardColor, -0.2),
    b: traits.haar === "wit" ? "#9A9AA0" : mix(hairColor, -0.15),
    W: "#F4EDE0", P: "#000000", M: "#A8402F", n: "#F4EDE0",
    G: traits.huid === "goud" ? "#5EF0FF" : "#E2AE3C", L: "#E2AE3C", l: "#B8862A", O: "#B8862A",
    Y: traits.bril === "vizier" ? "#5EF0FF" : "#3FB8B4", g: "#5A3C7A",
    X: traits.hoofddeksel === "kam" ? "#D9584F" : traits.accent, x: mix(traits.accent, -0.3),
    Q: "#6A4BB0", V: traits.accent, d: "#F4EDE0",
  };
  const colors = Object.fromEntries(Object.entries(palette).map(([key, color]) => [key, colorChannels(color)]));
  const pixels = new Uint8ClampedArray(pixelSize * pixelSize * 4);
  const backdrop = colorChannels(background[traits.achtergrond]);

  function writePixel(offset: number, [red, green, blue]: readonly [number, number, number]) {
    pixels[offset] = red;
    pixels[offset + 1] = green;
    pixels[offset + 2] = blue;
    pixels[offset + 3] = 255;
  }

  function stamp(runs: readonly PixelRun[]) {
    for (const [row, column, pattern] of runs) {
      for (let i = 0; i < pattern.length; i++) {
        if (pattern[i] !== ".") writePixel((row * pixelSize + column + i) * 4, colors[pattern[i]]);
      }
    }
  }

  for (let offset = 0; offset < pixels.length; offset += 4) writePixel(offset, backdrop);
  if (traits.hoofddeksel === "hoofddoek") stamp(headwear.hoofddoek);
  stamp(headRuns);
  if (withBeard) stamp(beardShade);
  if (traits.hoofddeksel !== "hoofddoek") stamp(headwear[traits.hoofddeksel]);
  stamp(eyewear[traits.bril]);
  return pixels;
}

export function avatarPng(traits: AvatarTraits) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = pixelSize;
  const context = canvas.getContext("2d");
  if (!context) return null;
  context.putImageData(new ImageData(renderAvatar(traits), pixelSize, pixelSize), 0, 0);
  return canvas.toDataURL("image/png");
}
