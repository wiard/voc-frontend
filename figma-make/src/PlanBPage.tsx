import { createRoot } from "react-dom/client";
import { MatrixRain } from "./MatrixRain";
import "./index.css";
import "./plan-b-page.css";

const sections = [
  ["Zie wat er gebeurt", "Onderzoek maatschappelijke ontwikkelingen, machtsstructuren en informatiebronnen."],
  ["Bereid je voor", "Praktische voorbereiding op noodsituaties, digitale veiligheid, communicatie en financiële weerbaarheid."],
  ["Vind elkaar", "Vrijwillige samenwerking tussen zelfstandige burgers, met transparante afspraken en zonder verborgen aansturing."],
  ["Kom in beweging", "Vreedzame, legale burgerinitiatieven en onderlinge hulp."],
] as const;

const demoOptions = [
  ["Ik heb hulp nodig", "Bedenk wie je nu kunt bereiken en zeg welke hulp je nodig hebt. Bij direct gevaar bel je 112."],
  ["Ik kan helpen", "Bedenk welke hulp je veilig kunt bieden en op welke momenten je bereikbaar bent. Maak vooraf afspraken met de mensen die je wilt helpen."],
  ["PLAN B-netwerk", "PLAN B is een voorstel voor een vrijwillig hulp- en waarschuwingsnetwerk. Deelnemers spreken af wie ze kunnen bereiken als extra hulp nodig is."],
] as const;

function ResearchDossier() {
  return (
    <section className="plan-b-research" aria-labelledby="plan-b-research-title">
      <h2 id="plan-b-research-title">Onderzoeksdossiers</h2>
      <p>Ruimte voor kritisch bronnenonderzoek.</p>
      <details className="plan-b-disclosure">
        <summary>Sayanim — wat is bekend en wat wordt beweerd?</summary>
        <div className="plan-b-disclosure-body">
          <h3>Wat de auteurs beschrijven</h3>
          <p>In <cite>By Way of Deception</cite> gebruiken Victor Ostrovsky en Claire Hoy de term ‘sayanim’ voor personen die volgens hun relaas de Israëlische inlichtingendienst Mossad ondersteunen.</p>
          <h3>Wat nog onderzocht moet worden</h3>
          <p>De omvang, organisatie en huidige werking van het beschreven netwerk zijn in dit dossier nog niet onafhankelijk vastgesteld. Welke documenten of andere onafhankelijke bronnen kunnen concrete beweringen bevestigen?</p>
          <p>Onderzoek naar een inlichtingendienst of naar individuele betrokkenen gaat over hun specifieke handelen. Afkomst of religie levert geen bewijs van betrokkenheid. Dat geldt ook voor Joodse mensen als bevolkingsgroep.</p>
          <p>Victor Ostrovsky en Claire Hoy, <cite>By Way of Deception</cite>, Stoddart, 1990. <a href="https://search.worldcat.org/title/22709866">Bekijk de uitgave in WorldCat</a>.</p>
        </div>
      </details>
    </section>
  );
}

function PlanBDemo() {
  return (
    <section id="demonstratie" className="plan-b-demo" aria-labelledby="plan-b-demo-title">
      <h2 id="plan-b-demo-title">Demonstratie</h2>
      <p>Dit is een demonstratie. Er worden geen alarmmeldingen verstuurd.</p>
      <p className="plan-b-emergency">Bij direct gevaar: bel <strong>112</strong>.</p>
      {demoOptions.map(([title, description]) => (
        <details key={title} className="plan-b-disclosure" name="plan-b-opties">
          <summary>{title}</summary>
          <div className="plan-b-disclosure-body"><p>{description}</p></div>
        </details>
      ))}
    </section>
  );
}

function PlanBPage() {
  return (
    <main>
      <section className="plan-b-hero" aria-labelledby="plan-b-title">
        <div className="plan-b-light" aria-hidden="true"><MatrixRain /></div>
        <div className="plan-b-container">
          <header className="plan-b-mast">
            <a href={import.meta.env.BASE_URL}><strong>VOC</strong><span>Terug naar de homepage</span></a>
          </header>
          <div className="plan-b-intro">
            <h1 id="plan-b-title">PLAN B</h1>
            <p className="plan-b-subtitle">Wat als morgen alles anders is?</p>
            <p>Veel mensen voelen dat de wereld verandert, maar weten niet wat ze daarmee moeten.</p>
            <p>PLAN B brengt mensen samen die zelfstandig willen nadenken, zich willen voorbereiden en elkaar willen helpen.</p>
            <p>Vreedzaam, onafhankelijk en zonder winstbejag.</p>
            <a className="plan-b-hero-link" href="#demonstratie">Bekijk de demonstratie <span aria-hidden="true">↓</span></a>
          </div>
        </div>
      </section>
      <div className="plan-b-container plan-b-content">
        <section className="plan-b-rule" aria-labelledby="plan-b-rule-title">
          <h2 id="plan-b-rule-title">Gouden regel</h2>
          <p>SAMENWERKEN ZONDER WINSTBEJAG</p>
        </section>

        <div className="plan-b-topics">
          {sections.map(([title, description]) => (
            <section key={title} className="plan-b-topic">
              <h2>{title}</h2>
              <p>{description}</p>
            </section>
          ))}
        </div>

        <ResearchDossier />
        <PlanBDemo />
      </div>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(<PlanBPage />);
