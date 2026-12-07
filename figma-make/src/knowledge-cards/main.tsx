import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import KnowledgeCards from "./KnowledgeCards";
import { fictionalKnowledgeCards } from "./data/fictional-posts";
import approvedPosts from "./data/stephan-approved.json";
import { approvedStephanCard } from "./stephan-import";
import "../index.css";

const cards = [...approvedPosts.map(approvedStephanCard), ...fictionalKnowledgeCards];

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <KnowledgeCards cards={cards} />
  </StrictMode>,
);
