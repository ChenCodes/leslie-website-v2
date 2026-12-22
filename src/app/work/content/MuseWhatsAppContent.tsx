import Image from "next/image";
import {
  ArrowLeftRight,
  ArrowRight,
  CalendarCheck,
  Mail,
  Tag,
  ArrowUpRight,
  Lock,
  ShieldCheck,
  Target,
} from "lucide-react";
import type { CaseStudySection } from "@/app/components/case-study/types";
import {
  CaseStudyHero,
  GoalPanel,
  HeroAccent,
  IconPoints,
  NumberedLabel,
  Screen,
  SectionHeading,
  SplitWithScreen,
  type IconPoint,
} from "@/app/components/case-study/blocks";

export const museWhatsAppSections: CaseStudySection[] = [
  { id: "in-short", title: "In short" },
  { id: "promotional-content", title: "Promotional content strategy" },
  { id: "activation-onboarding", title: "Privacy language that reassures users" },
  { id: "outcomes", title: "Outcomes" },
];

const inShortConstraints = [
  {
    label: "Time",
    text: "About seven business days. The launch came a couple of months earlier than planned.",
  },
  {
    label: "Research",
    text: "No time for extensive UX research or WhatsApp-specific content testing, so we had to be scrappy with what we had.",
  },
  {
    label: "Guidelines",
    text: "No content system or guidelines for writing about Muse yet.",
  },
];

const privacyPoints: IconPoint[] = [
  {
    Icon: Lock,
    label: "Private by default",
    text: "Upfront copy makes clear that chats and contacts stay private.",
    quotes: [
      "Muse cannot read your other WhatsApp chats or see your contacts unless you have taken additional action to share them.",
    ],
  },
  {
    Icon: ArrowLeftRight,
    label: "Honest about account switches",
    text: "When someone connects Muse (named Miffy here) to a different WhatsApp account, the copy says their old messages won't carry over.",
    quotes: ["Your previous messages with Miffy won't appear in the new chat."],
  },
];

function CopyLine({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-4 border-l-2 border-emerald-500 pl-4 font-medium text-zinc-900 dark:text-zinc-100">
      &ldquo;{children}&rdquo;
    </p>
  );
}

/** Wider break between major sections on this page. */
function SectionBreak() {
  return <hr className="my-16 border-zinc-200 dark:border-zinc-800" />;
}

function ExecutionHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="text-lg font-semibold mt-14 mb-4">{children}</h3>;
}

const bannedTerms = ["assistant", "bot", "companion", "copilot"];

/** Facebook feed copy test, ~120K unique users per arm. Same asset and "Try Muse" CTA across arms. */
const copyTestResults = [
  { id: "vv7", title: "Meet Muse, the AI you can customize", angle: "Customization", ctr: 0.593, clicks: 755, users: 127322, tier: 1 },
  { id: "vv2", title: "Meet Muse, your new personal AI agent", angle: "Specific tasks: canceling subscriptions, catching price drops", ctr: 0.59, clicks: 681, users: 115443, tier: 1 },
  { id: "vv1", title: "Meet Muse, your new personal AI agent", angle: "Everyday tasks: reservations, groceries, calendar", ctr: 0.507, clicks: 610, users: 120354, tier: 2 },
  { id: "vv5", title: "Your life, handled", angle: "Abstract headline", ctr: 0.471, clicks: 562, users: 119211, tier: 3 },
  { id: "vv6", title: "Your to-dos, handled", angle: "Abstract headline", ctr: 0.39, clicks: 486, users: 124478, tier: 3 },
  { id: "vv4", title: "Let Muse take things off your plate", angle: "Abstract headline", ctr: 0.288, clicks: 366, users: 127087, tier: 3 },
];

const testPrinciples = [
  {
    area: "Branding",
    finding: "The top three variants all opened with “Meet Muse.” The three abstract headlines finished last.",
    rule: "Every first touch introduces Muse by name with one locked descriptor: “Meet Muse, your personal AI agent.”",
  },
  {
    area: "Value proposition",
    finding: "Same headline, sharper tasks: naming specific chores lifted CTR from 0.507% to 0.590% (p = 0.019).",
    rule: "Lead with the concrete tasks Muse handles, like managing email, booking reservations, and tracking prices.",
  },
  {
    area: "Writing for CTAs and promotions",
    finding: "“Your life, handled” and its siblings promised a feeling. The weakest got about half the top variant's CTR.",
    rule: "Say what people get, not how they'll feel. Start with a verb, name the task, and end on “Try Muse.”",
  },
];

const capabilityRanking = [
  "Managing email and calendar",
  "Booking reservations",
  "Tracking prices and deals",
];

