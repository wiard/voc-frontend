const historicalFragments = new Set([
  "experiment",
  "republiek-ai",
  "onderzoek-het-zelf",
  "van-twee-initiatiefnemers-naar-een-politieke-organisatie",
  "de-drie-pijlers-van-voc",
  "onze-politieke-grondslag",
  "bronnen",
]);

const previousHomeFragments = new Set([
  "ai-experiment",
  "bronregister",
  "historische-dossiers",
  "inhoud",
  "kennisbank",
  "laboratorium",
  "voorstellen",
]);

function restorePreviousFragment() {
  const { hash, search } = window.location;
  const fragment = hash.slice(1);
  if (historicalFragments.has(fragment)) {
    window.location.replace(`/over-voc.html${search}${hash}`);
  } else if (previousHomeFragments.has(fragment)) {
    window.location.replace(`/vorige-homepage.html${search}${hash}`);
  }
}

restorePreviousFragment();
window.addEventListener("hashchange", restorePreviousFragment);
