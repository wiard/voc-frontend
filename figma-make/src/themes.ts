export const themes = [
  ["Vrijheid", "Meer persoonlijke ruimte en eigen regie.", "M3 12c5 1 8 0 10-4 2-5 5-5 6-2l2 1-3 2c-1 7-6 11-13 10l3-4Z", "#beginselen"],
  ["Bestuur", "Transparant, controleerbaar en dienend.", "M2 9l10-6 10 6H2Zm2 12h16M6 9v12m6-12v12m6-12v12", "#transparantie"],
  ["Financiën", "Verantwoord, eerlijk en toekomstbestendig.", "M10 7c0-4 11-4 11 0s-11 4-11 0Zm11 0v8c0 2-4 3-7 2m7-6c0 2-4 3-7 2M3 14c0-4 11-4 11 0S3 18 3 14Zm0 0v5c0 4 11 4 11 0v-5", "#transparantie"],
  ["Onderwijs", "Kennis, karakter en kritisch denken.", "m2 9 10-5 10 5-10 5-10-5Zm4 2v6c3 3 9 3 12 0v-6m4-2v7", "#werkwijze"],
  ["Cultuur", "Onze waarden en gedeelde geschiedenis.", "M3 5l8-2 2 6c1 4-1 7-4 8-4 0-6-3-6-7V5Zm5 6h1m5-3 7 2-1 6c-1 4-4 6-7 5l-2-2m4-4h2", "#kennis"],
  ["Veiligheid", "Een veilige samenleving als fundament.", "m12 3 8 4v5c0 4-4 8-8 10-4-2-8-6-8-10V7l8-4Z", "#meedenken"],
  ["Internationaal", "Zelfstandig, realistisch en in Nederlands belang.", "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2c5 5 5 15 0 20-5-5-5-15 0-20Z", "#beginselen"],
  ["Samenleving", "Verbonden, weerbaar en verantwoordelijk.", "M15 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM7 21v-4a5 5 0 0 1 10 0v4M2 20v-3a4 4 0 0 1 4-4m16 7v-3a4 4 0 0 0-4-4", "#meedenken"],
] as const;

export type Theme = (typeof themes)[number][0];