const ctaVariants = ["Try Muse", "Get Muse", "Get started", "Try it"];

function CopySample({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 rounded-lg border-l-2 border-emerald-500 bg-white dark:bg-zinc-950 px-4 py-3 font-medium text-zinc-900 dark:text-zinc-100">
      {children}
    </p>
  );
}

function WinnerBadge({ children = "Winner" }: { children?: React.ReactNode }) {
  return (
    <span className="shrink-0 rounded-full bg-emerald-100 dark:bg-emerald-500/15 px-2 py-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
      {children}
    </span>
  );
}

const tierBar: Record<number, string> = {
  1: "bg-emerald-500",
  2: "bg-emerald-300 dark:bg-emerald-700",
  3: "bg-zinc-300 dark:bg-zinc-700",
};

/** Horizontal CTR bars; widths are relative to the top variant. */
function CopyTestChart() {
  const max = Math.max(...copyTestResults.map((r) => r.ctr));
  return (
    <figure className="mb-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-5">
      <figcaption className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Click-through rate by headline
        </span>
        <span className="text-xs text-zinc-500 dark:text-zinc-400">
          Facebook&apos;s feed · 734K users · 6 variants
        </span>
      </figcaption>
      <ol className="space-y-4">
        {copyTestResults.map((r) => (
          <li key={r.id}>
            <div className="mb-1 flex items-baseline justify-between gap-3 text-sm">
              <span className="min-w-0">
                <span className={r.tier === 3 ? "text-zinc-500 dark:text-zinc-400" : "font-medium text-zinc-900 dark:text-zinc-100"}>
                  &ldquo;{r.title}&rdquo;
                </span>
                <span className="block text-xs text-zinc-500 dark:text-zinc-400">{r.angle}</span>
              </span>
              <span className="shrink-0 text-right tabular-nums">
                <span className="block font-semibold text-zinc-900 dark:text-zinc-100">{r.ctr.toFixed(3)}%</span>
                <span className="block text-xs text-zinc-500 dark:text-zinc-400">
                  {r.clicks} of {r.users.toLocaleString("en-US")} tapped
                </span>
              </span>
            </div>
            <div className="h-2 rounded-full bg-zinc-200/60 dark:bg-zinc-800">
              <div className={`h-2 rounded-full ${tierBar[r.tier]}`} style={{ width: `${(r.ctr / max) * 100}%` }} />
            </div>
          </li>
        ))}
      </ol>
    </figure>
  );
}

const heroTasks = [
  { Icon: Mail, label: "Managing email", className: "left-0 top-6" },
  { Icon: CalendarCheck, label: "Booking reservations", className: "right-0 top-1/2 -translate-y-1/2" },
  { Icon: Tag, label: "Tracking prices", className: "left-4 bottom-4" },
];

