import { useEffect, useMemo, useState } from "react";
import { contributionTypes } from "./compagnons-content";
import type { Contribution, Province } from "./compagnon-storage";
import { avatarStorageKey, readAvatarSelection } from "./plato-avatar-storage";
import { avatarImage } from "./plato-avatars";
import { avatarPng } from "./plato-renderer";
import "./compagnon-card.css";

export const companionTitle = "COMPAGNON VAN VOC";
export const fallbackAvatar = avatarImage("verbinder");

export function useCompanionAvatar() {
  const [selection, setSelection] = useState(readAvatarSelection);
  useEffect(() => {
    const refresh = () => setSelection(readAvatarSelection());
    const onStorage = ({ key }: StorageEvent) => {
      if (key === avatarStorageKey || key === null) refresh();
    };
    window.addEventListener("storage", onStorage);
    window.addEventListener("pageshow", refresh);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("pageshow", refresh);
    };
  }, []);

  return useMemo(() => {
    if (!selection) return fallbackAvatar;
    const preset = avatarImage(selection.avatar.id);
    try {
      return selection.traits ? avatarPng(selection.traits) ?? preset : preset;
    } catch {
      return preset;
    }
  }, [selection]);
}

export function CompanionCardPreview({ avatar, province, contributions }: {
  avatar: string;
  province: Province | "";
  contributions: readonly Contribution[];
}) {
  return (
    <div className="compagnon-card-preview" role="group" aria-label="Compagnonskaart">
      <div className="compagnon-card-identity">
        <img src={avatar} alt="" width={72} height={72} onError={({ currentTarget }) => {
          if (currentTarget.getAttribute("src") !== fallbackAvatar) currentTarget.src = fallbackAvatar;
        }} />
        <div>
          <p className="compagnon-card-title">{companionTitle}</p>
          <p>{province || "Nog geen provincie gekozen"}</p>
        </div>
      </div>
      {contributions.length > 0 && (
        <dl>
          {contributions.map(({ category, description }) => (
            <div key={category}>
              <dt>{contributionTypes.find(({ id }) => id === category)?.label}</dt>
              {description && <dd>{description}</dd>}
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}
