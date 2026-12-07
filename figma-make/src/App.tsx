import { FormEvent, useState } from "react";
import { stephanProfile } from "./knowledge-cards/stephan-profile";
import { themes } from "./themes";

const Arrow = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M5 12h14M14 7l5 5-5 5"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Check = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="m5 12 4 4L19 6"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Spark = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M12 2c.8 5.7 4.3 9.2 10 10-5.7.8-9.2 4.3-10 10-.8-5.7-4.3-9.2-10-10 5.7-.8 9.2-4.3 10-10Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
);

const principles = [
  {
    number: "01",
    title: "Vrijheid van het individu",
    text: "De overheid beschermt jouw vrijheid, eigendom en persoonlijke levenssfeer. Zij bepaalt niet hoe jij hoort te leven.",
    color: "bg-[#B8E6CB]",
  },
  {
    number: "02",
    title: "Kennis boven partijbelang",
    text: "Voorstellen worden getoetst aan feiten, expertise en meetbare gevolgen — niet aan politieke winst op korte termijn.",
    color: "bg-[#DFEAF8]",
  },
  {
    number: "03",
    title: "Een seculiere rechtsstaat",
    text: "Iedereen is gelijk voor de wet. Geloof is vrij en persoonlijk; de staat blijft neutraal en bewaakt grondrechten.",
    color: "bg-[#F6D7D0]",
  },
];

const researchSteps = [
  ["Vraag", "We formuleren het probleem precies en publiceren de aannames."],
  ["Onderzoek", "AI vergelijkt data, vakkennis en bewezen oplossingen."],
  ["Bereken", "Kosten, baten, risico’s en neveneffecten worden doorgerekend."],
  ["Besluit", "Mensen wegen de uitkomst en leggen publiek verantwoording af."],
];

const topics = [
  { name: "Wonen", score: 92, delta: "+18%" },
  { name: "Energie", score: 78, delta: "−12%" },
  { name: "Mobiliteit", score: 64, delta: "+7%" },
];