function HeroIllustration() {
  return (
    <svg viewBox="0 0 240 200" className="w-full h-auto" aria-hidden>
      {/* Muse bubble */}
      <path
        d="M58 30h62a38 38 0 0 1 0 76H62a38 38 0 0 1-38-38V22z"
        className="fill-emerald-200 dark:fill-emerald-300"
        stroke="#18181b"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="74" cy="66" r="7" fill="none" stroke="#18181b" strokeWidth="3" />
      <circle cx="104" cy="66" r="7" fill="none" stroke="#18181b" strokeWidth="3" />
      {/* Reply bubble */}
      <path
        d="M128 92h56l26-8-10 24v26a38 38 0 0 1-38 38h-34a38 38 0 0 1 0-76z"
        fill="#faf5ec"
        stroke="#18181b"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M118 124h62M118 144h34" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
      {/* Sparkles */}
      <path
        d="M168 14c2 12 6 16 18 18-12 2-16 6-18 18-2-12-6-16-18-18 12-2 16-6 18-18z"
        className="fill-emerald-500"
        stroke="#18181b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M200 48c1 7 4 10 11 11-7 1-10 4-11 11-1-7-4-10-11-11 7-1 10-4 11-11z"
        fill="#ffffff"
        stroke="#18181b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MuseWhatsAppHero() {
  return (
    <CaseStudyHero
      title={
        <>
          Driving <HeroAccent>Muse</HeroAccent> Engagement on WhatsApp
        </>
      }
      subtitle="Data-backed upsells and trust-first onboarding for a personal AI agent."
      illustration={<HeroIllustration />}
      floatingTags={heroTasks}
    />
  );
}

export default function MuseWhatsAppContent() {
  return (
    <article>
      <h2 id="in-short" className="text-xl font-semibold mt-8 mb-4 scroll-mt-28">In short</h2>
      <div className="grid gap-4 sm:grid-cols-2 mb-6">
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
            The context
          </p>
          <p className="text-zinc-700 dark:text-zinc-300">
            A high-stakes launch. Mark Zuckerberg tasked WhatsApp&apos;s Muse
            Tiger Team with driving Muse growth on WhatsApp.
          </p>
        </div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
            My role
          </p>
          <p className="text-zinc-900 dark:text-zinc-100 font-semibold mb-2">Content Design Lead</p>
          <p className="text-zinc-700 dark:text-zinc-300">
            I directed UX and promotional content for the Muse launch across
            five teams in one week.
          </p>
        </div>
        <div className="sm:col-span-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
            The constraints
          </p>
          <ul className="space-y-2 text-zinc-700 dark:text-zinc-300">
            {inShortConstraints.map((item) => (
              <li key={item.label}>
                <strong className="text-zinc-900 dark:text-zinc-100">{item.label}:</strong>{" "}
                {item.text}
              </li>
            ))}
          </ul>
        </div>
        <div className="sm:col-span-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
            The solution
          </p>
          <p className="text-zinc-700 dark:text-zinc-300">
            I codified a scalable writing framework for branding, value
            propositions, education, and CTAs. It reached 4M daily active users,
            with zero missed deadlines.
          </p>
        </div>
      </div>

      <SectionBreak />

      <h2 id="promotional-content" className="text-xl font-semibold mt-8 mb-4 scroll-mt-28">
        Promotional content strategy
      </h2>
      <GoalPanel
        Icon={Target}
        headline={
          <>
            Make Muse&apos;s{" "}
            <span className="text-emerald-700 dark:text-emerald-400">value clear</span>{" "}
            at every entry point.
          </>
        }
      >
        Promote Muse across WhatsApp surfaces, explain what this new kind of
        AI is, and give people a reason to try it.
      </GoalPanel>

      <h3 className="text-lg font-semibold mt-12 mb-3">Starting with data: an early Facebook copy test</h3>
      <p className="text-zinc-600 dark:text-zinc-400 mb-4">
        We had one week to build the promotional strategy, so I needed to
        ground myself in data as soon as possible. I pulled from copy testing
        Facebook had run before WhatsApp launched Muse: six headlines on
        Facebook&apos;s feed. Each variant used the same image and the same
        &ldquo;Try Muse&rdquo; button, so the copy was the only difference.
      </p>
      <CopyTestChart />

      <p className="mt-10 text-zinc-600 dark:text-zinc-400 mb-4">
        I turned the results into three rules for WhatsApp:
      </p>
      <ol className="mb-8 divide-y divide-zinc-200 dark:divide-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-800">
        {testPrinciples.map((p, i) => (
          <li key={p.area} className="grid gap-3 p-5 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                {i + 1}. {p.area}
              </p>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">{p.finding}</p>
            </div>
            <ArrowRight className="hidden size-4 text-emerald-600 dark:text-emerald-400 sm:block" aria-hidden />
            <p className="border-l-2 border-emerald-500 pl-4 text-sm font-medium text-zinc-900 dark:text-zinc-100">
              {p.rule}
            </p>
          </li>
        ))}
      </ol>

      <h3 className="text-lg font-semibold mt-16 mb-4">Aligning on one hero value proposition</h3>
      <div className="mb-4 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border-2 border-emerald-500 bg-white dark:bg-zinc-950 p-5">
          <div className="mb-2 flex items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Task delegation
            </p>
            <WinnerBadge>Hero</WinnerBadge>
          </div>
          <p className="text-3xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">0.590%</p>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">The heart of the product</p>
        </div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-5">
          <div className="mb-2 flex items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Customization
            </p>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">Supporting edge</span>
          </div>
          <p className="text-3xl font-semibold tabular-nums text-zinc-500 dark:text-zinc-400">0.593%</p>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">A nice extra, not the reason to try Muse</p>
        </div>
      </div>
      <p className="text-zinc-600 dark:text-zinc-400 mb-8">
        The two angles tied (p = 0.92). I aligned WhatsApp UX Research,
        content design partners, and leadership on task delegation as the
        hero: it&apos;s the heart of the product and what WhatsApp users want
        from AI. Customization stayed a supporting edge.
      </p>

      <h3 className="text-lg font-semibold mt-16 mb-3">The framework</h3>
      <p className="text-zinc-600 dark:text-zinc-400 mb-4">
        Every promotion was built from four parts, each grounded in brand rules
        or test data:
      </p>
      <ol className="space-y-6 mb-6">
        {/* 1. Header */}
        <li className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-5">
          <NumberedLabel index={1} part="Announcement header" title="Canonical taxonomy" />
          <CopySample>New: Meet Muse, your personal AI agent</CopySample>
          <dl className="grid gap-3 sm:grid-cols-2 text-sm mb-4">
            <div>
              <dt className="text-zinc-500 dark:text-zinc-400 mb-1">Locked brand descriptor</dt>
              <dd className="text-zinc-900 dark:text-zinc-100">&ldquo;Muse, your personal AI agent&rdquo;</dd>
            </div>
            <div>
              <dt className="text-zinc-500 dark:text-zinc-400 mb-1">Tested opener</dt>
              <dd className="text-zinc-900 dark:text-zinc-100">&ldquo;Meet Muse&rdquo; (all top three headlines)</dd>
            </div>
          </dl>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-2">
            Strict guardrails: Muse is always referred to as{" "}
            <strong className="text-zinc-900 dark:text-zinc-100">&ldquo;it,&rdquo;</strong> never as:
          </p>
          <ul className="flex flex-wrap gap-2">
            {bannedTerms.map((term) => (
              <li
                key={term}
                className="rounded-full border border-zinc-300 dark:border-zinc-700 px-3 py-1 text-sm text-zinc-500 dark:text-zinc-400 line-through"
              >
                {term}
              </li>
            ))}
          </ul>
        </li>

        {/* 2. Leading line */}
        <li className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-5">
          <NumberedLabel index={2} part="Leading line" title="Task-delegation hook" />
          <CopySample>Hand off everyday tasks&hellip;</CopySample>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            In the Facebook copy test, the task-delegation headline tied with
            customization and got about twice the clicks of the weakest
            abstract headline. It became the hero.
          </p>
        </li>

        {/* 3. Body copy */}
        <li className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-5">
          <NumberedLabel index={3} part="Body copy" title="Capability hierarchy" />
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-3">
            WhatsApp UX Research pulled from the latest AI research on what
            people want an AI to do for them, then looked for overlaps with
            what Muse does best. These use cases were the result, and body copy
            leads with them in this order:
          </p>
          <ol className="space-y-2 mb-3">
            {capabilityRanking.map((capability, i) => (
              <li
                key={capability}
                className="flex items-center gap-3 rounded-lg bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100"
              >
                <span className="text-xs font-semibold tabular-nums text-zinc-400 dark:text-zinc-500">
                  #{i + 1}
                </span>
                {capability}
              </li>
            ))}
          </ol>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Secondary features were intentionally demoted to keep promotional
            screens high-converting.
          </p>
        </li>

        {/* 4. CTA */}
        <li className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-5">
          <NumberedLabel index={4} part="Primary CTA" title="CTA optimization" />
          <ul className="flex flex-wrap gap-2 mb-3">
            {ctaVariants.map((cta) => (
              <li
                key={cta}
                className={
                  cta === "Try Muse"
                    ? "rounded-full bg-emerald-600 dark:bg-emerald-500 px-3 py-1 text-sm font-medium text-white dark:text-zinc-950"
                    : "rounded-full border border-zinc-300 dark:border-zinc-700 px-3 py-1 text-sm text-zinc-500 dark:text-zinc-400"
                }
              >
                {cta}
              </li>
            ))}
          </ul>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Of four options, I chose{" "}
            <strong className="text-zinc-900 dark:text-zinc-100">&ldquo;Try Muse,&rdquo;</strong>{" "}
            the existing top performer. Data showed it best balanced brand
            clarity and low friction on in-product upsell cards.
          </p>
        </li>
      </ol>

      <ExecutionHeading>In execution: The official WhatsApp chat</ExecutionHeading>
      <SplitWithScreen
        screen={
          <Screen
            src="/work/muse-whatsapp/muse-announcement.jpg"
            alt="Official WhatsApp chat message: New: Meet Muse, your personal AI agent. Hand off everyday tasks like managing your email, booking reservations, and tracking prices right from WhatsApp. Includes a Try Muse button."
            width={1170}
            height={2185}
          />
        }
      >
        <p className="text-zinc-600 dark:text-zinc-400">
          Our first major promotion ran where WhatsApp announces new features.
          People open it on purpose, so a promotion there doesn&apos;t interrupt
          them. It used all four parts of the framework.
        </p>
      </SplitWithScreen>

      <ExecutionHeading>In execution: The Meta AI null state</ExecutionHeading>
      <SplitWithScreen
        screen={
          <Screen
            src="/work/muse-whatsapp/meta-ai-null-state.png"
            alt="Meta AI chat in WhatsApp greeting the user with Good morning, Leslie, above a suggestion that reads Meet Muse, your new AI agent"
            width={1170}
            height={2532}
          />
        }
      >
        <p className="text-zinc-600 dark:text-zinc-400">
          The first screen of a new Meta AI chat reaches people already using
          AI, the audience most curious about one that does more than chat. A
          suggestion chip only fits a few words, so we used a short descriptor
          and let curiosity do the rest.
        </p>
        <CopyLine>Meet Muse, your new AI agent</CopyLine>
      </SplitWithScreen>

      <ExecutionHeading>In execution: The Agents page in Settings</ExecutionHeading>
      <p className="text-zinc-600 dark:text-zinc-400">
        Our global audience likes to understand a feature before trying it, so
        this page explains first: Muse doesn&apos;t just answer questions, it
        handles tasks.
      </p>
      <CopyLine>Hand off tasks like managing emails and booking tables</CopyLine>
      <div className="mt-8 grid grid-cols-2 gap-6 max-w-lg">
        <Screen
          src="/work/muse-whatsapp/settings-agents-entry.png"
          alt="WhatsApp Settings list with an Agents row between Notifications and Storage and data"
          width={1170}
          height={2532}
          caption="Agents in WhatsApp Settings"
        />
        <Screen
          src="/work/muse-whatsapp/agents-page.png"
          alt="WhatsApp Agents page: Chat with your agents directly on WhatsApp, an Add an agent button, and a Miffy agent card with a Reconnect button"
          width={1170}
          height={2532}
          caption="The Agents page"
        />
      </div>

      <ExecutionHeading>In execution: The Meta AI chat banner</ExecutionHeading>
      <p className="text-zinc-600 dark:text-zinc-400">
        The framework in one line: Muse by name, concrete tasks, and &ldquo;Try
        Muse.&rdquo; Adding &ldquo;personal&rdquo; would wrap the title onto a
        second line, so we dropped it here.
      </p>
      <figure className="mt-6 max-w-md">
        <Image
          src="/work/muse-whatsapp/meta-ai-chat-banner.png"
          alt="Banner at the top of the Meta AI chat in WhatsApp: Meet Muse, your new AI agent. Hand off tasks like managing your emails and calendar from WhatsApp. Try Muse."
          width={1179}
          height={400}
          className="rounded-lg border border-zinc-200 dark:border-zinc-800 w-full h-auto"
        />
      </figure>

      <SectionBreak />

      <SectionHeading id="activation-onboarding">Privacy language that reassures users</SectionHeading>
      <GoalPanel
        Icon={ShieldCheck}
        headline={
          <>
            Build{" "}
            <span className="text-emerald-700 dark:text-emerald-400">trust</span>{" "}
            at every step of setting up Muse.
          </>
        }
      >
        WhatsApp users had voiced unease about Muse knowing everything about
        them. I partnered with legal counsel on copy that says exactly what
        Muse can and can&apos;t access.
      </GoalPanel>

      <ExecutionHeading>In execution: Switching Muse to a new WhatsApp account</ExecutionHeading>
      <SplitWithScreen
        screen={
          <Screen
            src="/work/muse-whatsapp/account-switch-sheet.png"
            alt="Bottom sheet titled Chat with Miffy on a new WhatsApp account, explaining the account switch and that Muse cannot read other chats or see contacts, with Continue and Cancel buttons"
            width={1170}
            height={2532}
          />
        }
      >
        <IconPoints points={privacyPoints} />
      </SplitWithScreen>

      <SectionBreak />

      <SectionHeading id="outcomes">Outcomes</SectionHeading>
      <div className="mb-12 rounded-2xl bg-zinc-950 dark:bg-zinc-900 border border-zinc-950 dark:border-zinc-800 p-6 md:p-8 text-white">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-6">
          <ArrowUpRight className="size-4" aria-hidden />
          Muse took off
        </p>
        <p>
          <span className="block text-5xl md:text-6xl font-semibold tracking-tight text-emerald-400">
            4M
          </span>
          <span className="mt-2 block text-lg text-zinc-200">
            people use Muse daily on WhatsApp, just a month and a half after
            launch.
          </span>
        </p>
        <p className="mt-4 text-sm text-zinc-400">
          They signed up through the promotional entry points above and a new
          Muse button in WhatsApp.
        </p>
      </div>

      <h3 className="text-lg font-semibold mb-2">In the field: India</h3>
      <p className="text-zinc-600 dark:text-zinc-400">
        In Meta&apos;s biggest AI and messaging market, our researchers heard
        Muse users call it &ldquo;so useful&rdquo; and say these promotions
        helped them understand right away what it could do.
      </p>
    </article>
  );
}
