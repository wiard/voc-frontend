import { STEPHAN_ACCOUNT, STEPHAN_NAME, STEPHAN_PROFILE_URL } from "./stephan-import";

const logos = import.meta.glob<string>("../assets/stephan-profiel.{png,jpg,jpeg,webp,avif}", {
  eager: true,
  query: "?url",
  import: "default",
});

export const stephanProfile = {
  name: STEPHAN_NAME,
  handle: `@${STEPHAN_ACCOUNT}`,
  url: STEPHAN_PROFILE_URL,
  logo: Object.values(logos)[0],
  logoDescription: "Meisje met de Nederlandse vlag en de tekst ‘Bescherm mijn toekomst’",
};
