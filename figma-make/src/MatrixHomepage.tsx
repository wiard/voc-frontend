import { createRoot } from "react-dom/client";
import { MatrixRain } from "./MatrixRain";
import { stephanProfile } from "./knowledge-cards/stephan-profile";
import { permanentCardPath } from "./knowledge-cards/permanent-cards";
import { avatarImage } from "./plato-avatars";
import "./index.css";
import "./home.css";
import "./matrix-homepage.css";

declare const __VOC_HOMEPAGE_DOSSIERS__: readonly { number: string; title: string; theme: string }[];

const base = import.meta.env.BASE_URL;

const platoLinks = [
  { title: "PLATO Kaarten", description: "Lees, bewaar en deel ideeën.", href: `${base}kenniskaarten.html?bron=stephan` },
  { title: "PLATO Avatars", description: "Maak je eigen digitale personage.", href: `${base}plato-avatar-studio.html` },
  { title: "PLATO PIXELS", description: "Bekijk de originele pixelartcollectie.", href: `${base}plato-pixels.html` },
  { title: "Mijn PLATO", description: "Je avatar en favoriete kaarten op één plek.", href: `${base}mijn-plato/` },
];

const Arrow = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M5 12h14M14 7l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function FilmHero() {
  return (
    <section className="concept-hero" aria-labelledby="concept-title" id="opening">
      <div className="concept-scene" aria-hidden="true">
        <MatrixRain />
        <div className="concept-haze" />
        <div className="concept-floor" />
        <div className="concept-shaft concept-shaft--wide" />
        <div className="concept-shaft concept-shaft--thin" />
        <div className="concept-portal">
          <span className="concept-doorway" />
          <span className="concept-door" />
        </div>
        <div className="concept-vignette" />
      </div>
      <header className="concept-mast concept-width">
        <a className="concept-logo" href="#opening" aria-label="VOC, naar het begin">VOC<span aria-hidden="true">.</span></a>
        <nav className="concept-nav" aria-label="Hoofdnavigatie">
          <a href="#dossiers">De dossiers</a>
          <a href="#publieke-macht">Geld &amp; macht</a>
          <a href="#plato">PLATO</a>
          <a href={`${base}plan-b/`}>PLAN B</a>
        </nav>
      </header>
      <div className="concept-opening concept-width">
        <h1 id="concept-title"><span>Wat als het</span>{" "}<span>verhaal</span>{" "}<span>niet klopt?</span></h1>
        <p className="concept-questions">Wie stelt de vragen?<br />Wie controleert de antwoorden?<br />En wat kun je zelf vaststellen?</p>
        <div className="concept-actions">
          <a className="concept-button concept-button--open" href={`${base}uit-de-matrix.html`}>Open de Matrix <span aria-hidden="true">↗</span></a>
          <a className="concept-button concept-button--outline concept-button--research" href={`${base}plan-b/#sayanim-netwerken`}>
            <span className="concept-research-copy">
              <strong>Sayanim — de kracht van informele netwerken</strong>
              <small>Hoe organiseren mensen zich buiten formele organisaties om?</small>
            </span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
        <p className="concept-slogan">Denk vrij en bepaal zelf</p>
      </div>
    </section>
  );
}

function StephanSpotlight() {
  return (
    <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
      <section id="stephan" aria-labelledby="stephan-title" className="mt-7 grid items-center gap-4 rounded-[1.4rem] border p-4 sm:grid-cols-[1fr_auto] sm:gap-6 sm:p-5">
        <div className="flex min-w-0 items-center gap-4">
          {stephanProfile.logo && (
            <img src={stephanProfile.logo} alt={stephanProfile.logoDescription} width={1179} height={1158} className="size-16 shrink-0 rounded-xl object-cover min-[360px]:size-20 sm:size-24" />
          )}
          <div className="min-w-0">
            <p className="text-sm font-extrabold">{stephanProfile.name}</p>
            <a href={stephanProfile.url} className="text-sm font-medium text-[#40516B] underline underline-offset-2 [overflow-wrap:anywhere]">{stephanProfile.handle}</a>
            <h2 id="stephan-title" className="mt-1 text-[clamp(1.3rem,4vw,2rem)] leading-tight font-black tracking-[-.035em]">De ideeën van Stephan</h2>
          </div>
        </div>
        <a href={`${import.meta.env.BASE_URL}kenniskaarten.html?bron=stephan`} className="button-primary home-stephan-cta max-w-full justify-center">
          <span>Ontdek Stephans PLATO Kaarten</span> <Arrow className="size-4 shrink-0" />
        </a>
      </section>
    </div>
  );
}

