import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import CaseStudyLock from "../components/case-study/CaseStudyLock";
import { isCaseStudyLocked } from "@/lib/protectedCaseStudies";
import SlidesApp from "./SlidesApp";
import "./slides.css";

export const metadata: Metadata = {
  title: "Slides · Leslie Lee Chen",
  robots: { index: false, follow: false },
};

/** Unlisted: reachable only at /slides, behind the shared portfolio password. */
export default async function SlidesPage({ searchParams }: { searchParams: Promise<{ deck?: string; s?: string }> }) {
  const q = await searchParams;
  const locked = await isCaseStudyLocked("slides");
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50">
      {/* eslint-disable-next-line @next/next/no-page-custom-font -- fonts only needed on this unlisted page */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Google+Sans:wght@400..700&family=Caveat:wght@500..700&display=swap" precedence="default" />
      <Header />
      <main className="flex-1 pt-24 md:pt-28 px-6 md:px-10 max-w-6xl mx-auto pb-16 w-full">
        {locked ? <CaseStudyLock slug="slides" projectName="Slides" /> : <SlidesApp initialDeck={q.deck} initialSlide={q.s} />}
      </main>
      <Footer />
    </div>
  );
}
