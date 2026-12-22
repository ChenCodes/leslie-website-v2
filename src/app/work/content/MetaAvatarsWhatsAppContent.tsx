import {
  ArrowRight,
  ArrowUpRight,
  Drama,
  Fingerprint,
  Heart,
  MessageCircle,
  Search,
  Share2,
  ShieldCheck,
  Smile,
  Sparkles,
  Sticker,
  Target,
  UserRound,
  VenetianMask,
} from "lucide-react";
import type { CaseStudySection } from "@/app/components/case-study/types";
import {
  Accent,
  CaseStudyHero,
  Divider,
  GoalPanel,
  HeroAccent,
  IconPoints,
  InShortCard,
  NumberedLabel,
  Screen,
  SectionHeading,
  SplitWithScreen,
  StatsPanel,
  type IconPoint,
} from "@/app/components/case-study/blocks";

export const metaAvatarsWhatsAppSections: CaseStudySection[] = [
  { id: "in-short", title: "In short" },
  { id: "job-to-be-done", title: "The job to be done" },
  { id: "adapting-avatars", title: "Adapting Meta Avatars for WhatsApp" },
  { id: "challenges-solutions", title: "Navigating brand perception" },
  { id: "content-designer-role", title: "What I did as the content designer" },
  { id: "viral-growth", title: "Designing for viral growth" },
  { id: "impact", title: "The impact" },
];

const researchPoints: IconPoint[] = [
  {
    Icon: UserRound,
    label: "More ways to express themselves",
    text: "WhatsApp users wanted richer expression. Standard emoji didn't feel personal, and stickers were fun but couldn't be customized. Sometimes they wanted a sticker that looked like them, and that's when they reached for Avatars.",
  },
  {
    Icon: VenetianMask,
    label: "Private, even in big groups",
    text: "In large group chats, like marketplace groups where people buy and sell, or when talking to a business, many didn't want to show their real face or photo.",
  },
  {
    Icon: ShieldCheck,
    label: "Clear protections",
    text: "People wanted to understand exactly what data was shared, and reassurance that their most private conversations stayed protected. That told me the copy had to spell out their protections clearly.",
  },
];

const promoStrategyPoints: IconPoint[] = [
  {
    Icon: Search,
    label: "Anchored on personalization and customization",
    text: "Slogan testing showed customization and “saying more” with Avatars were the strongest hooks, and “personalize” was the word people used naturally in interviews. So I front-loaded these into the title and first two bullets.",
  },
  {
    Icon: Smile,
    label: "How you feel, not just how you look",
    text: "Like emoji and stickers, Avatar stickers convey emotions, so the copy promised a way to share feelings, not only appearance.",
    quotes: ["Share how you feel with avatar stickers"],
  },
  {
    Icon: ShieldCheck,
    label: "Assuring safety",
    text: "To meet the need for clear protections, the copy said plainly that personal messages and calls stay end-to-end encrypted, and was transparent about data handling.",
  },
  {
    Icon: Heart,
    label: "Encouraging tone",
    text: "Focusing on “your” Avatar built personal attachment, in an optimistic voice that avoided salesy jargon.",
  },
];

const bottomSheetPoints: IconPoint[] = [
  {
    Icon: MessageCircle,
    label: "When it appears",
    text: "On a person's next visit to a chat thread.",
  },
  {
    Icon: Sparkles,
    label: "Leads with the winning hooks",
    text: "The title and first two bullets carry the tested keywords.",
    quotes: [
      "Say more with Avatars now on WhatsApp",
      "Personalize your avatar's appearance",
      "Share how you feel with avatar stickers",
    ],
  },
  {
    Icon: ShieldCheck,
    label: "Reassurance up front",
    text: "Privacy copy sits right above the button, before anyone commits.",
    quotes: [
      "Your personal messages and calls are end-to-end encrypted. No one else, not even WhatsApp or Meta, can see or listen to them.",
    ],
  },
];

