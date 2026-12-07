import { useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./matrix.css";

type Topic = "bitcoin" | "plato-cards" | "plato-coin" | "netwerken" | "plan-b";

type MatrixCard = {
  id: Topic;
  title: string;
  subtitle: string;
  status: "Beschikbaar" | "In ontwikkeling" | "Toekomstidee";
  sections: readonly { title: string; text: string }[];
  links?: readonly { label: string; href: string }[];
};

const home = import.meta.env.BASE_URL;

const cards: readonly MatrixCard[] = [
  {
    id: "bitcoin",
    title: "Bitcoin",
    subtitle: "Begrijp digitaal geld.",
    status: "Beschikbaar",
    sections: [
      { title: "Betalen via een netwerk", text: "Bitcoin is digitaal geld. Het netwerk houdt bevestigde betalingen bij in een openbaar register, de blockchain. Je gebruikt een digitale portemonnee om betalingen te ontvangen en te ondertekenen." },
      { title: "Zelf je sleutel beheren", text: "Bij zelfbeheer bewaar je zelf de geheime sleutel waarmee je je bitcoins kunt uitgeven. Je bent ook zelf verantwoordelijk voor herstel. Verlies je zowel je sleutel als je herstelkopie, dan kun je de toegang kwijtraken." },
      { title: "De risico’s", text: "De koers kan sterk schommelen en je kunt je inleg verliezen. Bevestigde betalingen zijn niet terug te draaien. Oplichters kunnen proberen je sleutel of herstelwoorden te achterhalen." },
    ],
    links: [
      { label: "Hoe werkt Bitcoin?", href: "https://bitcoin.org/nl/hoe-het-werkt" },
      { label: "Lees de risico’s bij de AFM", href: "https://www.afm.nl/nl-nl/consumenten/themas/crypto/risicos-van-crypto" },
    ],
  },
  {
    id: "plato-cards",
    title: "PLATO Cards",
    subtitle: "Jouw digitale identiteit.",
    status: "In ontwikkeling",
    sections: [
      { title: "Een eigen avatar", text: "Het ontwerp gaat uit van unieke digitale avatars. Met zo’n avatar zou je binnen het PLATO-netwerk een herkenbaar profiel kunnen maken en zelf kunnen kiezen wat je daarbij deelt." },
      { title: "Een mogelijke toepassing op Solana", text: "Een toekomstige versie zou iedere avatar kunnen koppelen aan een NFT op Solana. Zo’n NFT kan een unieke kaart registreren. Hoe je de avatar gebruikt, overdraagt of herstelt, hoort bij het verdere ontwerp." },
    ],
    links: [{ label: "Bekijk de VOC-kenniskaarten", href: `${home}kenniskaarten.html` }],
  },
  {
    id: "plato-coin",
    title: "PLATO Coin",
    subtitle: "Een gedeeld belang.",
    status: "Toekomstidee",
    sections: [
      { title: "De munt bestaat nog niet", text: "PLATO Coin is een voorgesteld token op Solana. Het idee is dat het token mogelijk gebruiksrechten geeft binnen het PLATO-netwerk, bijvoorbeeld voor bepaalde toepassingen." },
      { title: "Rechten en voorwaarden", text: "Welke gebruiksrechten een deelnemer zou krijgen, wie het netwerk beheert en welke voorwaarden gelden, moeten nog worden vastgesteld." },
    ],
  },
  {
    id: "netwerken",
    title: "Netwerken",
    subtitle: "Samenwerken zonder je zelfstandigheid te verliezen.",
    status: "Toekomstidee",
    sections: [
      { title: "Kennis en toepassingen uitwisselen", text: "Het idee is een netwerk waarin deelnemers kennis, ideeën en toepassingen kunnen delen. Je zou er anderen kunnen vinden die aan dezelfde vraag werken of een eigen initiatief willen toetsen." },
      { title: "Zelf bepalen hoe je meedoet", text: "Een uitgangspunt is dat deelnemers zelf kiezen wat ze delen, met wie ze samenwerken en aan welke projecten ze bijdragen." },
    ],
    links: [{ label: "Denk mee met VOC", href: `${home}#meedenken` }],
  },
  {
    id: "plan-b",
    title: "PLAN B",
    subtitle: "Blijf bereikbaar.",
    status: "Toekomstidee",
    sections: [
      { title: "Vrijwillige aanmelding", text: "PLAN B is het idee voor een onafhankelijk waarschuwingssysteem. Deelnemers zouden zich vrijwillig kunnen aanmelden om via een afgesproken kanaal een bericht te ontvangen als er iets ernstigs speelt." },
      { title: "Afspraken vóór een waarschuwing", text: "Wie een waarschuwing mag versturen, welke gebeurtenissen ervoor in aanmerking komen en hoe een bericht wordt gecontroleerd, moet nog worden uitgewerkt." },
    ],
  },
];

const codeLines = [
  "0 1 0 0 1 1 0 1 0 1 1 0 1 0 0 1 0 0 1 0 1 1 0 1 0 0 1 1 0 1",
  "1 0 1 1 0 1 0 0 1 0 1 1 0 1 0 0 1 1 0 1 0 0 1 1 0 1 0 1 1 0",
  "0 1 0 1 1 0 1 0 0 1 0 0 1 1 0 1 0 1 1 0 0 1 0 1 1 0 0 1 1 0",
  "1 1 0 1 0 0 1 1 0 1 1 0 1 0 0 1 0 0 1 1 0 1 0 1 1 0 1 0 0 1",
  "0 1 1 0 1 0 0 1 1 0 1 0 0 1 1 0 0 1 0 1 0 1 1 0 1 0 0 1 0 1",
  "1 0 0 1 0 1 1 0 1 0 0 1 1 0 1 0 1 1 0 1 0 0 1 1 0 1 0 0 1 1",
];

function MatrixBackdrop() {
  return (
    <div className="matrix-backdrop" aria-hidden="true">
      <pre className="matrix-binary">{[...codeLines, ...codeLines, ...codeLines].join("\n")}</pre>
      <div className="matrix-door">
        <div className="matrix-door-light" />
        <div className="matrix-door-frame" />
        <div className="matrix-door-panel" />
      </div>
    </div>
  );
}

function Artwork({ topic }: { topic: Topic }) {
  return (
    <span className={`matrix-art matrix-art--${topic}`} aria-hidden="true">
      {topic === "bitcoin" && <span>₿</span>}
      {topic === "plato-cards" && <span className="matrix-avatar" />}
      {topic === "plato-coin" && <span className="matrix-coin-stripes" />}
      {topic === "netwerken" && <span className="matrix-network-nodes" />}
      {topic === "plan-b" && <span className="matrix-alarm-cap" />}
    </span>
  );
}

function MatrixPage() {
  const [selected, setSelected] = useState<MatrixCard | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    if (selected && !dialog.current?.open) dialog.current?.showModal();
  }, [selected]);

  return (
    <>
      <header className="matrix-header">
        <div className="matrix-header-inner">
          <a href={home} aria-label="VOC, naar de homepage" className="brand-badge grid size-14 shrink-0 place-items-center rounded-full text-xl font-black tracking-[-.08em] text-white">VOC</a>
          <a href={home} className="matrix-back">
            <span aria-hidden="true">←</span> Terug naar VOC
          </a>
        </div>
      </header>
      <main className="matrix-main">
        <section className="matrix-hero" aria-labelledby="matrix-title">
          <MatrixBackdrop />
          <div className="matrix-hero-copy">
            <h1 id="matrix-title">Uit de Matrix</h1>
            <p>Vijf kaarten over digitaal geld, identiteit en samenwerken.</p>
          </div>
        </section>
        <section className="matrix-collection" aria-labelledby="matrix-deck-title">
          <h2 id="matrix-deck-title">Kies een kaart</h2>
          <ul className="matrix-deck">
            {cards.map((card) => (
              <li key={card.id}>
                <button
                  type="button"
                  className="matrix-card"
                  data-topic={card.id}
                  aria-haspopup="dialog"
                  aria-labelledby={`${card.id}-title`}
                  aria-describedby={`${card.id}-subtitle ${card.id}-status`}
                  onClick={() => setSelected(card)}
                >
                  <span className="matrix-card-top">
                    <span className="matrix-status" id={`${card.id}-status`}>{card.status}</span>
                    <Artwork topic={card.id} />
                  </span>
                  <span className="matrix-card-bottom">
                    <span>
                      <span className="matrix-card-title" id={`${card.id}-title`}>{card.title}</span>
                      <span className="matrix-card-subtitle" id={`${card.id}-subtitle`}>{card.subtitle}</span>
                    </span>
                    <span className="matrix-card-arrow" aria-hidden="true">↗</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <dialog
        ref={dialog}
        className="matrix-dialog"
        data-topic={selected?.id}
        aria-labelledby="matrix-dialog-title"
        aria-describedby="matrix-dialog-subtitle"
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        {selected && (
          <div className="matrix-dialog-panel">
            <div className="matrix-dialog-intro">
              <button type="button" className="matrix-close" aria-label="Sluit toelichting" onClick={() => dialog.current?.close()}>×</button>
              <span className="matrix-status">{selected.status}</span>
              <h2 id="matrix-dialog-title">{selected.title}</h2>
              <p id="matrix-dialog-subtitle">{selected.subtitle}</p>
              <Artwork topic={selected.id} />
            </div>
            <div className="matrix-dialog-body">
              {selected.sections.map(({ title, text }) => (
                <section key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </section>
              ))}
              {selected.links && (
                <ul className="matrix-dialog-links">
                  {selected.links.map(({ label, href }) => (
                    <li key={href}><a href={href}>{label} <span aria-hidden="true">↗</span></a></li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

createRoot(document.getElementById("root")!).render(<MatrixPage />);
