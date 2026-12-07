import { useEffect, useRef, useState } from "react";
import "./homepage-additions.css";

const communityCards = [
  {
    title: "Ik zoek hulp",
    color: "mint",
    intro: "Vraag hulp bij iets wat je alleen lastig vindt.",
    action: "Schrijf kort op wat je nodig hebt en wanneer. Leg je vraag voor aan iemand die je vertrouwt of aan een organisatie in je buurt.",
  },
  {
    title: "Ik bied hulp",
    color: "blue",
    intro: "Maak tijd vrij voor iemand in de buurt.",
    action: "Kies iets dat bij je past, zoals boodschappen doen, taal oefenen of samen een formulier doornemen. Spreek vooraf af wat je kunt doen.",
  },
  {
    title: "Kennis delen",
    color: "gold",
    intro: "Help iemand op weg met wat jij weet.",
    action: "Kies één onderwerp en bedenk een praktisch voorbeeld. Nodig iemand uit om het samen te proberen en deel de bronnen die je gebruikt.",
  },
  {
    title: "Samen ondernemen",
    color: "coral",
    intro: "Onderzoek welk idee je samen kunt testen.",
    action: "Kies met een buurtgenoot een concreet probleem. Spreek af voor wie je iets maakt, wie wat doet en hoe je de eerste versie wilt testen. Het voorgestelde PLATO Netwerk is bedoeld om mensen met een gedeelde vraag of idee te verbinden.",
  },
  {
    title: "Activiteiten in de buurt",
    color: "mint",
    intro: "Ontmoet buurtgenoten door iets samen te doen.",
    action: "Kijk bij het buurthuis of de bibliotheek wat er op de agenda staat. Je kunt ook zelf een wandeling, ruilmiddag of andere toegankelijke activiteit voorstellen.",
  },
  {
    title: "Nieuwe ideeën",
    color: "gold",
    intro: "Maak van een eerste gedachte een klein experiment.",
    action: "Schrijf op wat je wilt veranderen, voor wie en waarom. Vraag twee buurtgenoten wat ze ervan vinden en kies daarna één haalbare stap.",
  },
];

const investigationSteps = [
  {
    title: "Feiten",
    question: "Wat is er gemeten, waar en wanneer?",
    action: "Vergelijk snelheidsmetingen en meldingen van ongevallen vóór en na de herinrichting. Gebruik voor beide dezelfde tijdsduur.",
  },
  {
    title: "Bronnen",
    question: "Wie heeft dit onderzocht en hoe?",
    action: "Zoek het oorspronkelijke verkeersrapport bij de gemeente. Controleer op welke dagen is gemeten en of de methode wordt uitgelegd.",
  },
  {
    title: "Andere verklaringen",
    question: "Welke andere veranderingen kunnen meespelen?",
    action: "Kijk of er een omleiding was, het verkeersvolume veranderde of de metingen deels in de schoolvakantie vielen.",
  },
  {
    title: "Onzekerheden",
    question: "Welke gegevens ontbreken nog?",
    action: "Metingen over een korte periode vertellen weinig over de lange termijn. Noteer welke groepen of situaties buiten beeld blijven.",
  },
  {
    title: "Mogelijke oplossingen",
    question: "Wat kun je proberen en hoe meet je het effect?",
    action: "Kies samen met omwonenden een kleine proef. Spreek vooraf af welke gegevens je verzamelt en wanneer je de uitkomst bespreekt.",
  },
];

const planBOptions = [
  {
    title: "Ik heb hulp nodig",
    description: "Bedenk wie je nu kunt bereiken en zeg welke hulp je nodig hebt. Bij direct gevaar bel je 112.",
  },
  {
    title: "Ik kan helpen",
    description: "Bedenk welke hulp je veilig kunt bieden en op welke momenten je bereikbaar bent. Maak vooraf afspraken met de mensen die je wilt helpen.",
  },
  {
    title: "PLAN B-netwerk",
    description: "PLAN B is een voorstel voor een vrijwillig hulp- en waarschuwingsnetwerk. Deelnemers spreken af wie ze kunnen bereiken als extra hulp nodig is.",
  },
];