const viralPoints: IconPoint[] = [
  {
    Icon: Share2,
    label: "Integrated sharing flows",
    text: "Entry points built directly into the sticker page let people share the feature with friends and family in a single tap.",
  },
  {
    Icon: Sticker,
    label: "Sticker sends as an entry point",
    text: "When someone receives an Avatar sticker but hasn't made an Avatar yet, they can tap the sticker to launch the creation flow. Every sticker sent became an organic invitation.",
  },
];

const impactStats = [
  { value: "2.7M", label: "avatars created in the first week" },
  { value: "500K", label: "daily active users engaging with the feature" },
  { value: "38%", label: "completion rate, vs. a 15% average across other Meta apps" },
];

function AvatarIllustration() {
  return (
    <svg viewBox="0 0 240 200" className="w-full h-auto" aria-hidden>
      {/* Sticker outline */}
      <circle cx="112" cy="104" r="72" fill="#ffffff" stroke="#18181b" strokeWidth="3" />
      {/* Face */}
      <circle cx="112" cy="110" r="40" fill="#f5d0b5" stroke="#18181b" strokeWidth="3" />
      {/* Hair */}
      <path
        d="M70 112c-2-32 16-50 42-50s44 18 42 50c-6-16-20-26-36-26-6 8-18 14-30 14-8 0-14 4-18 12z"
        fill="#18181b"
        stroke="#18181b"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="98" cy="108" r="4" fill="#18181b" />
      <circle cx="126" cy="108" r="4" fill="#18181b" />
      <path d="M100 124c6 7 18 7 24 0" fill="none" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
      <circle cx="90" cy="120" r="5" fill="#fda4af" opacity="0.7" />
      <circle cx="134" cy="120" r="5" fill="#fda4af" opacity="0.7" />
      {/* Privacy shield */}
      <path
        d="M178 128l22 8v16c0 14-10 22-22 26-12-4-22-12-22-26v-16z"
        className="fill-emerald-300"
        stroke="#18181b"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M170 152l6 6 11-12" fill="none" stroke="#18181b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {/* Sparkles */}
      <path
        d="M196 24c2 12 6 16 18 18-12 2-16 6-18 18-2-12-6-16-18-18 12-2 16-6 18-18z"
        className="fill-emerald-500"
        stroke="#18181b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M30 34c1 7 4 10 11 11-7 1-10 4-11 11-1-7-4-10-11-11 7-1 10-4 11-11z"
        fill="#ffffff"
        stroke="#18181b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const heroTags = [
  { Icon: Fingerprint, label: "Personalize", className: "left-0 top-4" },
  { Icon: Sticker, label: "Say more", className: "right-0 top-1/3" },
  { Icon: ShieldCheck, label: "Privacy first", className: "left-2 bottom-2" },
];

export function MetaAvatarsWhatsAppHero() {
  return (
    <CaseStudyHero
      title={
        <>
          Introducing Meta <HeroAccent>Avatars</HeroAccent> to WhatsApp
        </>
      }
      subtitle="Bringing Meta Avatars to WhatsApp through a privacy lens."
      illustration={<AvatarIllustration />}
      floatingTags={heroTags}
    />
  );
}

export default function MetaAvatarsWhatsAppContent() {
  return (
    <article>
      <SectionHeading id="in-short">In short</SectionHeading>
      <div className="grid gap-4 sm:grid-cols-2 mb-6">
        <InShortCard label="The goal">
          <p className="text-zinc-700 dark:text-zinc-300">
            Make a Meta-branded expression feature feel appealing, useful, and
            unalarming to privacy-aware WhatsApp users, and drive its global
            adoption.
          </p>
        </InShortCard>
        <InShortCard label="My role">
          <p className="text-zinc-900 dark:text-zinc-100 font-semibold mb-2">Lead Content Designer</p>
          <p className="text-zinc-700 dark:text-zinc-300">
            I defined the tone framework and value proposition, turning research
            into messaging that positioned Avatars as a way to express yourself
            while staying private, even in large groups.
          </p>
        </InShortCard>
        <InShortCard label="The impact" className="sm:col-span-2">
          <div className="flex flex-wrap items-end gap-x-10 gap-y-4">
            <div>
              <p className="text-4xl font-semibold tracking-tight text-emerald-700 dark:text-emerald-400">
                2.7M
              </p>
              <p className="mt-1 text-zinc-700 dark:text-zinc-300">avatars created in the first week</p>
            </div>
            <div>
              <p className="text-4xl font-semibold tracking-tight text-emerald-700 dark:text-emerald-400">
                38%
              </p>
              <p className="mt-1 text-zinc-700 dark:text-zinc-300">completion rate, about 2.5× the 15% Meta average</p>
            </div>
          </div>
        </InShortCard>
      </div>

      <Divider />

      <SectionHeading id="job-to-be-done">The job to be done</SectionHeading>
      <GoalPanel
        Icon={Target}
        eyebrow="The value proposition"
        headline={
          <>
            &ldquo;WhatsApp Avatars are the best way to easily{" "}
            <Accent>express yourself</Accent>, wherever you are in the world, so
            you feel closer to the people who matter most.&rdquo;
          </>
        }
      >
        Meta product teams asked me to bring this to WhatsApp users at the
        right moments in the app. It became an exercise in tone and
        promotional strategy, using research to solve privacy and identity
        challenges unique to WhatsApp.
      </GoalPanel>

      <Divider />

      <SectionHeading id="adapting-avatars">Adapting Meta Avatars for WhatsApp</SectionHeading>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        Avatars was one of the first Meta features to arrive on WhatsApp with
        Meta&apos;s own colors and visuals. Facebook and Instagram never faced
        the privacy concerns WhatsApp users raised, so their messaging
        couldn&apos;t simply carry over. WhatsApp needed its own direction.
      </p>
      <div className="grid gap-4 sm:grid-cols-[1fr_auto_1fr] items-stretch mb-8">
        <InShortCard label="Facebook and Instagram">
          <p className="text-zinc-700 dark:text-zinc-300">Playful and bold.</p>
        </InShortCard>
        <div className="hidden sm:flex items-center text-emerald-600 dark:text-emerald-400">
          <ArrowRight className="size-5" aria-hidden />
        </div>
        <InShortCard label="WhatsApp" className="border-emerald-200 dark:border-emerald-500/30">
          <p className="text-zinc-700 dark:text-zinc-300">Reassuring and privacy-centric.</p>
        </InShortCard>
      </div>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        Leaning on research, I kept the content consistent with the broader
        Meta narrative while giving it a tone that felt natural to WhatsApp
        users.
      </p>

      <Divider />

      <SectionHeading id="challenges-solutions">Navigating brand perception</SectionHeading>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        The hardest hurdle was launching a social Meta product where people
        are more private, and sometimes skeptical of Meta branding.
      </p>
      <IconPoints
        points={[
          {
            Icon: Drama,
            label: "Trust and privacy concerns",
            text: "In early research, some WhatsApp users saw Meta's data practices as less safe. They worried that creating an Avatar meant new data collection or weaker end-to-end encryption, and hesitated to build a likeness of their own face.",
          },
        ]}
      />
      <p className="mt-6 text-zinc-600 dark:text-zinc-400">
        So the pitch had to move away from social discovery, which works on
        Facebook and Instagram, toward personal privacy.
      </p>

      <Divider />

      <SectionHeading id="content-designer-role">What I did as the content designer</SectionHeading>

      <div className="mt-6">
        <NumberedLabel index={1} part="Research" title="Grounding content in what users cared about" size="lg" />
        <p className="text-zinc-600 dark:text-zinc-400 mb-6">
          I based every content decision on research with WhatsApp users in
          India and Brazil, two key markets. Three needs stood out:
        </p>
        <IconPoints points={researchPoints} />
      </div>

      <div className="mt-10">
        <NumberedLabel index={2} part="Strategy" title="Developing the promotional strategy" size="lg" />
        <p className="text-zinc-600 dark:text-zinc-400 mb-6">
          I applied these findings to frame Avatars as a way to be expressive
          and private at the same time.
        </p>
        <GoalPanel
          Icon={VenetianMask}
          eyebrow="The value proposition twist"
          subtle
          headline={
            <>
              Be <Accent>expressive</Accent>, and stay private.
            </>
          }
        >
          An Avatar let people show up as themselves in a marketplace group or
          a chat with a business, without exposing their face.
        </GoalPanel>
        <h4 className="font-semibold text-zinc-900 dark:text-zinc-100" style={{ marginTop: "2.5rem", marginBottom: "0.5rem" }}>
          Content decisions that supported the strategy
        </h4>
        <p className="text-zinc-600 dark:text-zinc-400 mb-6">
          Four decisions turned that strategy into copy:
        </p>
        <IconPoints points={promoStrategyPoints} />
      </div>

      <h3 className="text-lg font-semibold mt-10 mb-4">In execution: The promotional bottom sheet</h3>
      <SplitWithScreen
        screen={
          <Screen
            src="/work/meta-avatars-whatsapp/avatars-bottom-sheet.png"
            alt="Meta Avatars promotional bottom sheet in WhatsApp: Say more with Avatars now on WhatsApp, with key benefits and Get Started button"
            width={486}
            height={1024}
          />
        }
      >
        <IconPoints points={bottomSheetPoints} />
      </SplitWithScreen>

      <h3 className="text-lg font-semibold mt-10 mb-4">In execution: Creating your Avatar</h3>
      <div className="mb-8">
        <Screen
          src="/work/meta-avatars-whatsapp/avatars-walkthrough.png"
          alt="Four-panel Meta Avatars on WhatsApp flow: intro screen (Say more with Avatars), skin tone selection, avatar customization, creating your avatar"
          width={1024}
          height={525}
          caption="From the intro screen through skin tone, customization, and creation."
        />
      </div>

      <Divider />

      <SectionHeading id="viral-growth">Designing for viral growth</SectionHeading>
      <GoalPanel
        Icon={ArrowUpRight}
        headline={
          <>
            Turn every sticker into an <Accent>invitation</Accent>.
          </>
        }
      >
        To hit the primary business goal of viral adoption, my product designer
        and I lowered the friction for social sharing, turning a solitary setup
        process into a shared social loop.
      </GoalPanel>
      <IconPoints points={viralPoints} />

      <h3 className="text-lg font-semibold mt-10 mb-4">In execution: Sharing from the sticker page</h3>
      <div className="mb-8">
        <Screen
          src="/work/meta-avatars-whatsapp/sticker-sends-entry-point.png"
          alt="Five-panel flow: Stickers browser, Avatars pack preview, share to contact, message with sticker pack link, chat with View Stickers button"
          width={1024}
          height={423}
          caption="Browse the Avatar sticker pack and share it with a contact, who can tap View Stickers."
        />
      </div>

      <h3 className="text-lg font-semibold mt-10 mb-4">In execution: Tap a sticker to create your own</h3>
      <div className="mb-8 max-w-md">
        <Screen
          src="/work/meta-avatars-whatsapp/sticker-tap-create-avatar.png"
          alt="Chat with Avatar sticker (YESSS!) and tap-to-open dialog: Create Your Avatar call to action"
          width={1009}
          height={1024}
          caption="Receiving an Avatar sticker opens a path to create your own."
        />
      </div>

      <Divider />

      <SectionHeading id="impact">The impact</SectionHeading>
      <StatsPanel Icon={ArrowUpRight} eyebrow="Far above Meta averages" stats={impactStats}>
        <p className="text-sm text-zinc-400">
          The takeaway: Meta features can succeed on WhatsApp when they&apos;re
          adapted with a privacy-first lens. Leading with privacy,
          personalization, and well-placed entry points drove adoption far
          above Meta averages.
        </p>
      </StatsPanel>
    </article>
  );
}
