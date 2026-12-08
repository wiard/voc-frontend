import { useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { allAvatars, archetypes, avatarImage, type Avatar } from "./plato-avatars";
import { pixelSize } from "./plato-layers";
import { avatarOptions, isAvatarTraits, traitFields, type TraitField } from "./plato-renderer";
import { isPunkEdits, readAvatarSelection, saveAvatarSelection } from "./plato-avatar-storage";
import { usePunkPortrait } from "./punk-portrait";
import { PunkNumberSearch, PunkPagination, usePunkPages } from "./PlatoCollectionControls";
import "./index.css";
import "./plato-pixels.css";
import "./plato-avatar-studio.css";

const base = import.meta.env.BASE_URL;
const fieldLabels: Record<TraitField, string> = {
  achtergrond: "Achtergrond",
  huid: "Huid",
  haar: "Haar",
  hoofddeksel: "Hoofddeksel",
  bril: "Bril",
  baard: "Baard",
};

function Studio() {
  const [selection, setSelection] = useState(readAvatarSelection);
  const [preview, setPreview] = useState<Avatar | null>(null);
  const [showArchetypes, setShowArchetypes] = useState(false);
  const avatarList = showArchetypes ? archetypes : allAvatars;
  const results = usePunkPages(avatarList);
  const [message, setMessage] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const galleryHeading = useRef<HTMLHeadingElement>(null);
  const profileHeading = useRef<HTMLHeadingElement>(null);

  const traits = selection?.traits;
  const customized = Boolean(traits || selection?.edits);
  const customizedPng = usePunkPortrait(selection);
  const image = selection ? avatarImage(selection.avatar.id) : null;
  const downloadImage = customized ? customizedPng : image;

  useLayoutEffect(() => {
    if (preview && !dialog.current?.open) dialog.current?.showModal();
  }, [preview]);

  function closePreview() {
    dialog.current?.close();
    setPreview(null);
  }

  function chooseAvatar(avatar: Avatar) {
    setSelection({ avatar });
    setMessage("");
    closePreview();
    profileHeading.current?.focus();
  }

  function updateTrait(field: TraitField, option: string) {
    if (!selection) return;
    if (traits) {
      const next = { ...traits, [field]: option };
      if (!isAvatarTraits(next)) return;
      setSelection({ avatar: selection.avatar, traits: next });
    } else {
      const next = { ...selection.edits, [field]: option };
      if (option === "origineel") delete next[field];
      if (!isPunkEdits(next)) return;
      setSelection({ avatar: selection.avatar, edits: Object.keys(next).length ? next : undefined });
    }
    setMessage("");
  }

  function save() {
    if (!selection) return;
    try {
      saveAvatarSelection(selection);
      setMessage("Je Punk is bewaard in deze browser.");
    } catch {
      setMessage("Je browser kon de Punk niet bewaren. Je kunt je Punk downloaden.");
    }
  }

  return (
    <>
      <header className="plato-header">
        <div className="plato-container plato-header-inner">
          <a href={base} aria-label="VOC, naar de homepage" className="brand-badge grid size-14 shrink-0 place-items-center rounded-full text-xl font-black tracking-[-.08em] text-white">VOC</a>
          <nav className="studio-header-links" aria-label="PLATO">
            <a href={`${base}plato-pixels.html`} className="plato-back"><span aria-hidden="true">←</span> PLATO PUNKS</a>
            <a href={`${base}mijn-plato/`} className="plato-back">Mijn PLATO</a>
          </nav>
        </div>
      </header>

      <main className="plato-container studio-main">
        <section className="studio-hero" aria-labelledby="studio-title">
          <div>
            <p className="studio-name">PLATO PUNK STUDIO</p>
            <h1 id="studio-title">Kies wie jij wilt zijn.</h1>
            <p className="studio-subtitle">Jouw identiteit. Jouw keuze.<br />Ontdek de wereld van PLATO.</p>
            <div className="studio-hero-links">
              <a className="studio-button studio-primary" href="#avatar-kiezen">Kies een Punk <span aria-hidden="true">↓</span></a>
              <a className="studio-button studio-secondary" href="#mijn-plato">Mijn PLATO</a>
            </div>
          </div>
          <div className="studio-hero-art" aria-hidden="true">
            {[archetypes[0], archetypes[2], archetypes[7]].map((avatar) => (
              <img key={avatar.id} className="plato-pixel-image" src={avatarImage(avatar.id)} width={pixelSize} height={pixelSize} alt="" />
            ))}
          </div>
        </section>

        <div className="studio-workspace">
          <section id="avatar-kiezen" className="studio-choices" aria-labelledby="avatar-kiezen-title">
            <h2 id="avatar-kiezen-title" ref={galleryHeading} tabIndex={-1}>Kies je Punk</h2>
            <p>Klik op een portret om het te vergroten. Bevestig je keuze om het aan te passen.</p>
            <div className="studio-collection-switch" role="group" aria-label="Collectie kiezen">
              <button type="button" aria-pressed={!showArchetypes} onClick={() => { setShowArchetypes(false); results.changeQuery(""); }}>{allAvatars.length.toLocaleString("nl-NL")} Punks</button>
              <button type="button" aria-pressed={showArchetypes} onClick={() => { setShowArchetypes(true); results.changeQuery(""); }}>8 archetypen</button>
            </div>
            <PunkNumberSearch results={results} id="studio-nummer" />
            <ul className="studio-gallery" aria-label={showArchetypes ? "Archetypen" : "Punks"}>
              {results.visible.map((avatar) => (
                <li key={avatar.id}>
                  <button
                    type="button"
                    className="plato-avatar"
                    data-color={avatar.color}
                    aria-label={`Bekijk ${avatar.name}${avatar.archetypeName ? `, ${avatar.archetypeName}` : ""}`}
                    aria-haspopup="dialog"
                    aria-current={selection?.avatar.id === avatar.id ? "true" : undefined}
                    onClick={() => setPreview(avatar)}
                  >
                    <img className="plato-pixel-image" src={avatarImage(avatar.id)} width={pixelSize} height={pixelSize} loading="lazy" alt="" />
                    <span className="plato-avatar-caption"><strong>{avatar.name}{avatar.archetypeName && <small>{avatar.archetypeName}</small>}</strong><span aria-hidden="true">↗</span></span>
                  </button>
                </li>
              ))}
            </ul>
            <PunkPagination results={results} target="avatar-kiezen-title" />
          </section>

          <section id="mijn-plato" className="studio-profile" aria-labelledby="studio-profile-title">
            <h2 id="studio-profile-title" ref={profileHeading} tabIndex={-1}>Mijn PLATO</h2>
            {selection ? (
              <>
                <figure className="studio-profile-avatar" data-color={selection.avatar.color}>
                  <img className="plato-pixel-image" src={customizedPng ?? avatarImage(selection.avatar.id)} width={pixelSize} height={pixelSize} alt={`Pixelportret – ${selection.avatar.name}`} />
                  <figcaption>{selection.avatar.name}{selection.avatar.archetypeName && ` · ${selection.avatar.archetypeName}`}</figcaption>
                </figure>
                <fieldset className="studio-layers">
                  <legend>Personaliseer je Punk</legend>
                  {traitFields.map((field) => (
                    <div className="studio-layer-field" key={field}>
                      <label htmlFor={`studio-layer-${field}`}>{fieldLabels[field]}</label>
                      <select id={`studio-layer-${field}`} value={traits?.[field] ?? selection.edits?.[field] ?? "origineel"} onChange={(event) => updateTrait(field, event.target.value)}>
                        {!traits && <option value="origineel">Origineel</option>}
                        {avatarOptions[field].filter((option) => traits || option !== "geen").map((option) => (
                          <option key={option} value={option} disabled={
                            (field === "bril" && option === "vizier" && (traits ?? selection.edits)?.hoofddeksel === "werkbril")
                            || (field === "hoofddeksel" && option === "werkbril" && (traits ?? selection.edits)?.bril === "vizier")
                          }>{option[0].toUpperCase() + option.slice(1)}</option>
                        ))}
                      </select>
                    </div>
                  ))}
                </fieldset>
                {traits && !customizedPng && <p role="status">Je browser kan de bewerkte PNG niet maken.</p>}
                <div className="studio-profile-actions">
                  <button className="studio-button studio-primary" type="button" onClick={save}>Bewaar mijn Punk</button>
                  {downloadImage && (
                    <a className="studio-button studio-secondary" href={downloadImage} download={`plato-${selection.avatar.id}${customized ? "-bewerkt" : ""}.png`}>Download mijn Punk</a>
                  )}
                  <button className="studio-change-choice" type="button" onClick={() => galleryHeading.current?.focus()}>Punk wijzigen</button>
                </div>
                <p className="studio-storage">Je bewaart je Punk alleen in deze browser op dit apparaat.</p>
                <p className="studio-feedback" role="status">{message}</p>
              </>
            ) : (
              <p>Kies een Punk om te personaliseren, te bewaren of als PNG te downloaden.</p>
            )}
          </section>
        </div>
      </main>

      <dialog
        ref={dialog}
        className="plato-dialog studio-dialog"
        aria-labelledby="studio-dialog-title"
        onCancel={(event) => {
          event.preventDefault();
          closePreview();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closePreview();
        }}
      >
        {preview && (
          <div className="plato-dialog-panel" data-color={preview.color}>
            <div className="plato-dialog-header">
              <div>
                <h2 id="studio-dialog-title">{preview.name}</h2>
                {preview.archetypeName && <p>{preview.archetypeName}</p>}
                {preview.originalName && <p lang="en">{preview.originalName}</p>}
              </div>
              <button type="button" className="plato-dialog-close" aria-label="Sluit vergroting" onClick={closePreview}>×</button>
            </div>
            <img className="plato-pixel-image" src={avatarImage(preview.id)} width={pixelSize} height={pixelSize} alt={`Pixelportret – ${preview.name}`} />
            <div className="studio-dialog-actions">
              <button className="studio-button studio-primary" type="button" onClick={() => chooseAvatar(preview)}>Kies deze Punk</button>
              <button className="studio-button studio-secondary" type="button" onClick={closePreview}>Kies een andere</button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

createRoot(document.getElementById("root")!).render(<Studio />);
