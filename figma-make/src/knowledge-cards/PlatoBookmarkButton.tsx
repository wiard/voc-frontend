import { useState } from "react";
import { setPlatoBookmark, usePlatoBookmarks } from "./plato-bookmarks";
import "./plato-bookmark.css";

export default function PlatoBookmarkButton({ id }: { id: string }) {
  const { ids, available } = usePlatoBookmarks();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(false);
  const saved = ids.includes(id);

  async function toggle() {
    setPending(true);
    setError(false);
    try {
      await setPlatoBookmark(id, !saved);
    } catch {
      setError(true);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="plato-bookmark">
      <button type="button" aria-pressed={saved} disabled={pending || !available} onClick={toggle}>
        {saved ? "Bewaard in Mijn PLATO" : "Bewaar in Mijn PLATO"}
      </button>
      {saved && <small>Klik opnieuw om de kaart te verwijderen.</small>}
      {(!available || error) && <small role="status">Bewaren is niet gelukt. Controleer je browseropslag.</small>}
    </div>
  );
}
