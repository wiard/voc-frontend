import { useState, useSyncExternalStore } from "react";

const MAX_SHARES = 3;
const shareChangeEvent = "voc-knowledge-share-change";
const activeShares = new Set<string>();

const states = [
  { label: "Deel deze kaart", color: "bg-[#174C9B] text-white" },
  { label: "1× gedeeld", color: "bg-[#A52732] text-white" },
  { label: "2× gedeeld", color: "bg-[#F59A3D] text-[#291500]" },
  { label: "Maximum bereikt", color: "bg-[#F5D550] text-[#302500]" },
] as const;

function readShareCount(key: string) {
  try {
    const stored = Number(window.localStorage.getItem(key));
    return Number.isInteger(stored) ? Math.min(MAX_SHARES, Math.max(0, stored)) : 0;
  } catch {
    return null;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(shareChangeEvent, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(shareChangeEvent, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function notify() {
  window.dispatchEvent(new Event(shareChangeEvent));
}

function wasCancelled(error: unknown) {
  return (error instanceof DOMException || error instanceof Error) && error.name === "AbortError";
}

async function shareOrCopy(title: string, cardId: string, permanentUrl?: string) {
  const url = new URL(permanentUrl ?? window.location.href);
  if (!permanentUrl) {
    url.search = "";
    url.hash = encodeURIComponent(cardId);
  }
  const data = { title, url: url.href };

  if (navigator.share && (!navigator.canShare || navigator.canShare(data))) {
    try {
      await navigator.share(data);
      return "Delen bevestigd door je browser.";
    } catch (error) {
      if (wasCancelled(error)) throw error;
    }
  }

  await navigator.clipboard.writeText(data.url);
  return "Kaartlink gekopieerd.";
}

async function registerShare(key: string) {
  const increment = () => {
    const count = readShareCount(key);
    if (count === null) throw new Error("De lokale deelteller is niet toegankelijk.");
    if (count < MAX_SHARES) window.localStorage.setItem(key, String(count + 1));
  };

  if (navigator.locks) await navigator.locks.request(key, increment);
  else increment();
}

export default function CardShareButton({ cardId, title, permanentUrl }: { cardId: string; title: string; permanentUrl?: string }) {
  const key = `voc:knowledge-card:shares:${cardId}`;
  const count = useSyncExternalStore(subscribe, () => readShareCount(key));
  const sharing = useSyncExternalStore(subscribe, () => activeShares.has(key));
  const [feedback, setFeedback] = useState("");
  const state = states[count ?? 0];
  const canShare = count !== null && count < MAX_SHARES && !sharing;

  async function handleShare() {
    const currentCount = readShareCount(key);
    if (currentCount === null || currentCount >= MAX_SHARES || activeShares.has(key)) return;

    activeShares.add(key);
    setFeedback("");
    notify();

    try {
      const confirmation = await shareOrCopy(title, cardId, permanentUrl);
      try {
        await registerShare(key);
        setFeedback(confirmation);
      } catch {
        setFeedback(`${confirmation} De lokale teller kon niet worden opgeslagen.`);
      }
    } catch (error) {
      setFeedback(wasCancelled(error)
        ? "Delen geannuleerd."
        : "De browser kon de kaart niet delen of de link kopiëren.");
    } finally {
      activeShares.delete(key);
      notify();
    }
  }

  return (
    <div>
      <button
        type="button"
        className={`inline-flex min-h-11 max-w-full items-center rounded-xl px-4 py-2 text-left text-sm font-extrabold transition-[filter] enabled:cursor-pointer enabled:hover:brightness-90 ${state.color}`}
        disabled={!canShare}
        aria-busy={sharing}
        aria-describedby="knowledge-share-policy"
        onClick={handleShare}
      >
        {state.label}<span className="sr-only"> · {title}</span>
      </button>
      <p aria-live="polite" className="text-sm leading-snug text-[#4f4f4f] not-empty:mt-2">
        {count === null ? "Deze browser kan de lokale deelteller niet lezen." : feedback}
      </p>
    </div>
  );
}
