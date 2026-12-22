"use client";

import Link from "next/link";
import { Video, Phone, BatteryCharging, Lock, ArrowUpRight, GitFork, Sticker } from "lucide-react";

export type CaseBiteItem = {
  name: string;
  title: string;
  slug: string;
  /** Defaults to the case bite page; set for bites that live at a full case study URL. */
  href?: string;
  passwordProtected?: boolean;
};

type CaseBiteCardProps = {
  item: CaseBiteItem;
};

function CaseBiteIcon({ slug }: { slug: string }) {
  const commonProps = {
    className: "h-4 w-4",
    "aria-hidden": true,
  } as const;

  if (slug === "whatsapp-video-messages") {
    return <Video {...commonProps} />;
  }
  if (slug === "end-call-survey-redesign") {
    return <Phone {...commonProps} />;
  }
  if (slug === "battery-restriction-dialog") {
    return <BatteryCharging {...commonProps} />;
  }
  if (slug === "ai-communications-playbook") {
    return <GitFork {...commonProps} />;
  }
  if (slug === "ai-stickers-whatsapp") {
    return <Sticker {...commonProps} />;
  }
  if (slug === "messenger-e2e-security-checks") {
    return <Lock {...commonProps} />;
  }
  return null;
}

export default function CaseBiteCard({ item }: CaseBiteCardProps) {
  return (
    <Link
      href={item.href ?? `/case-bites/${item.slug}`}
      data-cursor-label="View case bite"
      className="group relative flex flex-col rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-5 md:p-6 transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-900/5 dark:hover:border-emerald-500/30"
    >
      <div className="mb-5 flex items-center justify-between">
        <span className="flex size-10 items-center justify-center rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-400">
          <CaseBiteIcon slug={item.slug} />
        </span>
        <span className="flex items-center gap-2">
          {item.passwordProtected && (
            <span className="flex items-center gap-1 rounded-full border border-zinc-200 dark:border-zinc-700 px-2 py-0.5 text-xs text-zinc-500 dark:text-zinc-400">
              <Lock className="size-3" aria-hidden />
              Protected
            </span>
          )}
          <ArrowUpRight
            className="h-5 w-5 text-zinc-300 dark:text-zinc-600 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-600 dark:group-hover:text-emerald-400"
            aria-hidden
          />
        </span>
      </div>
      <h3 className="font-semibold leading-snug text-zinc-900 dark:text-zinc-50 mb-1">
        {item.name}
      </h3>
      <p className="text-sm text-zinc-500 dark:text-zinc-400">{item.title}</p>
    </Link>
  );
}
