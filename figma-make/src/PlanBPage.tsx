import { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { MatrixRain } from "./MatrixRain";
import { permanentCardPath } from "./knowledge-cards/permanent-cards";
import { localInitiatives } from "./plan-b-initiatives";
import "./index.css";
import "./plan-b-page.css";

declare const __VOC_PLAN_B_DOSSIERS__: readonly { number: string; title: string; theme: string }[];

const base = import.meta.env.BASE_URL;
const sections = [
  ["zie-wat-er-gebeurt", "Zie wat er gebeurt", "Onderzoek maatschappelijke ontwikkelingen, machtsstructuren en informatiebronnen."],
  ["bereid-je-voor", "Bereid je voor", "Praktische voorbereiding op noodsituaties, digitale veiligheid, communicatie en financiële weerbaarheid."],
  ["vind-elkaar", "Vind elkaar", "Vrijwillige samenwerking tussen zelfstandige burgers, met transparante afspraken en zonder verborgen aansturing."],
  ["kom-in-beweging", "Kom in beweging", "Vreedzame, legale burgerinitiatieven en onderlinge hulp."],
] as const;

const demoOptions = [
  ["Ik heb hulp nodig", "Bedenk wie je nu kunt bereiken en zeg welke hulp je nodig hebt. Bij direct gevaar bel je 112."],
  ["Ik kan helpen", "Bedenk welke hulp je veilig kunt bieden en op welke momenten je bereikbaar bent. Maak vooraf afspraken met de mensen die je wilt helpen."],
  ["PLAN B-netwerk", "PLAN B is een voorstel voor een vrijwillig hulp- en waarschuwingsnetwerk. Deelnemers spreken af wie ze kunnen bereiken als extra hulp nodig is."],
] as const;

const networkQuestions = [
  ["Hoe ontstaan zulke netwerken?", "Samenwerking kan klein beginnen rond een gedeelde vraag. Buren spreken bijvoorbeeld af elkaar te bellen als de stroom langere tijd uitvalt. Herhaald contact en duidelijke afspraken kunnen zo een informeel netwerk vormen."],
  ["Hoe kunnen mensen elkaar helpen?", "Vraag eerst wat iemand nodig heeft. Vrijwilligers kunnen bijvoorbeeld boodschappen meenemen, een betrouwbaar informatiepunt aanwijzen of helpen contact te leggen met een vertrouwde persoon."],
  ["Welke rol spelen vertrouwen en loyaliteit?", "Vertrouwen groeit wanneer mensen afspraken nakomen, helder vertellen waarom ze iets vragen en aanspreekbaar blijven. Ook tussen mensen die elkaar goed kennen, blijft ruimte nodig voor twijfel en tegenspraak."],
  ["Hoe behouden deelnemers hun zelfstandigheid?", "Iedereen beslist zelf of die meedoet, welke taak die aanneemt en wanneer die stopt. Duidelijke afspraken en inzicht in besluiten helpen deelnemers om zelf keuzes te maken."],
  ["Waar liggen ethische en juridische grenzen?", "Respecteer ieders privacy en veiligheid. Vraag toestemming voordat je contactgegevens of beelden van anderen deelt. Maak vooraf duidelijk welke hulp vrijwilligers veilig en binnen de wet kunnen bieden."],
] as const;

function InformalNetworksDossier() {
  return (
    <article id="sayanim-netwerken" className="plan-b-network" aria-labelledby="plan-b-network-title">
      <header className="plan-b-network-header">
        <div className="plan-b-network-digits" aria-hidden="true">
          010 101 001 01 010 001 10<br />
          101 010 110 00 101 110 01<br />
          001 101 011 01 110 101 00<br />
          110 001 010 11 001 010 11
        </div>
        <h3 id="plan-b-network-title">Sayanim — de kracht van informele netwerken</h3>
        <p>Hoe organiseren mensen zich buiten formele organisaties om?</p>
      </header>

      <div className="plan-b-network-body">
        <dl className="plan-b-network-evidence">
          <div>
            <dt>Historische beschrijving</dt>
            <dd>Victor Ostrovsky en Claire Hoy beschrijven in hun boek personen die volgens hun relaas de Israëlische inlichtingendienst Mossad ondersteunden. Zij gebruiken daarbij de term ‘sayanim’.</dd>
          </div>
          <div>
            <dt>Wat vaststaat</dt>
            <dd><cite>By Way of Deception</cite> verscheen in 1990 bij Stoddart. <a href="https://search.worldcat.org/title/22709866">Bekijk de uitgave in WorldCat</a>.</dd>
          </div>
          <div>
            <dt>Onbevestigde beweringen</dt>
            <dd>De omvang, organisatie en huidige werking van het beschreven netwerk zijn hier niet onafhankelijk vastgesteld. Betrokkenheid van een persoon vraagt om bewijs over diens eigen handelen.</dd>
          </div>
        </dl>

        <div className="plan-b-network-questions">
          <h4>Onderzoeksvragen over informele samenwerking</h4>
          {networkQuestions.map(([question, answer]) => (
            <details key={question} className="plan-b-disclosure" name="plan-b-netwerk-vragen">
              <summary>{question}</summary>
              <div className="plan-b-disclosure-body"><p>{answer}</p></div>
            </details>
          ))}
        </div>

        <section className="plan-b-network-connection" aria-labelledby="plan-b-network-connection-title">
          <h4 id="plan-b-network-connection-title">Verbinding met PLAN B</h4>
          <p>PLAN B richt zich op zelfstandige mensen die elkaar vrijwillig helpen bij onverwachte maatschappelijke situaties. De afspraken zijn transparant en de samenwerking is vrijwillig, vreedzaam en legaal.</p>
          <p className="plan-b-network-rule">SAMENWERKEN ZONDER WINSTBEJAG</p>
        </section>
      </div>
    </article>
  );
}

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
      <InformalNetworksDossier />
    </section>
  );
}