function HelpEachOther() {
  return (
    <section id="help-elkaar" className="voc-community" aria-labelledby="voc-community-title">
      <p className="eyebrow voc-addition-label">Help elkaar</p>
      <h2 id="voc-community-title" className="voc-addition-title">DICHTBIJ BEGINT HET.</h2>
      <p className="voc-community-intro">Kies wat je nodig hebt of wat je kunt bijdragen. Elke kaart helpt je met een eerste stap in je buurt.</p>
      <ul className="voc-community-grid">
        {communityCards.map((card) => (
          <li key={card.title}>
            <details className="voc-community-card" data-color={card.color}>
              <summary>
                <span>
                  <strong>{card.title}</strong>
                  <span>{card.intro}</span>
                </span>
                <span className="voc-disclosure-mark" aria-hidden="true" />
              </summary>
              <div className="voc-community-action">
                <p className="voc-community-action-title">Je eerste stap</p>
                <p>{card.action}</p>
              </div>
            </details>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Investigate() {
  return (
    <section id="onderzoek" className="voc-investigate" aria-labelledby="voc-investigate-title">
      <div className="voc-investigate-digits" aria-hidden="true">
        010 101 001 01 010 001 10<br />101 010 110 00 101 110 01<br />001 101 011 01 110 101 00<br />110 001 010 11 001 011 10<br />010 110 001 01 010 010 11<br />101 011 100 01 110 100 01
      </div>
      <div className="voc-investigate-copy">
        <p className="eyebrow voc-addition-label">Onderzoek</p>
        <h2 id="voc-investigate-title" className="voc-addition-title">WAT ALS HET ANDERS ZIT?</h2>
        <p className="voc-investigate-intro">Leg een bewering langs vijf vragen. Probeer het met dit voorbeeld.</p>
        <blockquote className="voc-investigate-example">“Sinds de herinrichting is onze straat veiliger.”</blockquote>
      </div>
      <div className="voc-investigate-steps">
        {investigationSteps.map((step, index) => (
          <details key={step.title} name="voc-onderzoek" open={index === 0}>
            <summary>
              <span>{step.title}</span>
              <span className="voc-disclosure-mark" aria-hidden="true" />
            </summary>
            <div className="voc-investigate-answer">
              <strong>{step.question}</strong>
              <p>{step.action}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

function PlanBButton({ visible }: { visible: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        className="voc-plan-b-trigger"
        type="button"
        aria-haspopup="dialog"
        aria-controls="voc-plan-b"
        hidden={!visible}
        onClick={() => dialog.current?.showModal()}
      >
        <span aria-hidden="true">!</span> PLAN B
      </button>
      <dialog
        ref={dialog}
        id="voc-plan-b"
        className="voc-plan-b-dialog"
        aria-labelledby="voc-plan-b-title"
        aria-describedby="voc-plan-b-notice voc-plan-b-emergency"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="voc-plan-b-content">
          <div className="voc-plan-b-header">
            <h2 id="voc-plan-b-title">PLAN B</h2>
            <button type="button" aria-label="PLAN B sluiten" onClick={() => dialog.current?.close()}>×</button>
          </div>
          <p id="voc-plan-b-notice">Dit is een demonstratie. Er worden geen alarmmeldingen verstuurd.</p>
          <p id="voc-plan-b-emergency" className="voc-plan-b-emergency">Bij direct gevaar: bel <strong>112</strong>.</p>
          {planBOptions.map((option) => (
            <details key={option.title} name="voc-plan-b-opties">
              <summary>
                <span>{option.title}</span>
                <span className="voc-disclosure-mark" aria-hidden="true" />
              </summary>
              <p>{option.description}</p>
            </details>
          ))}
        </div>
      </dialog>
    </>
  );
}

export function HomepageAdditions() {
  const addition = useRef<HTMLDivElement>(null);
  const [showPlanB, setShowPlanB] = useState(false);

  useEffect(() => {
    const element = addition.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      setShowPlanB(entry.boundingClientRect.top < (entry.rootBounds?.bottom ?? window.innerHeight));
    }, { rootMargin: "0px 0px -64px 0px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={addition} className="voc-home-additions">
      <HelpEachOther />
      <Investigate />
      <PlanBButton visible={showPlanB} />
    </div>
  );
}
