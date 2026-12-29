import Image from "next/image";
import {
  Eye,
  KeyRound,
  Lightbulb,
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

const centralFlow = [
  {
    src: "/work/muse-whatsapp/central-signup-meta-account.jpg",
    alt: "Muse sign-up sheet: Muse, AI that gets it done for you on WhatsApp, with a Join with Meta Account button",
    caption: "Sign up with a Meta account.",
  },
  {
    src: "/work/muse-whatsapp/central-signup-education.jpg",
    alt: "Muse screen titled A few things to know: Can take actions for you, Works around the clock, Stay in control, with terms and a Continue button",
    caption: "See user education, privacy, and legal terms.",
  },
  {
    src: "/work/muse-whatsapp/central-signup-chat.jpg",
    alt: "WhatsApp chat with a Muse named Mochi greeting the user: I can now chat with you here on WhatsApp",
    caption: "Land in the chat with Muse.",
  },
];

const inShortConstraints = [
  {
    label: "7 business days",
    text: "The launch moved up a couple of months, leaving 7 business days to deliver.",
  },
  {
    label: "No WhatsApp data",
    text: "No time for new UX research or WhatsApp-specific content testing.",
  },
  {
    label: "No playbook",
    text: "No content system or guidelines for writing about Muse.",
  },
];

const privacyFears = [
  "Can Muse or Meta read my existing chats and contacts through this connection?",
  "What information does Meta receive?",
  "Is it safe to share sensitive details, like my email or reservations, with Muse?",
];

const connectPoints: IconPoint[] = [
  {
    Icon: Lock,
    label: "Chats and contacts stay private",
    text: "Reassures people they can safely bring an existing Muse account to WhatsApp.",
    quotes: ["Yuki can't see your other WhatsApp chats or contacts unless you've taken action to share them."],
  },
  {
    Icon: Eye,
    label: "Clear about what Meta receives",
    text: "Account, subscription, device, and chat activity data are named upfront, with a Learn more link, so people know what's shared before trusting Muse with sensitive tasks.",
  },
  {
    Icon: KeyRound,
    label: "Keep your link private",
    text: "The footnote warns that the Connect link controls the agent, so no one else can take over someone's Muse.",
    quotes: ["Don't share the link with anybody."],
  },
];

const privacyPoints: IconPoint[] = [
  {
    Icon: Lock,
    label: "The same privacy promise",
    text: "The switch restates the privacy promise people saw when they first connected.",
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

/** Wider break between major sections on this page. */
function SectionBreak() {
  return <hr className="my-16 border-zinc-200 dark:border-zinc-800" />;
}

const executionSurfaces = [
  { label: "Official WhatsApp chat", href: "#exec-official-chat", src: "/work/muse-whatsapp/muse-announcement.jpg", width: 1170, height: 2185, fit: "object-cover object-bottom" },
  { label: "Meta AI null state", href: "#exec-null-state", src: "/work/muse-whatsapp/meta-ai-null-state.png", width: 1170, height: 2532, fit: "object-cover object-top" },
  { label: "Agents page", href: "#exec-agents-page", src: "/work/muse-whatsapp/agents-page.png", width: 1170, height: 2532, fit: "object-cover object-top" },
  { label: "Meta AI chat banner", href: "#exec-chat-banner", src: "/work/muse-whatsapp/meta-ai-chat-banner.png", width: 1179, height: 400, fit: "banner" },
  { label: "WhatsApp channel", href: "#exec-channel", src: "/work/muse-whatsapp/muse-channel-promo.jpg", width: 580, height: 1280, fit: "object-cover object-bottom" },
];

/** Big header that opens the execution sections, with a jump-link strip of each surface. */
function ExecutionBanner() {
  return (
    <section
      className="overflow-hidden rounded-3xl border border-emerald-100 dark:border-emerald-500/20 bg-linear-to-br from-emerald-50 via-white to-emerald-100/60 dark:from-emerald-500/15 dark:via-zinc-950 dark:to-zinc-900 p-6 md:p-8"
      style={{ marginTop: "5rem" }}
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
        After · In execution
      </p>
      <h3 className="mt-2 text-3xl md:text-4xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
        One framework, five surfaces
      </h3>
      <p className="mt-3 max-w-lg text-zinc-600 dark:text-zinc-400">
        Here&apos;s how the copy came together everywhere people first met Muse
        on WhatsApp.
      </p>
      <ol className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-5">
        {executionSurfaces.map((surface, i) => (
          <li key={surface.label}>
            <a href={surface.href} className="group block">
              <div
                className="overflow-hidden rounded-xl bg-zinc-900 shadow-lg shadow-emerald-950/10 ring-1 ring-black/5 dark:ring-white/10 transition-transform duration-300 group-hover:-translate-y-1"
                style={{ aspectRatio: "3 / 4" }}
              >
                {surface.fit === "banner" ? (
                  /* The banner on an otherwise empty Meta AI chat screen */
                  <div style={{ position: "relative", width: "100%", height: "100%", background: "#0b0d0c" }}>
                    <Image
                      src={surface.src}
                      alt=""
                      width={surface.width}
                      height={surface.height}
                      style={{ display: "block", width: "100%", height: "auto" }}
                    />
                    <div
                      aria-hidden
                      style={{
                        position: "absolute",
                        left: "6%",
                        right: "6%",
                        bottom: "5%",
                        height: "9%",
                        borderRadius: "9999px",
                        background: "#1f2321",
                      }}
                    />
                  </div>
                ) : (
                  <Image
                    src={surface.src}
                    alt=""
                    width={surface.width}
                    height={surface.height}
                    className={surface.fit}
                    style={{ width: "100%", height: "100%" }}
                  />
                )}
              </div>
              <p
                className="flex items-start text-sm font-medium leading-snug text-zinc-900 dark:text-zinc-100"
                style={{ marginTop: "0.75rem", gap: "0.5rem" }}
              >
                <span
                  className="flex shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-semibold tabular-nums text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400"
                  style={{ width: "1.25rem", height: "1.25rem" }}
                >
                  {i + 1}
                </span>
                <span>{surface.label}</span>
              </p>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Which parts of the framework a screen uses, with the exact copy. */
function FrameworkInAction({ items }: { items: { part: string; copy: string; note?: string }[] }) {
  return (
    <div style={{ marginTop: "1.5rem" }}>
      <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
        Framework in action
      </p>
      <ul style={{ marginTop: "0.75rem" }} className="space-y-3">
        {items.map((item) => (
          <li key={item.part} className="flex text-sm" style={{ gap: "0.75rem" }}>
            <span
              className="shrink-0 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
              style={{ width: "5.5rem", paddingTop: "0.125rem" }}
            >
              {item.part}
            </span>
            <span className="min-w-0">
              <span className="font-medium text-zinc-900 dark:text-zinc-100">&ldquo;{item.copy}&rdquo;</span>
              {item.note && <span className="text-zinc-500 dark:text-zinc-400"> &middot; {item.note}</span>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ExecutionHeading({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h3 id={id} className="text-lg font-semibold mb-4 scroll-mt-28" style={{ marginTop: "3.5rem" }}>
      {children}
    </h3>
  );
}

/** Facebook feed copy test, ~120K unique users per arm. Same asset and "Try Muse" CTA across arms. */
const copyTestResults = [
  { id: "vv7", title: "Meet Muse, the AI you can customize", angle: "Customization: name it, design its avatar", ctr: 0.593, clicks: 755, users: 127322, tier: 1 },
  { id: "vv2", title: "Meet Muse, your new personal AI agent", angle: "Specific tasks: canceling subscriptions, catching price drops", ctr: 0.59, clicks: 681, users: 115443, tier: 1 },
  { id: "vv1", title: "Meet Muse, your new personal AI agent", angle: "Everyday tasks: reservations, groceries, calendar", ctr: 0.507, clicks: 610, users: 120354, tier: 2 },
  { id: "vv5", title: "Your life, handled", angle: "Abstract headline · body: “Meet Muse” + everyday tasks", ctr: 0.471, clicks: 562, users: 119211, tier: 3 },
  { id: "vv6", title: "Your to-dos, handled", angle: "Abstract headline · body: “Meet Muse” + everyday tasks", ctr: 0.39, clicks: 486, users: 124478, tier: 3 },
  { id: "vv4", title: "Let Muse take things off your plate", angle: "Abstract headline · body: everyday tasks", ctr: 0.288, clicks: 366, users: 127087, tier: 3 },
];

const testPrinciples = [
  {
    area: "Branding",
    finding: "The top three variants all opened with “Meet Muse.” The three abstract headlines finished last.",
    rule: "Open with “Meet Muse.”",
  },
  {
    area: "Value proposition",
    finding: "Same headline, sharper tasks: naming specific chores lifted taps from 51 to 59 per 10,000 people (p = 0.019).",
    rule: "Name specific tasks, not generic ones.",
  },
  {
    area: "Writing for CTAs and promotions",
    finding: "“Your life, handled” and its siblings promised a feeling. The weakest got about half the taps of the top headline.",
    rule: "Promise outcomes, not feelings.",
  },
];

const contentPrinciples = [
  {
    title: "Specificity wins, whether it's tasks or features.",
    text: "The two winners took different angles but both named concrete things people can do, like \u201ccanceling subscriptions\u201d and \u201cdesign its avatar.\u201d",
  },
  {
    title: "Name the product in the headline.",
    text: "A name gives people something to recognize. On a discovery surface, they need to know what they're tapping into.",
  },
  {
    title: "Abstract, aspirational positioning underperforms.",
    text: "\u201cYour life, handled,\u201d \u201cYour to-dos, handled,\u201d and \u201cLet Muse take things off your plate\u201d finished in the bottom three. When people have no relationship with Muse yet, concrete specifics beat emotional promises.",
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

/** Taps per 10,000 people who saw each headline (CTR × 10,000), drawn as a lollipop chart. */
function CopyTestChart() {
  const per10k = (ctr: number) => Math.round(ctr * 100);
  const max = 60;
  return (
    <figure className="mb-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-5">
      <figcaption className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Taps per 10,000 people who saw each headline
        </span>
        <span className="text-xs text-zinc-500 dark:text-zinc-400">
          Facebook&apos;s feed · 734K people
        </span>
      </figcaption>
      <ol className="space-y-5">
        {copyTestResults.map((r) => {
          const value = per10k(r.ctr);
          const strong = r.tier !== 3;
          return (
            <li key={r.id}>
              <p className={`text-sm ${strong ? "font-medium text-zinc-900 dark:text-zinc-100" : "text-zinc-500 dark:text-zinc-400"}`}>
                &ldquo;{r.title}&rdquo;
                <span className="ml-2 text-xs font-normal text-zinc-500 dark:text-zinc-400">{r.angle}</span>
              </p>
              <div className="relative mt-2 h-8">
                <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-zinc-200 dark:bg-zinc-800" aria-hidden />
                <span
                  className={`absolute left-0 top-1/2 h-0.5 -translate-y-1/2 ${tierBar[r.tier]}`}
                  style={{ width: `calc(${(value / max) * 100}% - 1rem)` }}
                  aria-hidden
                />
                <span
                  className={`absolute top-1/2 flex size-8 -translate-x-full -translate-y-1/2 items-center justify-center rounded-full text-sm font-semibold tabular-nums ${
                    strong
                      ? "bg-emerald-500 text-white dark:text-zinc-950"
                      : "bg-zinc-300 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-200"
                  }`}
                  style={{ left: `${(value / max) * 100}%` }}
                >
                  {value}
                </span>
              </div>
            </li>
          );
        })}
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
      <div className="grid sm:grid-cols-2" style={{ gap: "1.25rem" }}>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
            The context
          </p>
          <p className="text-zinc-700 dark:text-zinc-300">
            Mark Zuckerberg wanted WhatsApp to roll out new entry points to
            Muse and get people engaging with it from day one.
          </p>
        </div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
            My role
          </p>
          <p className="text-zinc-900 dark:text-zinc-100 font-semibold mb-2">Content Design Lead</p>
          <p className="text-zinc-700 dark:text-zinc-300">
            I directed UX and promotional content for the Muse launch across
            five teams, including privacy, chat, and PSAs.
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
            propositions, education, and CTAs, so five teams could ship
            consistent copy fast, with zero missed deadlines.
          </p>
        </div>
        <div className="sm:col-span-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-3">
            Key impact
          </p>
          <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {[
              { value: "0 → 4M", label: "daily active users on WhatsApp in 1.5 months, ~5× faster than planned" },
            ].map((stat) => (
              <div key={stat.value}>
                <p className="text-3xl font-semibold tracking-tight text-emerald-700 dark:text-emerald-400">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">{stat.label}</p>
              </div>
            ))}
          </div>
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

      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400" style={{ marginTop: "4rem" }}>
        Before
      </p>
      <h3 className="text-lg font-semibold mt-1 mb-3">Where we started: The Muse app&apos;s sign-up flow</h3>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        The Muse Central team built this flow for the Muse app. None of it had
        come to WhatsApp yet.
      </p>
      <div className="grid grid-cols-3 gap-3 sm:gap-6">
        {centralFlow.map((step, i) => (
          <figure key={step.src}>
            <div
              className="overflow-hidden ring-1 ring-zinc-200 dark:ring-zinc-800"
              style={{ borderRadius: "11% / 5%" }}
            >
              <Image src={step.src} alt={step.alt} width={576} height={1280} style={{ width: "100%", height: "auto" }} />
            </div>
            <figcaption className="text-xs text-zinc-500 dark:text-zinc-400" style={{ marginTop: "0.5rem" }}>
              <span className="font-semibold text-zinc-700 dark:text-zinc-300">{i + 1}.</span> {step.caption}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-[1fr_auto_1fr] items-stretch" style={{ marginTop: "2rem" }}>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">Muse app</p>
          <p className="mt-2 text-2xl font-semibold text-zinc-900 dark:text-zinc-100">1 full screen</p>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">per step, with room to explain, educate, and get consent</p>
        </div>
        <div className="hidden sm:flex items-center text-emerald-600 dark:text-emerald-400">
          <ArrowRight className="size-5" aria-hidden />
        </div>
        <div className="rounded-xl border-2 border-emerald-500 bg-white dark:bg-zinc-950 p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">WhatsApp</p>
          <p className="mt-2 text-2xl font-semibold text-zinc-900 dark:text-zinc-100">Various small upsells</p>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            in chat connector pages and other surfaces, with a fraction of the
            space
          </p>
        </div>
      </div>
      <p className="text-zinc-600 dark:text-zinc-400" style={{ marginTop: "1.5rem" }}>
        Each entry point needed one impactful statement. We also elevated
        WhatsApp-friendly use cases, since our users had their own sense of
        what AI is most useful for. The after is below.
      </p>

      <h3 className="text-lg font-semibold mb-3" style={{ marginTop: "4rem" }}>Starting with data: An early Facebook copy test</h3>
      <p className="text-zinc-600 dark:text-zinc-400 mb-4">
        With 7 business days to build the strategy, I needed data fast. Facebook had
        already tested six Muse headlines in its feed, with the same image and
        &ldquo;Try Muse&rdquo; button on each. Only the copy changed.
      </p>
      <CopyTestChart />

      <p className="mt-10 text-zinc-600 dark:text-zinc-400 mb-4">
        I turned the results into three quick insights:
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

      <h3 className="text-lg font-semibold mb-3" style={{ marginTop: "4rem" }}>Muse content principles</h3>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        Those quick insights became three content principles for all Muse
        copy:
      </p>
      <ol className="space-y-6">
        {contentPrinciples.map((item, i) => (
          <li key={item.title} className="flex gap-4">
            <span className="w-5 shrink-0 text-sm font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
              {i + 1}
            </span>
            <div>
              <p className="font-semibold text-zinc-900 dark:text-zinc-100">{item.title}</p>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{item.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-10">
        <GoalPanel
          Icon={Lightbulb}
          eyebrow="The takeaway"
          headline={
            <>
              Telling people exactly{" "}
              <span className="text-emerald-700 dark:text-emerald-400">what they&apos;ll get</span>{" "}
              beats telling them how they&apos;ll feel.
            </>
          }
        />
      </div>

      <h3 className="text-lg font-semibold mb-4" style={{ marginTop: "4rem" }}>Aligning on one hero value proposition</h3>
      <div className="mb-4 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border-2 border-emerald-500 bg-white dark:bg-zinc-950 p-5">
          <div className="mb-2 flex items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Task delegation
            </p>
            <WinnerBadge>Hero</WinnerBadge>
          </div>
          <p className="text-3xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
            59 <span className="text-base font-normal text-zinc-500 dark:text-zinc-400">per 10K</span>
          </p>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">The heart of the product</p>
        </div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-5">
          <div className="mb-2 flex items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Customization
            </p>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">Supporting edge</span>
          </div>
          <p className="text-3xl font-semibold tabular-nums text-zinc-500 dark:text-zinc-400">
            59 <span className="text-base font-normal">per 10K</span>
          </p>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">A nice extra, not the reason to try Muse</p>
        </div>
      </div>
      <p className="text-zinc-600 dark:text-zinc-400 mb-8">
        The two angles tied (p = 0.92). I aligned WhatsApp UX Research,
        content design partners, and leadership on task delegation as the
        hero: it&apos;s the heart of the product and what WhatsApp users want
        from AI. Customization stayed a supporting edge.
      </p>

      <h3 className="text-lg font-semibold mb-3" style={{ marginTop: "4rem" }}>The framework</h3>
      <p className="text-zinc-600 dark:text-zinc-400 mb-4">
        Each promotion drew from the same four parts, using as many as its
        space allowed:
      </p>
      <ol className="space-y-6 mb-6">
        {/* 1. Header */}
        <li className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-5">
          <NumberedLabel index={1} part="Announcement header" title="Canonical taxonomy" />
          <CopySample>New: Meet Muse, your personal AI agent</CopySample>
          <dl className="grid gap-3 sm:grid-cols-2 text-sm">
            <div>
              <dt className="text-zinc-500 dark:text-zinc-400 mb-1">Locked brand descriptor</dt>
              <dd className="text-zinc-900 dark:text-zinc-100">&ldquo;Muse, your personal AI agent&rdquo;</dd>
            </div>
            <div>
              <dt className="text-zinc-500 dark:text-zinc-400 mb-1">Tested opener</dt>
              <dd className="text-zinc-900 dark:text-zinc-100">&ldquo;Meet Muse&rdquo; (all top three headlines)</dd>
            </div>
          </dl>
        </li>

        {/* 2. Leading line */}
        <li className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-5">
          <NumberedLabel index={2} part="Leading line" title="Task-delegation hook" />
          <CopySample>Hand off everyday tasks&hellip;</CopySample>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            In the Facebook copy test, the task-delegation headline tied with
            customization and got about twice the taps of the weakest abstract
            headline. It became the hero.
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
          <ol className="space-y-2 text-sm text-zinc-900 dark:text-zinc-100" style={{ marginBottom: "1rem" }}>
            {capabilityRanking.map((capability, i) => (
              <li key={capability} className="flex" style={{ gap: "0.75rem" }}>
                <span className="font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
                  {i + 1}
                </span>
                {capability}
              </li>
            ))}
          </ol>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Secondary features were left out to keep promotions focused.
          </p>
        </li>

        {/* 4. CTA */}
        <li className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-5">
          <NumberedLabel index={4} part="Primary CTA" title="One clear action" />
          <p className="text-sm text-zinc-500 dark:text-zinc-400" style={{ marginBottom: "0.75rem" }}>
            Options:{" "}
            {ctaVariants.map((cta, i) => (
              <span key={cta}>
                {i > 0 && " · "}
                <span className={cta === "Try Muse" ? "font-semibold text-emerald-700 dark:text-emerald-400" : undefined}>
                  {cta}
                </span>
              </span>
            ))}
          </p>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Of four options, we chose{" "}
            <strong className="text-zinc-900 dark:text-zinc-100">&ldquo;Try Muse.&rdquo;</strong>{" "}
            A fast huddle with content designers across Meta&apos;s family of
            apps landed on it as the best balance of brand clarity, simplicity,
            and an action-oriented tone.
          </p>
        </li>
      </ol>

      <ExecutionBanner />

      <ExecutionHeading id="exec-official-chat">1. The official WhatsApp chat</ExecutionHeading>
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
          Our first major promotion ran in the official WhatsApp chat, where we
          post PSAs about new features. It&apos;s a high-intent space: people
          open it on purpose to learn what&apos;s new. The message used every
          part of the framework.
        </p>
        <FrameworkInAction
          items={[
            { part: "Header", copy: "Meet Muse, your personal AI agent" },
            { part: "Value prop", copy: "Hand off everyday tasks" },
            { part: "Use cases", copy: "Managing your email, booking reservations, tracking prices", note: "validated by UX research" },
            { part: "CTA", copy: "Try Muse" },
          ]}
        />
      </SplitWithScreen>

      <ExecutionHeading id="exec-null-state">2. The Meta AI null state</ExecutionHeading>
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
        <FrameworkInAction
          items={[
            { part: "Branding", copy: "Meet Muse", note: "the tested opener" },
            { part: "Descriptor", copy: "your new AI agent", note: "the locked descriptor, adapted to fit a chip" },
          ]}
        />
      </SplitWithScreen>

      <ExecutionHeading id="exec-agents-page">3. The Agents page in Settings</ExecutionHeading>
      <p className="text-zinc-600 dark:text-zinc-400">
        Our global audience likes to understand a feature before trying it, so
        this page explains what Muse does once you connect it: it handles
        tasks, not just questions.
      </p>
      <FrameworkInAction
        items={[
          { part: "Value prop", copy: "Hand off tasks" },
          { part: "Use cases", copy: "Managing emails and booking tables", note: "top validated use cases for WhatsApp" },
        ]}
      />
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

      <ExecutionHeading id="exec-chat-banner">4. The Meta AI chat banner</ExecutionHeading>
      <p className="text-zinc-600 dark:text-zinc-400">
        The whole framework in one banner.
      </p>
      <FrameworkInAction
        items={[
          { part: "Header", copy: "Meet Muse, your new AI agent", note: "dropped \u201cpersonal\u201d so the title fits on one line" },
          { part: "Value prop", copy: "Hand off tasks" },
          { part: "Use cases", copy: "Managing your emails and calendar", note: "a validated WhatsApp use case" },
          { part: "CTA", copy: "Try Muse" },
        ]}
      />
      <figure className="mt-6 max-w-md">
        <Image
          src="/work/muse-whatsapp/meta-ai-chat-banner.png"
          alt="Banner at the top of the Meta AI chat in WhatsApp: Meet Muse, your new AI agent. Hand off tasks like managing your emails and calendar from WhatsApp. Try Muse."
          width={1179}
          height={400}
          className="rounded-lg border border-zinc-200 dark:border-zinc-800 w-full h-auto"
        />
      </figure>

      <ExecutionHeading id="exec-channel">5. The WhatsApp channel</ExecutionHeading>
      <SplitWithScreen
        screen={
          <Screen
            src="/work/muse-whatsapp/muse-channel-promo.jpg"
            alt="WhatsApp channel post: New: Meet Muse, your personal AI agent. Hand off everyday tasks like managing your inbox, booking reservations, and tracking prices right from WhatsApp. Includes a Try Muse button."
            width={580}
            height={1280}
          />
        }
      >
        <p className="text-zinc-600 dark:text-zinc-400">
          WhatsApp also runs its own channel, followed by 234M people for
          product news. We promoted Muse there too, mirroring the official
          chat message so the launch read the same everywhere.
        </p>
        <FrameworkInAction
          items={[
            { part: "Header", copy: "New: Meet Muse, your personal AI agent" },
            { part: "Value prop", copy: "Hand off everyday tasks" },
            { part: "Use cases", copy: "Managing your inbox, booking reservations, tracking prices", note: "validated by UX research" },
            { part: "CTA", copy: "Try Muse" },
          ]}
        />
      </SplitWithScreen>

      <p className="font-medium text-zinc-900 dark:text-zinc-100" style={{ marginTop: "3rem" }}>
        Across all five surfaces, the same data-backed framework kept every
        promotion consistent, without new testing each time.
      </p>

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
        A key part of the launch: privacy concerns couldn&apos;t become a
        barrier to adoption. I wrote the privacy copy with Muse&apos;s legal
        and marketing teams and WhatsApp, and aligned all three on every line.
      </GoalPanel>

      <h3 className="text-lg font-semibold mb-3" style={{ marginTop: "3.5rem" }}>
        What privacy-aware users worried about
      </h3>
      <p className="text-zinc-600 dark:text-zinc-400 mb-4">
        UX research surfaced three questions before people would connect Muse:
      </p>
      <ul className="space-y-3">
        {privacyFears.map((fear) => (
          <li key={fear} className="border-l-2 border-zinc-300 dark:border-zinc-700 pl-4 font-medium text-zinc-900 dark:text-zinc-100">
            {fear}
          </li>
        ))}
      </ul>
      <p className="mt-6 text-zinc-600 dark:text-zinc-400">
        The copy answers them at two moments in the journey.
      </p>

      <ExecutionHeading>Moment 1: Connecting an existing Muse account to WhatsApp</ExecutionHeading>
      <SplitWithScreen
        screen={
          <Screen
            src="/work/muse-whatsapp/connect-existing-muse-sheet.jpg"
            alt="Bottom sheet titled WhatsApp: Connect Yuki to WhatsApp, with sections Chats and contacts stay private and The info you share, a footnote about not sharing the Connect link, and a Connect button"
            width={1179}
            height={2556}
          />
        }
      >
        <IconPoints points={connectPoints} />
      </SplitWithScreen>

      <ExecutionHeading>Moment 2: Switching Muse to a new WhatsApp account</ExecutionHeading>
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
            0 → 4M
          </span>
          <span className="mt-2 block text-lg text-zinc-200">
            daily Muse users on WhatsApp, 1.5 months after launch.
          </span>
        </p>
        <dl className="mt-6 grid gap-4 border-t border-zinc-800 pt-6 sm:grid-cols-3">
          {[
            { label: "Goal", value: "2M in 2 months" },
            { label: "Expected", value: "4M around month 8" },
            { label: "Actual", value: "4M in 1.5 months, ~5× faster" },
          ].map((row) => (
            <div key={row.label}>
              <dt className="text-xs font-semibold uppercase tracking-wider text-zinc-500">{row.label}</dt>
              <dd
                className={`mt-1 font-medium ${row.label === "Actual" ? "text-emerald-400" : "text-zinc-300"}`}
              >
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-sm text-zinc-400">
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
