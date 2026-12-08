import { useEffect, useMemo, useState } from "react";
import { avatarImage } from "./plato-avatars";
import type { AvatarSelection, PunkEdits } from "./plato-avatar-storage";
import { background, eyewear, hair, headwear, pixelSize, skin, type PixelRun } from "./plato-layers";
import { avatarPng } from "./plato-renderer";

type Color = readonly [number, number, number];

function colorKey(color: Color) {
  return color.join(",");
}

function channels(hex: string): Color {
  const value = Number.parseInt(hex.slice(1), 16);
  return [value >> 16, (value >> 8) & 255, value & 255];
}

function similar(a: Color, b: Color) {
  return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 45;
}

function dominant(colors: Color[]) {
  const counts = new Map<string, number>();
  let best: Color | undefined;
  let highest = 0;
  for (const color of colors) {
    const key = colorKey(color);
    const count = (counts.get(key) ?? 0) + 1;
    counts.set(key, count);
    if (count > highest) {
      highest = count;
      best = color;
    }
  }
  return best;
}

function editedPortrait(image: HTMLImageElement, edits: PunkEdits) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = pixelSize;
  const context = canvas.getContext("2d");
  if (!context) return null;
  context.imageSmoothingEnabled = false;
  context.drawImage(image, 0, 0, pixelSize, pixelSize);
  const raster = context.getImageData(0, 0, pixelSize, pixelSize);
  const pixels = Array.from({ length: pixelSize ** 2 }, (_, index) => {
    const offset = index * 4;
    return [raster.data[offset], raster.data[offset + 1], raster.data[offset + 2]] as const;
  });
  const backdrop = dominant(pixels.filter((_, index) => {
    const x = index % pixelSize;
    return (x < 2 || x > 21) && index < pixelSize * 16;
  })) ?? pixels[0];
  const foreground = (color: Color) => !similar(color, backdrop) && Math.max(...color) > 46;
  const complexion = dominant(pixels.filter((color, index) => {
    const x = index % pixelSize;
    const y = Math.floor(index / pixelSize);
    return y >= 7 && y <= 18 && x >= 5 && x <= 20 && foreground(color) &&
      color[0] > color[1] && color[1] >= color[2];
  }));
  const hairColor = dominant(pixels.filter((color, index) => index < pixelSize * 8 &&
    foreground(color) && (!complexion || !similar(color, complexion))));

  let faceCount = 0;
  let faceX = 0;
  let faceTop = 13;
  for (const [index, color] of pixels.entries()) {
    const y = Math.floor(index / pixelSize);
    if (complexion && y >= 5 && y <= 18 && foreground(color) && similar(color, complexion)) {
      faceCount++;
      faceX += index % pixelSize;
      faceTop = Math.min(faceTop, y);
    }
  }
  const dx = faceCount ? Math.max(-4, Math.min(4, Math.round(faceX / faceCount) - 11)) : 0;
  const dy = Math.max(-3, Math.min(3, faceTop - 7));

  function draw(x: number, y: number, color: Color) {
    if (x >= 0 && x < pixelSize && y >= 0 && y < pixelSize) {
      raster.data.set(color, (y * pixelSize + x) * 4);
    }
  }

  for (const [index, color] of pixels.entries()) {
    const x = index % pixelSize;
    const y = Math.floor(index / pixelSize);
    if (edits.achtergrond && colorKey(color) === colorKey(backdrop)) {
      draw(x, y, channels(background[edits.achtergrond]));
    } else if (edits.huid && y >= 5 && complexion && foreground(color) && similar(color, complexion)) {
      draw(x, y, channels(skin[edits.huid]));
    } else if (edits.haar && y < 15 && hairColor && foreground(color) && similar(color, hairColor)) {
      draw(x, y, channels(hair[edits.haar]));
    }
  }

  const palette: Record<string, Color> = {
    K: [12, 10, 15], L: [232, 184, 90], l: [155, 110, 53], V: [120, 71, 139], d: [209, 157, 208],
    X: [206, 67, 83], x: [139, 43, 62], Q: [75, 96, 162], Y: [105, 226, 190],
    O: [196, 124, 69], g: [54, 45, 70],
  };

  function stamp(runs: readonly PixelRun[]) {
    for (const [y, start, pattern] of runs) {
      for (let i = 0; i < pattern.length; i++) {
        const color = palette[pattern[i]];
        if (color) draw(start + i + dx, y + dy, color);
      }
    }
  }

  if (edits.hoofddeksel) stamp(headwear[edits.hoofddeksel]);
  if (edits.bril) stamp(eyewear[edits.bril]);
  if (edits.baard === "baard") {
    const color = channels(hair[edits.haar ?? "zwart"]);
    for (let y = 16 + dy; y <= 19 + dy; y++) {
      for (let x = 7 + dx; x <= 16 + dx; x++) {
        const pixel = pixels[y * pixelSize + x];
        if (complexion && similar(pixel, complexion) && (y >= 17 + dy || x < 10 + dx || x > 14 + dx)) {
          draw(x, y, color);
        }
      }
    }
  }
  context.putImageData(raster, 0, 0);
  return canvas.toDataURL("image/png");
}

export function usePunkPortrait(selection: AvatarSelection | null) {
  const src = selection?.edits ? avatarImage(selection.avatar.id) : null;
  const [image, setImage] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    if (!src) return;
    const next = new Image();
    next.onload = () => setImage(next);
    next.src = src;
    return () => { next.onload = null; };
  }, [src]);

  const { traits, edits } = selection ?? {};
  return useMemo(() => {
    if (traits) return avatarPng(traits);
    if (edits && src && image?.getAttribute("src") === src) return editedPortrait(image, edits);
    return null;
  }, [traits, edits, src, image]);
}