function LinkCard({ title, text, icon, href, red, featured = false }: { title: string; text: string; icon: string; href: string; red: boolean; featured?: boolean }) {
  return (
    <a href={href} className={`link-card group flex items-center gap-4 rounded-[1.4rem] border p-4 transition sm:p-5 ${red ? "card-coral" : "card-blue"} ${featured ? "card-featured" : ""}`}>
      <span className="card-icon grid size-12 shrink-0 place-items-center rounded-[.9rem] sm:size-14">
        <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icon} /></svg>
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-lg font-black leading-tight tracking-[-.035em] sm:text-[1.4rem]">{title}</span>
        <span className="mt-1 block text-sm leading-snug text-[#40516B] sm:text-base">{text}</span>
      </span>
      <Arrow className="size-5 shrink-0 transition group-hover:translate-x-1" />
    </a>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [ideaSubmitted, setIdeaSubmitted] = useState(false);
  const [activeTopic, setActiveTopic] = useState(0);

  const submitNewsletter = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubscribed(true);
  };

  const submitIdea = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIdeaSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#fafafa] text-[#171717]">
      <header className="relative z-50 border-b border-[#dedede] bg-white">
        <div className="mx-auto flex h-20 max-w-[1240px] items-center justify-between px-5 lg:h-24 lg:px-8">
          <a href="#" className="flex items-center gap-3" aria-label="VOC, naar begin">
            <span className="brand-badge grid size-14 place-items-center rounded-full text-xl font-black tracking-[-.08em] text-white">
              VOC
            </span>
            <span className="hidden text-[.68rem] font-extrabold uppercase leading-[1.25] tracking-[.12em] sm:block">
              Verenigd
              <br />
              Onafhankelijk Collectief
            </span>
          </a>

          <nav className="hidden items-center gap-8 font-bold lg:flex" aria-label="Hoofdnavigatie">
            <a className="nav-link" href="#beginselen">
              Beginselen
            </a>
            <a className="nav-link" href="#werkwijze">
              Werkwijze
            </a>
            <a className="nav-link" href="#transparantie">
              Transparantie
            </a>
            <a className="nav-link" href="#meedenken">
              Meedenken
            </a>
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="#nieuwsbrief"
              className="rounded-full border-2 border-[#10264b] px-5 py-3 text-sm font-extrabold transition hover:bg-white"
            >
              Blijf op de hoogte
            </a>
            <a href="#meedenken" className="button-primary brand-red">
              Denk mee <Arrow className="h-4 w-4" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="grid h-11 w-11 place-items-center rounded-full border-2 border-[#10264b] lg:hidden"
            aria-label={menuOpen ? "Menu sluiten" : "Menu openen"}
            aria-expanded={menuOpen}
          >
            <span className="relative h-4 w-5">
              <span
                className={`absolute left-0 top-0 h-0.5 w-5 bg-current transition ${menuOpen ? "translate-y-[7px] rotate-45" : ""}`}
              />
              <span
                className={`absolute left-0 top-[7px] h-0.5 w-5 bg-current transition ${menuOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`absolute left-0 top-[14px] h-0.5 w-5 bg-current transition ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
        {menuOpen && (
          <nav className="absolute inset-x-0 top-full flex flex-col gap-2 border-y border-[#10264b]/15 bg-white p-5 text-xl font-extrabold shadow-xl lg:hidden">
            {[
              ["Beginselen", "#beginselen"],
              ["Werkwijze", "#werkwijze"],
              ["Transparantie", "#transparantie"],
              ["Meedenken", "#meedenken"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3 hover:bg-white"
              >
                {label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        <div className="hero-wash">
        <div className="mx-auto max-w-[1200px] px-5 pt-7 pb-14 sm:px-8 sm:pt-11">
          <a href="#effectverkenner" className="relative isolate flex min-h-14 items-center gap-3 overflow-hidden rounded-full border border-[#D9E0E8] bg-white px-4 py-3 shadow-[0_4px_16px_#172b5010] sm:gap-4 sm:px-7">
            <Spark className="size-5 shrink-0 text-[#A13F36]" />
            <span className="font-black tracking-[.09em]">DE AI-VERKENNER</span>
            <span className="hidden border-l border-[#a5a9ad] pl-4 text-sm text-[#434e62] sm:inline">Wat gebeurt er als…?</span>
            <span aria-hidden="true" className="matrix-digits ml-auto h-8 w-10 shrink-0 overflow-hidden rounded font-mono text-xs leading-none tracking-widest text-[#B8E6CB] min-[360px]:w-14 sm:absolute sm:inset-y-0 sm:right-0 sm:-z-10 sm:h-auto sm:w-[36%] sm:rounded-none sm:pr-5 sm:text-right sm:text-sm sm:tracking-[.38em]">
              010 101 001 01<br />101 010 110 00<br />001 101 011 01<br />110 001 010 11
            </span>
          </a>
          <section className="mt-7 flex items-center justify-between gap-5">
            <div>
              <h1 className="max-w-[15ch] text-[clamp(2.5rem,6.5vw,5.6rem)] font-black leading-[1.04] tracking-[-.065em]">Denk vrij. Ontdek meer. <span className="marker">Bepaal zelf.</span></h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#40516B] sm:text-xl">Een nieuwe kijk op Nederland. Met kennis, technologie en onafhankelijk denken.</p>
            </div>
            <div className="brand-orbit hidden aspect-square w-36 shrink-0 place-items-center rounded-full sm:grid lg:w-52" aria-hidden="true">
              <svg viewBox="0 0 120 120" className="w-[76%] text-white" fill="none">
                <ellipse cx="60" cy="60" rx="51" ry="21" transform="rotate(-35 60 60)" stroke="currentColor" strokeWidth="1.5" />
                <ellipse cx="60" cy="60" rx="51" ry="21" transform="rotate(35 60 60)" stroke="currentColor" strokeWidth="1.5" />
                <path d="M60 32c2 17 11 26 28 28-17 2-26 11-28 28-2-17-11-26-28-28 17-2 26-11 28-28Z" fill="currentColor" />
                <path d="M60 39c2 13 8 19 21 21-13 2-19 8-21 21-2-13-8-19-21-21 13-2 19-8 21-21Z" fill="#172B50" />
                <circle cx="92" cy="34" r="5" fill="white" />
              </svg>
            </div>
          </section>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <LinkCard title="Waarom controle macht beter maakt" text="Uitgelicht · Bestuur" icon="M5 3h14v18H5Zm3 5h8m-8 4h8m-8 4h5" href="#transparantie" red={false} featured />
            <LinkCard title="AI adviseert. Mensen besluiten." text="Uitgelicht · Werkwijze" icon="M12 22V11m0 5C5 16 3 12 3 8c6 0 9 3 9 8Zm0-5c0-5 3-8 9-8 0 5-3 8-9 8Z" href="#werkwijze" red featured />
          </div>
          <section id="stephan" aria-labelledby="stephan-title" className="mt-7 grid items-center gap-4 rounded-[1.4rem] border border-[#dedede] bg-white p-4 sm:grid-cols-[1fr_auto] sm:gap-6 sm:p-5">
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
            <a href={`${import.meta.env.BASE_URL}kenniskaarten.html?bron=stephan`} className="button-primary max-w-full justify-center text-sm">
              Ontdek zijn kenniskaarten <Arrow className="size-4 shrink-0" />
            </a>
          </section>
          <section id="themas" className="mt-10 scroll-mt-6">
            <div className="mb-7 flex flex-wrap items-center gap-x-8 gap-y-4">
              <h2 className="text-[clamp(2.65rem,6vw,4.7rem)] font-black leading-none tracking-[-.075em]"><span className="text-[#A13F36]">8</span> thema’s</h2>
              <p className="text-base leading-snug text-[#434e62] md:border-l md:border-[#808898] md:pl-7">De kernonderwerpen van VOC.<br />Ontdek waar we voor staan.</p>
            </div>
            <div className="theme-grid grid gap-3 sm:grid-cols-2">
              {themes.map(([title, text, icon, href], index) => <LinkCard key={title} {...{ title, text, icon, href }} red={[0, 3, 4, 7].includes(index)} />)}
            </div>
          </section>
          <section className="mt-11 grid gap-5 border-t border-[#d4d1ca] pt-8 sm:grid-cols-[auto_1fr] sm:gap-9">
            <h2 className="text-5xl font-black leading-[.92] tracking-[-.07em] sm:text-6xl">Over <span className="text-[#2B5C9C] sm:block">VOC</span></h2>
            <div className="sm:border-l sm:border-[#808898] sm:pl-9">
              <p className="max-w-2xl text-lg leading-relaxed text-[#434e62]">VOC vernieuwt de politiek met kunstmatige intelligentie, kennis en transparantie. Niet partijbelang, maar controleerbare feiten bepalen de koers.</p>
              <a href="#beginselen" className="button-primary mt-4">Ontdek VOC <Arrow className="size-5" /></a>
            </div>
          </section>
        </div>
        </div>
        <section id="effectverkenner" className="relative bg-[#172B50]">
          <div className="mx-auto grid max-w-[1100px] lg:grid-cols-[.95fr_1.05fr]">
            <div className="relative flex flex-col justify-center px-5 py-12 text-white sm:px-10 lg:py-16">
              <div className="mb-7 flex w-fit items-center gap-2 rounded-full bg-[#B8E6CB] px-4 py-2 text-sm font-extrabold text-[#172B50]">
                <Spark className="h-4 w-4 shrink-0 text-[#A13F36]" />
                Menselijk besluit. Kunstmatige intelligentie.
              </div>
              <h2 className="text-[clamp(2.65rem,5vw,5rem)] font-black leading-[.95] tracking-[-.06em]">
                Van vraag naar inzicht.
              </h2>
              <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-[#e1e7ef]">
                Bekijk hoe een onderzoek naar wonen, energie of mobiliteit eruit kan zien.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#werkwijze" className="button-primary bg-[#B8E6CB] text-[#172B50] hover:bg-white">
                  Ontdek onze methode <Arrow className="h-5 w-5" />
                </a>
                <a href="#beginselen" className="button-secondary border-white hover:text-[#10264b]">
                  Lees onze beginselen
                </a>
              </div>
            </div>

            <div className="relative flex min-h-[580px] items-center overflow-hidden bg-[#172B50] px-5 py-16 text-white sm:px-10 lg:min-h-full">
              <div className="absolute -right-28 -top-28 h-80 w-80 rounded-full border-[58px] border-[#3976C6]/20" />
              <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-[#B8E6CB]/10" />
              <div className="relative mx-auto w-full max-w-xl">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-extrabold uppercase tracking-[.16em] text-[#B8E6CB]">
                      Open onderzoeksmodel
                    </p>
                    <p className="mt-1 text-2xl font-black">Effectverkenner</p>
                  </div>
                  <span className="flex items-center gap-2 rounded-full bg-[#B8E6CB] px-3 py-1.5 text-xs font-black text-[#172B50]">
                    <span className="h-2 w-2 rounded-full bg-[#10264b]" />
                    DEMO
                  </span>
                </div>

                <div className="rounded-[1.75rem] border border-white/15 bg-white/[.07] p-5 shadow-2xl backdrop-blur md:p-7">
                  <div className="flex flex-wrap gap-2 pb-2">
                    {topics.map((topic, index) => (
                      <button
                        type="button"
                        key={topic.name}
                        onClick={() => setActiveTopic(index)}
                        aria-pressed={activeTopic === index}
                        className={`min-h-11 rounded-full px-4 py-2 text-sm font-extrabold transition ${
                          activeTopic === index
                            ? "bg-[#B8E6CB] text-[#172B50]"
                            : "bg-white/10 text-white/65 hover:bg-white/15"
                        }`}
                      >
                        {topic.name}
                      </button>
                    ))}
                  </div>
                  <div className="mt-7 grid items-end gap-4 min-[420px]:grid-cols-[1fr_auto]">
                    <div>
                      <p className="text-sm text-white/55">Maatschappelijke haalbaarheid</p>
                      <p className="mt-1 text-6xl font-black tracking-[-.06em]">
                        {topics[activeTopic].score}
                        <span className="text-2xl text-white/40">/100</span>
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#3976C6]/20 p-3 text-right">
                      <p className="text-sm text-[#E4EAF5]">Begrotingseffect</p>
                      <p className="mt-1 text-xl font-black text-[#B8E6CB]">
                        {topics[activeTopic].delta}
                      </p>
                    </div>
                  </div>
                  <div className="mt-7 flex h-32 items-end gap-2 border-b border-white/20 pb-1">
                    {[36, 55, 44, 72, 63, 91, topics[activeTopic].score].map((height, index) => (
                      <div
                        key={`${activeTopic}-${index}`}
                        className={`flex-1 rounded-t-md ${index === 6 ? "bg-[#B8E6CB]" : "bg-[#3976C6]"}`}
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                </div>
                <p className="mt-5 flex items-start gap-3 text-sm leading-relaxed text-white/55">
                  <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-white/25 text-[.65rem]">
                    i
                  </span>
                  Illustratieve weergave. Elk werkelijk VOC-onderzoek publiceert bronnen, aannames,
                  onzekerheden en rekenmodellen.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="kennis" className="bg-[#172B50] px-5 pb-5 sm:px-8 sm:pb-8">
          <div className="relative mx-auto min-h-[440px] max-w-[1060px] overflow-hidden rounded-[1.75rem] bg-[#183761] sm:min-h-[560px]">
            <img
              src="https://images.unsplash.com/photo-1589825743636-cd96373c3319?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=85&w=1800"
              alt="Het Rijksmuseum in Amsterdam op een zonnige dag"
              onError={(event) => { event.currentTarget.style.display = "none"; }}
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,38,75,.88)_0%,rgba(16,38,75,.48)_48%,rgba(16,38,75,.08)_78%)]" />
            <div className="relative flex min-h-[440px] max-w-2xl flex-col justify-end px-7 pt-10 pb-20 text-white sm:min-h-[560px] sm:px-12">
              <p className="eyebrow text-[#B8E6CB]">Gebouwd op kennis</p>
              <h2 className="mt-5 text-4xl font-black leading-[.95] tracking-[-.05em] sm:text-6xl">
                Nederland verdient een bestuur dat verder kijkt.
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">
                We beschermen wat van waarde is en vernieuwen wat beter kan — met open onderzoek,
                een langetermijnvisie en respect voor iedere generatie.
              </p>
              <a
                href={`${import.meta.env.BASE_URL}kenniskaarten.html`}
                className="button-secondary mt-6 border-white text-white hover:text-[#10264b]"
              >
                Bekijk kenniskaarten <Arrow className="size-5" />
              </a>
            </div>
            <a
              href="https://unsplash.com/@frns"
              target="_blank"
              rel="noreferrer"
              className="absolute bottom-4 right-5 rounded-full bg-[#10264b]/65 px-3 py-1.5 text-[.65rem] font-bold text-white/70 backdrop-blur transition hover:text-white"
            >
              Foto: Frans Ruiter / Unsplash
            </a>
          </div>
        </section>

        <section id="beginselen" className="bg-[#172B50] px-5 py-24 text-white sm:px-8 lg:py-32">
          <div className="mx-auto max-w-[1240px]">
            <div className="mb-14 flex flex-col justify-between gap-7 md:flex-row md:items-end">
              <div>
                <p className="eyebrow text-[#B8E6CB]">Waar we voor staan</p>
                <h2 className="mt-4 max-w-3xl text-5xl font-black leading-[.95] tracking-[-.05em] md:text-7xl">
                  Vrij denken. Feitelijk handelen.
                </h2>
              </div>
              <p className="max-w-sm text-lg leading-relaxed text-white/65">
                Technologie is een hulpmiddel. Onze democratische en rechtsstatelijke beginselen
                zijn altijd leidend.
              </p>
            </div>
            <div className="grid gap-5 lg:grid-cols-3">
              {principles.map((item) => (
                <article
                  key={item.number}
                  className="group flex min-h-[390px] flex-col rounded-[1.75rem] bg-[#f5f2e9] p-7 text-[#10264b] transition duration-300 hover:-translate-y-2 md:p-9"
                >
                  <div
                    className={`grid h-14 w-14 place-items-center rounded-full ${item.color} font-black`}
                  >
                    {item.number}
                  </div>
                  <h3 className="mt-10 text-3xl font-black leading-[1.02] tracking-[-.035em]">
                    {item.title}
                  </h3>
                  <p className="mt-5 text-base font-medium leading-relaxed text-[#10264b]/65">
                    {item.text}
                  </p>
                  <a
                    href="#transparantie"
                    className="mt-auto flex items-center gap-2 pt-8 font-extrabold"
                  >
                    Lees de uitwerking{" "}
                    <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="werkwijze" className="px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto max-w-[1240px]">
            <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
              <div>
                <p className="eyebrow text-[#A13F36]">De VOC-methode</p>
                <h2 className="mt-5 text-5xl font-black leading-[.94] tracking-[-.05em] md:text-7xl">
                  AI adviseert.
                  <br />
                  Mensen besluiten.
                </h2>
                <p className="mt-7 max-w-lg text-lg leading-relaxed text-[#10264b]/68">
                  AI kan meer informatie analyseren en scenario’s sneller vergelijken. Maar het
                  maakt geen politieke keuzes. Gekozen mensen blijven verantwoordelijk,
                  aanspreekbaar en controleerbaar.
                </p>
              </div>
              <div className="grid gap-px overflow-hidden rounded-[1.75rem] border border-[#10264b]/15 bg-[#10264b]/15 sm:grid-cols-2">
                {researchSteps.map(([title, text], index) => (
                  <div key={title} className="min-h-56 bg-white p-7 md:p-9">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-black tracking-[.15em] text-[#A13F36]">
                        STAP 0{index + 1}
                      </span>
                      {index < 3 && <Arrow className="h-5 w-5 text-[#10264b]/25" />}
                    </div>
                    <h3 className="mt-8 text-3xl font-black">{title}</h3>
                    <p className="mt-4 leading-relaxed text-[#10264b]/60">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="transparantie" className="bg-[#B8E6CB] px-5 py-24 sm:px-8 lg:py-28">
          <div className="mx-auto max-w-[1240px]">
            <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_.9fr]">
              <div>
                <p className="eyebrow">Geen zwarte doos</p>
                <h2 className="mt-5 max-w-3xl text-5xl font-black leading-[.94] tracking-[-.05em] md:text-7xl">
                  Alles open.
                  <br />
                  Alles controleerbaar.
                </h2>
              </div>
              <div className="grid gap-3">
                {[
                  "Bronnen en datasets zijn openbaar",
                  "Aannames staan zichtbaar bij iedere berekening",
                  "Onzekerheden worden niet weggemoffeld",
                  "Financiële gevolgen zijn vooraf inzichtelijk",
                  "Bestuurders leggen persoonlijk verantwoording af",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-4 rounded-2xl bg-white/65 p-4">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#172B50] text-[#B8E6CB]">
                      <Check className="h-5 w-5" />
                    </span>
                    <span className="font-extrabold">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-16 grid gap-5 border-t-2 border-[#10264b] pt-6 md:grid-cols-3">
              <div>
                <p className="text-3xl font-black">Open onderzoek</p>
                <p className="mt-2 text-[#10264b]/65">Iedereen mag onze conclusies toetsen.</p>
              </div>
              <div>
                <p className="text-3xl font-black">Gezonde financiën</p>
                <p className="mt-2 text-[#10264b]/65">Geen plan zonder eerlijke dekking.</p>
              </div>
              <div>
                <p className="text-3xl font-black">Meetbaar resultaat</p>
                <p className="mt-2 text-[#10264b]/65">Beleid wordt geëvalueerd en bijgestuurd.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="meedenken" className="px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto grid max-w-[1240px] overflow-hidden rounded-[2rem] bg-[#F0E9DD] lg:grid-cols-[.95fr_1.05fr]">
            <div className="p-6 sm:p-8 md:p-12 lg:p-16">
              <p className="eyebrow text-[#A13F36]">Democratie begint dichtbij</p>
              <h2 className="mt-5 text-5xl font-black leading-[.92] tracking-[-.05em] md:text-7xl">
                Jouw straat.
                <br />
                Jouw kennis.
              </h2>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-[#40516B]">
                Een onveilige kruising, leegstaande woningen of een vastgelopen regel? Breng het
                probleem in. Samen maken we het concreet en onderzoekbaar.
              </p>
              <div className="mt-8 flex flex-wrap gap-3 text-sm font-bold">
                {["Lokaal probleem", "Landelijk idee", "Controleverzoek"].map((label) => (
                  <span key={label} className="rounded-full border border-[#172B50]/25 px-4 py-2">
                    {label}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-[#172B50] p-6 text-white sm:p-8 md:p-12 lg:p-16">
              {ideaSubmitted ? (
                <div className="flex h-full min-h-80 flex-col justify-center">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-[#B8E6CB] text-[#172B50]">
                    <Check className="h-7 w-7" />
                  </span>
                  <h3 className="mt-6 text-3xl font-black">Dank voor je inbreng.</h3>
                  <p className="mt-3 max-w-md leading-relaxed text-white/65">
                    Je idee is in deze demo ontvangen. In het werkelijke platform kun je de
                    onderzoeksstatus en publieke reacties blijven volgen.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIdeaSubmitted(false)}
                    className="mt-7 w-fit border-b border-[#B8E6CB] pb-1 font-bold text-[#B8E6CB]"
                  >
                    Nog een onderwerp indienen
                  </button>
                </div>
              ) : (
                <form onSubmit={submitIdea}>
                  <p className="text-sm font-extrabold uppercase tracking-[.15em] text-[#B8E6CB]">
                    Start een onderzoeksvraag
                  </p>
                  <label className="mt-7 block text-sm font-bold">
                    Wat speelt er?
                    <textarea
                      required
                      rows={5}
                      placeholder="Beschrijf het probleem zo concreet mogelijk…"
                      className="mt-2 w-full resize-none rounded-2xl border border-white/20 bg-white/10 p-4 text-white outline-none placeholder:text-white/35 focus:border-[#64d8d4]"
                    />
                  </label>
                  <label className="mt-4 block text-sm font-bold">
                    Plaats of postcode
                    <input
                      required
                      type="text"
                      placeholder="Bijvoorbeeld 3511"
                      className="mt-2 h-14 w-full rounded-full border border-white/20 bg-white/10 px-5 text-white outline-none placeholder:text-white/35 focus:border-[#64d8d4]"
                    />
                  </label>
                  <button
                    type="submit"
                    className="mt-6 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-[#B8E6CB] px-6 font-extrabold text-[#172B50] transition hover:scale-[1.01]"
                  >
                    Dien je vraag in <Arrow className="h-5 w-5" />
                  </button>
                  <p className="mt-4 text-xs leading-relaxed text-white/40">
                    Dit formulier is een ontwerpdemonstratie en slaat geen gegevens op.
                  </p>
                </form>
              )}
            </div>
          </div>
        </section>

        <section id="nieuwsbrief" className="px-5 pb-24 sm:px-8">
          <div className="mx-auto grid max-w-[1240px] gap-8 rounded-[2rem] bg-white p-7 shadow-[0_20px_70px_rgba(16,38,75,.09)] md:grid-cols-[1fr_1.1fr] md:p-12">
            <div>
              <p className="eyebrow text-[#A13F36]">Volg het onderzoek</p>
              <h2 className="mt-3 text-4xl font-black tracking-[-.04em] md:text-5xl">
                Politiek met bronvermelding.
              </h2>
              <p className="mt-4 text-[#10264b]/65">
                Ontvang nieuwe analyses, voorstellen en openbare rekenmodellen in je inbox.
              </p>
            </div>
            {subscribed ? (
              <div className="flex items-center gap-4 rounded-2xl bg-[#B8E6CB]/50 p-6">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#10264b] text-white">
                  <Check className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-lg font-black">Aanmelding getest.</p>
                  <p className="text-sm text-[#10264b]/80">Je e-mailadres is niet opgeslagen of verstuurd.</p>
                </div>
              </div>
            ) : (
              <form
                onSubmit={submitNewsletter}
                className="flex flex-col gap-3 sm:flex-row sm:items-end"
              >
                <label className="flex-1 text-sm font-bold">
                  E-mailadres
                  <input
                    required
                    type="email"
                    placeholder="jij@voorbeeld.nl"
                    className="mt-2 h-14 w-full rounded-full border-2 border-[#10264b]/20 bg-[#f5f2e9] px-5 outline-none transition placeholder:text-[#10264b]/35 focus:border-[#10264b]"
                  />
                </label>
                <button
                  type="submit"
                  className="button-primary h-14 justify-center whitespace-nowrap"
                >
                  Aanmelden <Arrow className="h-5 w-5" />
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <footer className="bg-[#172B50] px-5 py-12 text-white sm:px-8">
        <div className="mx-auto max-w-[1240px]">
          <div className="flex flex-col justify-between gap-10 border-b border-white/15 pb-10 md:flex-row">
            <a href="#" className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-[#B8E6CB] font-black tracking-[-.08em] text-[#172B50]">
                VOC
              </span>
              <span className="text-[.68rem] font-extrabold uppercase leading-[1.25] tracking-[.12em]">
                Verenigd
                <br />
                Onafhankelijk Collectief
              </span>
            </a>
            <div className="grid grid-cols-2 gap-x-12 gap-y-3 text-sm font-bold sm:grid-cols-4">
              <a href="#beginselen">Beginselen</a>
              <a href="#werkwijze">Werkwijze</a>
              <a href="#transparantie">Open data</a>
              <a href="#meedenken">Contact</a>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-3 pt-6 text-xs text-white/45 sm:flex-row">
            <p>© 2025 VOC — Verenigd Onafhankelijk Collectief</p>
            <div className="flex gap-5">
              <a href="#">Privacy</a>
              <a href="#">Toegankelijkheid</a>
              <a href="#">Broncode</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
