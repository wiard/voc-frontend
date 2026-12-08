import { companionTitle, fallbackAvatar } from "./CompanionCardPreview";
import { contributionTypes } from "./compagnons-content";
import type { CompanionCard } from "./compagnon-storage";

function loadAvatar(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Het avatarbestand kon niet worden geladen."));
    image.src = src;
  });
}

function wrapText(context: CanvasRenderingContext2D, text: string, width: number) {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/u)) {
    const next = line ? `${line} ${word}` : word;
    if (context.measureText(next).width <= width) {
      line = next;
    } else {
      if (line) lines.push(line);
      line = "";
      for (const char of word) {
        if (context.measureText(line + char).width > width) {
          lines.push(line);
          line = "";
        }
        line += char;
      }
    }
  }
  if (line) lines.push(line);
  return lines;
}

export async function downloadCompanionPng(card: CompanionCard, avatar: string) {
  const canvas = document.createElement("canvas");
  const width = 960;
  canvas.width = width;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("De browser kan geen PNG maken.");

  const descriptionFont = "27px system-ui, sans-serif";
  const labelFont = "800 27px system-ui, sans-serif";
  const inset = 64;
  const descriptionWidth = width - 2 * inset;
  let height = 220;
  const rows = card.contributions.map(({ category, description }) => {
    context.font = descriptionFont;
    const lines = wrapText(context, description, descriptionWidth);
    const top = height;
    height += 59 + 34 * lines.length;
    return { label: contributionTypes.find(({ id }) => id === category)?.label ?? "", lines, top };
  });
  canvas.height = height + 40;

  context.fillStyle = "#080b10";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#111b19";
  context.fillRect(28, 28, width - 56, canvas.height - 56);
  context.fillStyle = "#72ffa7";
  context.fillRect(28, 28, width - 56, 4);

  const image = await loadAvatar(avatar).catch(() => loadAvatar(fallbackAvatar));
  context.imageSmoothingEnabled = false;
  context.drawImage(image, inset, inset, 104, 104);
  context.fillStyle = "#fff";
  context.font = "900 44px system-ui, sans-serif";
  context.fillText(companionTitle, 196, 111);
  context.fillStyle = "#b7c8bf";
  context.font = descriptionFont;
  context.fillText(card.province, 196, 154);

  for (const { label, lines, top } of rows) {
    context.fillStyle = "#376651";
    context.fillRect(inset, top - 27, descriptionWidth, 1);
    context.fillStyle = "#8af6b0";
    context.font = labelFont;
    context.fillText(label, inset, top + 8);
    context.fillStyle = "#f0faf3";
    context.font = descriptionFont;
    lines.forEach((line, index) => context.fillText(line, inset, top + 46 + index * 34));
  }

  const png = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error("De PNG kon niet worden gemaakt.")), "image/png");
  });
  const url = URL.createObjectURL(png);
  const link = document.createElement("a");
  link.href = url;
  link.download = "compagnon-van-voc.png";
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