function PlatoOverview() {
  return (
    <section className="plan-b-plato" aria-labelledby="plato-kaarten">
      <ol className="plan-b-flow" aria-label="Van signaal naar hulp">
        <li>
          <a href={`${base}kenniskaarten.html?bron=stephan`}>Stephan signaleert</a>
          <p>Zijn oorspronkelijke berichten zijn het vertrekpunt voor vragen.</p>
        </li>
        <li>
          <a href="#plato-kaarten">PLATO onderzoekt</a>
          <p>De kaarten houden beweringen, wat de bron laat zien en open vragen uit elkaar.</p>
        </li>
        <li>
          <a href="#vind-elkaar">PLAN B verbindt en helpt</a>
          <p>Elke kaart biedt een manier om je voor te bereiden en elkaar vrijwillig te helpen.</p>
        </li>
      </ol>
      <h2 id="plato-kaarten">PLATO Kaarten bij PLAN B</h2>
      <ul className="plan-b-plato-cards">
        {__VOC_PLAN_B_DOSSIERS__.map(({ number, title, theme }) => (
          <li key={number}>
            <a href={`${base}${permanentCardPath(number).slice(1)}`}>
              <span>PLATO-{number} · {theme}</span>
              <strong>{title}</strong>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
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
  useEffect(() => {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, []);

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
            <p>Onafhankelijk en zonder winstbejag.</p>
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
          {sections.map(([id, title, description]) => (
            <section id={id} key={id} className="plan-b-topic" aria-labelledby={`${id}-titel`}>
              <h2 id={`${id}-titel`}>{title}</h2>
              <p>{description}</p>
              {id === "vind-elkaar" && localInitiatives.length > 0 && (
                <ul className="plan-b-initiatives">
                  {localInitiatives.map(({ name, municipality, href }) => (
                    <li key={href}><a href={href}>{name}</a> <span>· {municipality}</span></li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <PlatoOverview />
        <ResearchDossier />
        <PlanBDemo />
      </div>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(<PlanBPage />);
