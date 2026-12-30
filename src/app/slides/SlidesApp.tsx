"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Expand, NotebookText } from "lucide-react";
import { DECKS } from "./decks";

/** Draws the artwork at the home page card's size, then scales it to fill the space so it matches exactly. */
function Thumb({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(240 / 520);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => setScale(el.clientWidth / 520);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className="relative aspect-video w-full lg:w-[240px] shrink-0 overflow-hidden rounded-xl" aria-hidden>
      <div className="absolute left-0 top-0 h-[292.5px] w-[520px] origin-top-left" style={{ transform: `scale(${scale})` }}>
        {children}
      </div>
    </div>
  );
}

/** Turns **words** into bold text. */
const withBold = (text: string) =>
  text.split("**").map((part, i) => (i % 2 ? <strong key={i} className="font-semibold text-zinc-900 dark:text-zinc-50">{part}</strong> : part));

function SpeakerNotes({ notes }: { notes: string[] }) {
  return (
    <section aria-label="Speaker notes" className="mt-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-5 py-4 text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300">
      <ul className="list-disc space-y-1.5 pl-5 marker:text-zinc-400">
        {notes.map((line) => <li key={line} className="max-w-[80ch]">{withBold(line)}</li>)}
      </ul>
    </section>
  );
}

export default function SlidesApp({ initialDeck, initialSlide }: { initialDeck?: string; initialSlide?: string }) {
  const startDeck = Math.max(0, DECKS.findIndex((x) => x.slug === initialDeck));
  const startSlide = Math.min(DECKS[startDeck].slides.length, Math.max(1, Number(initialSlide) || 1)) - 1;
  const [deckIdx, setDeckIdx] = useState(startDeck);
  const [slideIdx, setSlideIdx] = useState(startSlide);
  const [showNotes, setShowNotes] = useState(false);
  const [box, setBox] = useState({ scale: 0.5, left: 0, top: 0 });
  const outer = useRef<HTMLDivElement>(null);
  const deck = DECKS[deckIdx];
  const slide = deck.slides[slideIdx];
  const last = deck.slides.length - 1;

  // Keep the position in the URL, e.g. /slides?deck=muse&s=3
  useEffect(() => {
    const u = new URL(window.location.href);
    u.searchParams.set("deck", deck.slug);
    u.searchParams.set("s", String(slideIdx + 1));
    window.history.replaceState(null, "", u);
  }, [deck.slug, slideIdx]);

  // Fit the 1920×1080 stage to its container.
  useLayoutEffect(() => {
    const el = outer.current;
    if (!el) return;
    const fit = () => {
      const r = el.getBoundingClientRect();
      const scale = Math.min(r.width / 1920, r.height / 1080);
      setBox({ scale, left: (r.width - 1920 * scale) / 2, top: (r.height - 1080 * scale) / 2 });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const go = useCallback((n: number) => setSlideIdx((i) => Math.max(0, Math.min(last, i + n))), [last]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === "INPUT") return;
      if (["ArrowRight", "PageDown", " "].includes(e.key)) { e.preventDefault(); go(1); }
      if (["ArrowLeft", "PageUp"].includes(e.key)) { e.preventDefault(); go(-1); }
      if (e.key === "Home") setSlideIdx(0);
      if (e.key === "End") setSlideIdx(last);
      if (e.key.toLowerCase() === "f") outer.current?.requestFullscreen?.();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, last]);

  const pickDeck = (i: number) => { setDeckIdx(i); setSlideIdx(0); };

  return (
    <div className="sd">
      <div className="mb-8">
        <p className="mb-3 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
          <span className="h-px w-8 bg-emerald-500" aria-hidden />
          Presentation decks
        </p>
        <h1 className="font-[family-name:var(--font-instrument-serif)] text-4xl md:text-5xl leading-none tracking-tight">Slides</h1>
        <p className="mt-3 text-zinc-500 dark:text-zinc-400">From the problem to the results.</p>
      </div>

      <div role="tablist" aria-label="Decks" className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
        {DECKS.map((dk, i) => (
          <button
            key={dk.slug}
            role="tab"
            aria-selected={i === deckIdx}
            onClick={() => pickDeck(i)}
            className={`group flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-5 text-left rounded-2xl border p-3 transition-colors ${i === deckIdx ? "border-zinc-900 dark:border-zinc-100 bg-zinc-50 dark:bg-zinc-900" : "border-zinc-200 dark:border-zinc-800 hover:border-zinc-400"}`}
          >
            <Thumb>{dk.preview}</Thumb>
            <div>
              <span className="block font-medium leading-snug">{dk.title}</span>
              <span className="block text-sm text-zinc-500 dark:text-zinc-400 mt-1">{dk.slides.length} slides · {dk.blurb}</span>
            </div>
          </button>
        ))}
      </div>

      <div ref={outer} className="stage-outer" aria-roledescription="slide deck" aria-label={deck.title}>
        <div className="stage" style={{ transform: `scale(${box.scale})`, left: box.left, top: box.top }}>
          <section key={`${deck.slug}-${slide.id}`} className={`slide ${slide.tone ?? ""}`} aria-label={`Slide ${slideIdx + 1} of ${last + 1}`}>
            {slide.content}
          </section>
        </div>
        <button aria-label="Previous slide" onClick={() => go(-1)} disabled={slideIdx === 0} className="absolute left-0 top-0 h-full w-[18%] cursor-w-resize opacity-0" />
        <button aria-label="Next slide" onClick={() => go(1)} disabled={slideIdx === last} className="absolute right-0 top-0 h-full w-[18%] cursor-e-resize opacity-0" />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button onClick={() => go(-1)} disabled={slideIdx === 0} className="inline-flex items-center gap-1 rounded-full border border-zinc-200 dark:border-zinc-800 px-4 py-2 text-sm disabled:opacity-40">
          <ChevronLeft className="size-4" aria-hidden /> Back
        </button>
        <span className="text-sm tabular-nums text-zinc-500 dark:text-zinc-400" aria-live="polite">{slideIdx + 1} / {last + 1}</span>
        <button onClick={() => go(1)} disabled={slideIdx === last} className="inline-flex items-center gap-1 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 px-4 py-2 text-sm disabled:opacity-40">
          Next <ChevronRight className="size-4" aria-hidden />
        </button>
        <div className="flex gap-1.5 mx-2" aria-hidden>
          {deck.slides.map((s, i) => (
            <button key={s.id} tabIndex={-1} onClick={() => setSlideIdx(i)} className={`h-2 rounded-full transition-all ${i === slideIdx ? "w-6 bg-zinc-900 dark:bg-zinc-100" : "w-2 bg-zinc-300 dark:bg-zinc-700"}`} />
          ))}
        </div>
        <div className="ml-auto flex gap-2">
          <button onClick={() => setShowNotes((v) => !v)} aria-pressed={showNotes} className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 dark:border-zinc-800 px-4 py-2 text-sm">
            <NotebookText className="size-4" aria-hidden /> Speaker notes
          </button>
          <button onClick={() => outer.current?.requestFullscreen?.()} className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 dark:border-zinc-800 px-4 py-2 text-sm">
            <Expand className="size-4" aria-hidden /> Present
          </button>
        </div>
      </div>
      {showNotes && (
        <SpeakerNotes notes={slide.notes} />
      )}
      <p className="mt-3 text-xs text-zinc-400">Arrow keys move between slides. Press F to present full screen.</p>
    </div>
  );
}