function Dossiers() {
  return (
    <section className="concept-dossiers concept-width" aria-labelledby="dossiers" id="dossiers-sectie">
      <div className="concept-dossier-intro">
        <h2 id="dossiers">De<br /> dossiers<span>.</span></h2>
        <p>Acht PLATO Kaarten bij berichten van Stephan, met bronvermelding en inzichten.</p>
        <a className="concept-text-link" href={`${base}kenniskaarten.html?bron=stephan`}>Bekijk alle PLATO Kaarten <span aria-hidden="true">↗</span></a>
      </div>
      <ul className="concept-dossier-index">
        {__VOC_HOMEPAGE_DOSSIERS__.map(({ number, title, theme }) => (
          <li key={number}>
            <a href={`${base}${permanentCardPath(number).slice(1)}`}>
              <span className="concept-record-id">PLATO-{number}</span>
              <span className="concept-record-copy"><strong>{title}</strong><span>{theme}</span></span>
              <span className="concept-record-arrow" aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function PublicQuestions() {
  return (
    <div id="publieke-macht" className="concept-public concept-width">
      <section className="concept-panel concept-panel--money" aria-labelledby="concept-money">
        <div className="concept-panel-art concept-panel-art--money" aria-hidden="true" />
        <div className="concept-panel-copy">
          <h2 id="concept-money">Volg het<br />geld<span>.</span></h2>
          <p>Belastingen, overheidsuitgaven en economische belangen.</p>
          <a className="concept-text-link" href={`${base}financien.html`}>Bekijk het huishoudboekje <span aria-hidden="true">↗</span></a>
        </div>
      </section>
      <section className="concept-panel concept-panel--power" aria-labelledby="concept-power">
        <div className="concept-panel-art concept-panel-art--power" aria-hidden="true" />
        <div className="concept-panel-copy">
          <h2 id="concept-power">Wie controleert<br />de macht<span>?</span></h2>
          <p>Besluiten, bevoegdheden en publieke verantwoording.</p>
          <a className="concept-text-link" href={`${base}bestuur.html`}>Bekijk wie waarover beslist <span aria-hidden="true">↗</span></a>
        </div>
      </section>
    </div>
  );
}

function Plato() {
  const images = ["rebel", "ontdekker", "denker", "vrijdenker"];
  return (
    <section className="concept-plato" id="plato" aria-labelledby="ontdek-plato">
      <div className="concept-plato-inner concept-width">
        <div>
          <h2 id="ontdek-plato">Ontdek<br /> PLATO<span>.</span></h2>
          <div className="concept-mosaic" aria-hidden="true">
            {images.map((image) => <img src={avatarImage(image)} alt="" width={24} height={24} loading="lazy" key={image} />)}
          </div>
        </div>
        <ul className="concept-plato-index">
          {platoLinks.map(({ title, description, href }) => (
            <li key={title}>
              <a href={href}>
                <span><strong>{title}</strong><span>{description}</span></span>
                <span className="concept-record-arrow" aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function MatrixHomepage() {
  return (
    <div className="voc-concept">
      <main>
        <FilmHero />
        <StephanSpotlight />
        <Dossiers />
        <PublicQuestions />
        <Plato />
      </main>
      <footer className="concept-footer concept-width">
        <a className="concept-logo" href="#opening" aria-label="VOC, naar het begin">VOC<span aria-hidden="true">.</span></a>
        <span>Vrijheid, Onafhankelijkheid en Creativiteit</span>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<MatrixHomepage />);
