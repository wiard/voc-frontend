import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { archetypes, avatarImage, collection, type Avatar } from "./plato-avatars";
import { originalTraits, pixelSize, type AvatarTraits } from "./plato-layers";
import { avatarOptions, avatarPng, isAvatarTraits, traitFields, type TraitField } from "./plato-renderer";
import "./index.css";
import "./plato-pixels.css";
import "./plato-avatar-studio.css";

const base = import.meta.env.BASE_URL;
const storageKey = "voc.plato-studio.avatar.v1";
const fieldLabels: Record<TraitField, string> = {
  achtergrond: "Achtergrond",
  huid: "Huid",
  haar: "Haar",
  hoofddeksel: "Hoofddeksel",
  bril: "Bril",
  baard: "Baard",
};

type Selection = { avatar: Avatar; traits?: AvatarTraits };

function readSelection(): Selection | null {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return null;
    const { id, traits } = JSON.parse(raw);
    const avatar = [...collection, ...archetypes].find((item) => item.id === id);
    if (!avatar || (traits !== undefined && !isAvatarTraits(traits))) return null;
    return { avatar, traits };
  } catch {
    return null;
  }
}

function Studio() {
  const [selection, setSelection] = useState(readSelection);
  const [preview, setPreview] = useState<Avatar | null>(null);
  const [showArchetypes, setShowArchetypes] = useState(false);
  const [message, setMessage] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const galleryHeading = useRef<HTMLHeadingElement>(null);
  const profileHeading = useRef<HTMLHeadingElement>(null);

  const preset = selection ? originalTraits[selection.avatar.id] : null;
  const traits = selection?.traits ?? preset;
  const customized = selection?.traits;
  const customizedPng = useMemo(() => customized ? avatarPng(customized) : null, [customized]);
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
    if (!selection || !traits || !preset) return;
    const next = { ...traits, [field]: option };
    if (!isAvatarTraits(next)) return;
    const sameAsPreset = traitFields.every((name) => next[name] === preset[name]);
    setSelection({ avatar: selection.avatar, traits: sameAsPreset ? undefined : next });
    setMessage("");
  }

  function save() {
    if (!selection) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify({ id: selection.avatar.id, traits: selection.traits }));
      setMessage("Je avatar is bewaard in deze browser.");
    } catch {
      setMessage("Je browser kon de avatar niet bewaren. Je kunt je avatar downloaden.");
    }
  }

  return (
    <>
      <header className="plato-header">
        <div className="plato-container plato-header-inner">
          <a href={base} aria-label="VOC, naar de homepage" className="brand-badge grid size-14 shrink-0 place-items-center rounded-full text-xl font-black tracking-[-.08em] text-white">VOC</a>
          <a href={`${base}plato-pixels.html`} className="plato-back"><span aria-hidden="true">←</span> PLATO PIXELS</a>
        </div>
      </header>

      <main className="plato-container studio-main">
        <section className="studio-hero" aria-labelledby="studio-title">
          <div>
            <p className="studio-name">PLATO Avatar Studio</p>
            <h1 id="studio-title">Kies wie jij wilt zijn.</h1>
            <p className="studio-subtitle">Jouw identiteit. Jouw keuze.<br />Ontdek de wereld van PLATO.</p>
            <div className="studio-hero-links">
              <a className="studio-button studio-primary" href="#avatar-kiezen">Kies een avatar <span aria-hidden="true">↓</span></a>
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
            <h2 id="avatar-kiezen-title" ref={galleryHeading} tabIndex={-1}>Kies je startpunt</h2>
            <p>Klik op een portret om het te vergroten. Bevestig je keuze om het aan te passen.</p>
            <div className="studio-collection-switch" role="group" aria-label="Collectie kiezen">
              <button type="button" aria-pressed={!showArchetypes} onClick={() => setShowArchetypes(false)}>48 portretten</button>
              <button type="button" aria-pressed={showArchetypes} onClick={() => setShowArchetypes(true)}>8 archetypen</button>
            </div>
            <ul className="studio-gallery" aria-label={showArchetypes ? "Archetypen" : "Originele portretten"}>
              {(showArchetypes ? archetypes : collection).map((avatar) => (
                <li key={avatar.id}>
                  <button
                    type="button"
                    className="plato-avatar"
                    data-color={avatar.color}
                    aria-label={`Bekijk ${avatar.name}`}
                    aria-haspopup="dialog"
                    aria-current={selection?.avatar.id === avatar.id ? "true" : undefined}
                    onClick={() => setPreview(avatar)}
                  >
                    <img className="plato-pixel-image" src={avatarImage(avatar.id)} width={pixelSize} height={pixelSize} loading="lazy" alt="" />
                    <span className="plato-avatar-caption"><strong>{avatar.name}</strong><span aria-hidden="true">↗</span></span>
                  </button>
                </li>
              ))}
            </ul>
          </section>

          <section id="mijn-plato" className="studio-profile" aria-labelledby="studio-profile-title">
            <h2 id="studio-profile-title" ref={profileHeading} tabIndex={-1}>Mijn PLATO</h2>
            {selection && traits ? (
              <>
                <figure className="studio-profile-avatar" data-color={selection.avatar.color}>
                  <img className="plato-pixel-image" src={customizedPng ?? avatarImage(selection.avatar.id)} width={pixelSize} height={pixelSize} alt={`Pixelportret – ${selection.avatar.name}`} />
                  <figcaption>{selection.avatar.name}</figcaption>
                </figure>
                <fieldset className="studio-layers">
                  <legend>Personaliseer je avatar</legend>
                  {traitFields.map((field) => (
                    <div className="studio-layer-field" key={field}>
                      <label htmlFor={`studio-layer-${field}`}>{fieldLabels[field]}</label>
                      <select id={`studio-layer-${field}`} value={traits[field]} onChange={(event) => updateTrait(field, event.target.value)}>
                        {avatarOptions[field].map((option) => (
                          <option key={option} value={option} disabled={
                            (field === "bril" && option === "vizier" && traits.hoofddeksel === "werkbril")
                            || (field === "hoofddeksel" && option === "werkbril" && traits.bril === "vizier")
                          }>{option[0].toUpperCase() + option.slice(1)}</option>
                        ))}
                      </select>
                    </div>
                  ))}
                </fieldset>
                {customized && !customizedPng && <p role="status">Je browser kan de bewerkte PNG niet maken.</p>}
                <div className="studio-profile-actions">
                  <button className="studio-button studio-primary" type="button" onClick={save}>Bewaar mijn avatar</button>
                  {downloadImage && (
                    <a className="studio-button studio-secondary" href={downloadImage} download={`plato-${selection.avatar.id}${customized ? "-bewerkt" : ""}.png`}>Download mijn avatar</a>
                  )}
                  <button className="studio-change-choice" type="button" onClick={() => galleryHeading.current?.focus()}>Avatar wijzigen</button>
                </div>
                <p className="studio-storage">Je bewaart de avatar alleen in deze browser op dit apparaat.</p>
                <p className="studio-feedback" role="status">{message}</p>
              </>
            ) : (
              <p>Kies een portret om je avatar te personaliseren, te bewaren of als PNG te downloaden.</p>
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
                {preview.originalName && <p lang="en">{preview.originalName}</p>}
              </div>
              <button type="button" className="plato-dialog-close" aria-label="Sluit vergroting" onClick={closePreview}>×</button>
            </div>
            <img className="plato-pixel-image" src={avatarImage(preview.id)} width={pixelSize} height={pixelSize} alt={`Pixelportret – ${preview.name}`} />
            <div className="studio-dialog-actions">
              <button className="studio-button studio-primary" type="button" onClick={() => chooseAvatar(preview)}>Kies deze avatar</button>
              <button className="studio-button studio-secondary" type="button" onClick={closePreview}>Kies een andere</button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

createRoot(document.getElementById("root")!).render(<Studio />);
