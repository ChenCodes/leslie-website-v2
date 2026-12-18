import Image from "next/image";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarHeart,
  ChartColumn,
  Eye,
  Globe,
  Languages,
  Lightbulb,
  Megaphone,
  Palette,
  PenTool,
  ScanSearch,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingDown,
  Zap,
} from "lucide-react";
import type { CaseStudySection } from "@/app/components/case-study/types";
import {
  Accent,
  CaseStudyHero,
  Chips,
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

export const genAIWhatsAppCulturalCampaignSections: CaseStudySection[] = [
  { id: "the-problem", title: "The problem" },
  { id: "in-short", title: "In short" },
  { id: "insight-growth-lever", title: "The insight: Cultural expression as a growth lever" },
  { id: "localized-gtm-engine", title: "The strategy: The localized GTM engine" },
  { id: "ai-content-studio", title: "Building the AI Content Studio (0→1)" },
  { id: "holiday-prompts", title: "Holiday prompts" },
  { id: "cultural-review", title: "Reviewing for cultural sensitivity" },
  { id: "launch", title: "Launching in WhatsApp" },
  { id: "impact", title: "The impact" },
];

const auditPoints: IconPoint[] = [
  {
    Icon: ArrowDownRight,
    label: "A 4% regression outside the US",
    text: "Engagement was slipping across non-US markets.",
  },
  {
    Icon: ScanSearch,
    label: "Western-centric inspiration",
    text: "A full audit of WhatsApp's GenAI experience found our inspiration icebreakers heavily skewed toward Western events and themes, like the Oscars and superheroes.",
  },
  {
    Icon: Globe,
    label: "Key regions underperforming",
    text: "India and Indonesia were lagging, even though they're critical to WhatsApp's global footprint and markets where we usually win with other features.",
  },
];

const strategyPoints: IconPoint[] = [
  {
    Icon: Target,
    label: "Market prioritization",
    text: "Deciding which markets to invest in as our primary growth engine for AI image generation.",
  },
  {
    Icon: CalendarHeart,
    label: "The cultural calendar",
    text: "In-app campaigns covering high-intent moments and holidays.",
    chips: ["Diwali", "Rakhi", "Independence Day"],
  },
  {
    Icon: Zap,
    label: "Agile execution with engineers",
    text: "Implementation timelines and launch cadences for fast, trend-responsive rollouts.",
  },
];

const studioPoints: IconPoint[] = [
  {
    Icon: Palette,
    label: "In-house creative pivot",
    text: "I negotiated a partnership with the Product Design illustration and branding teams to expand their mandate into AI generation, turning a traditional design department into a nimble, AI-native art agency.",
  },
];

const reviewSteps = [
  "Prompts & images",
  "Marketing",
  "Legal",
  "Privacy",
  "Comms",
  "Translation & i18n",
  "Launch",
];

const reviewPoints: IconPoint[] = [
  {
    Icon: ShieldCheck,
    label: "Marketing, legal, privacy, and comms review",
    text: "Made sure we weren't creating any culturally insensitive content.",
  },
  {
    Icon: Languages,
    label: "Translation and internationalization",
    text: "These teams vetted the cultural appropriateness of each prompt for its market, and made sure we weren't using any sensitive content.",
  },
];

const funnelHealth = [
  { Icon: Eye, name: "Awareness", value: "31%", detail: "Chronically low" },
  { Icon: BookOpen, name: "Comprehension", value: "61%", detail: "Stable but middling" },
  { Icon: TrendingDown, name: "Need", value: "49% → 45%", detail: "Declining" },
];

const calendarPartnerPoints: IconPoint[] = [
  {
    Icon: ChartColumn,
    label: "Data Science",
    text: "Told us which markets had the most WhatsApp chat and voice message usage, where we needed to win more on the AI prompting front.",
  },
  {
    Icon: PenTool,
    label: "Facebook Cultural Activations (Content Design)",
    text: "Through my manager, I connected with content designers who had led cultural moments on Facebook, to learn which holidays historically performed well and which pitfalls to avoid.",
  },
  {
    Icon: Megaphone,
    label: "WhatsApp Marketing",
    text: "Partnered with the marketing leads behind prior holiday and sticker campaigns to learn which markets and formats drove the strongest engagement inside WhatsApp.",
  },
  {
    Icon: Languages,
    label: "Translations & Localization",
    text: "Consulted our diverse localization team, whose work is rooted in cultural nuance and lived heritage, to find the holidays most meaningful to their families and communities, and to vet our list for cultural sensitivity.",
  },
];

const calendarHighlights = [
  "Indian Independence Day",
  "Indonesian Independence Day",
  "Diwali",
  "Día de los Muertos",
];

/** Four partner lists overlapping on the four priority markets. */
function MarketOverlapDiagram() {
  const circles = [
    { cx: 136, cy: 131, className: "fill-emerald-500/15 stroke-emerald-500" },
    { cx: 204, cy: 131, className: "fill-sky-500/15 stroke-sky-500" },
    { cx: 136, cy: 199, className: "fill-amber-500/15 stroke-amber-500" },
    { cx: 204, cy: 199, className: "fill-violet-500/15 stroke-violet-500" },
  ];
  const labels = [
    { x: 30, y: 24, anchor: "start", lines: ["Data Science"] },
    { x: 310, y: 24, anchor: "end", lines: ["FB Cultural", "Activations"] },
    { x: 30, y: 326, anchor: "start", lines: ["WhatsApp", "Marketing"] },
    { x: 310, y: 326, anchor: "end", lines: ["Translations &", "Localization"] },
  ] as const;
  const markets = ["Brazil", "India", "Indonesia", "Mexico"];
  return (
    <figure>
      <svg
        viewBox="0 0 340 336"
        className="w-full h-auto"
        role="img"
        aria-label="Venn diagram of four partner inputs, Data Science, FB Cultural Activations, WhatsApp Marketing, and Translations and Localization, overlapping on four priority markets: Brazil, India, Indonesia, and Mexico"
      >
        {circles.map((circle) => (
          <circle
            key={`${circle.cx}-${circle.cy}`}
            cx={circle.cx}
            cy={circle.cy}
            r={90}
            strokeWidth={1.5}
            className={circle.className}
          />
        ))}
        {labels.map((label) => (
          <text
            key={label.lines[0]}
            x={label.x}
            y={label.y - (label.y > 165 ? (label.lines.length - 1) * 16 : 0)}
            textAnchor={label.anchor}
            className="fill-zinc-500 dark:fill-zinc-400 text-[14px] font-semibold"
          >
            {label.lines.map((line, i) => (
              <tspan key={line} x={label.x} dy={i === 0 ? 0 : 16}>
                {line}
              </tspan>
            ))}
          </text>
        ))}
        {markets.map((market, i) => (
          <text
            key={market}
            x={170}
            y={145 + i * 17}
            textAnchor="middle"
            className="fill-zinc-900 dark:fill-zinc-50 text-[15px] font-semibold"
          >
            {market}
          </text>
        ))}
      </svg>
      <figcaption className="mt-2 text-center text-sm text-zinc-500 dark:text-zinc-400">
        Where all four lists overlapped: the priority markets.
      </figcaption>
    </figure>
  );
}

const campaignPrompts = [
  {
    market: "India Independence Day",
    prompts: [
      {
        title: "Time to celebrate",
        src: "/work/whatsapp-genai-cultural-campaigns/prompt-india-flag.png",
        alt: "AI image of a tilted Indian flag in front of orange, green, and white fireworks in a navy night sky",
        text: "Imagine minimal navy to purple night sky with expressive overlapping fireworks in various sizes, using orange green and white colors, tilted indian flag in center, CGI 3D realistic illustration style, dreamy aesthetic, soft and round features, minimal background.",
      },
      {
        title: "Confettis in air",
        src: "/work/whatsapp-genai-cultural-campaigns/prompt-india-confetti.png",
        alt: "AI image of saffron, cream, and green confetti and stars bursting across a light blue to yellow sky",
        text: "Bursting small size confetti and glitters floating in mid-air against minimal light blue to yellow sky background, bursting widely from bottom left to top right direction, in color of saffron orange, cream white and emerald green, gold metallic stars, Orange hearts, deep emerald green paper stars, iridescent holographic circles, pastel sequin dots in orange, blue, deep emerald green, gold, and cream. Green, orange and cream limited color palette. Bright sparkly lighting catching metallic reflections, celebration party atmosphere, joyful and festive.",
      },
    ],
  },
  {
    market: "Indonesia Independence Day",
    prompts: [
      {
        title: "Time to celebrate",
        src: "/work/whatsapp-genai-cultural-campaigns/prompt-indonesia-flag.png",
        alt: "AI image of a tilted red and white Indonesian flag on a silver pole in front of red and white fireworks",
        text: "Imagine blue to pink and purple night sky – no clouds, with expressive overlapping fireworks in various sizes above, using red and white colors, tilted large Indonesian flag (red/white) on silver flagpole in front, CGI 3D realistic illustration style, dreamy aesthetic, soft and round features, minimal background.",
      },
      {
        title: "Kipas in air",
        src: "/work/whatsapp-genai-cultural-campaigns/prompt-indonesia-kipas.png",
        alt: "AI image of two red traditional Indonesian fans floating among white and yellow frangipani flowers on a pastel yellow backdrop",
        text: "Imagine stylized Pixar-style 3D render of two miniature traditional Indonesian fans (kipas) red with traditional pattern fully opened in a semicircle, rotated in dynamic tilted angles, floating weightlessly against a pastel yellow gradient backdrop, frangipani (kamboja) flowers in soft white and yellow, floating, various sizes scattered at different depths, minimal background. Warm, soft diffused studio lighting.",
      },
    ],
  },
];

const surfaceBase = "/work/whatsapp-genai-cultural-campaigns";

const holidaySurfaces = [
  {
    market: "India Independence Day",
    screens: [
      {
        surface: "Calling backgrounds",
        platform: "iOS",
        src: `${surfaceBase}/surface-calling-india-ios.jpg`,
        width: 353,
        height: 763,
        alt: "Calling backgrounds sheet on iOS showing Time to celebrate with the Indian flag and Confettis in air tiles",
      },
      {
        surface: "Chat",
        platform: "Android",
        src: `${surfaceBase}/surface-chat-india-android.jpg`,
        width: 344,
        height: 763,
        alt: "Create images with Meta AI sheet on Android showing Independence Day and Celebration kites tiles",
      },
      {
        surface: "Status",
        platform: "iOS",
        src: `${surfaceBase}/surface-status-india.jpg`,
        width: 592,
        height: 1280,
        alt: "Create any image sheet in status showing Vibrant stardusts and Time to celebrate tiles in orange, white, and green",
      },
    ],
  },
  {
    market: "Indonesia Independence Day",
    screens: [
      {
        surface: "Calling backgrounds",
        platform: "iOS",
        src: `${surfaceBase}/surface-calling-indonesia-ios.jpg`,
        width: 353,
        height: 763,
        alt: "Calling backgrounds sheet on iOS showing Time to celebrate with the Indonesian flag and Kipas in air tiles",
      },
      {
        surface: "Chat",
        platform: "Android",
        src: `${surfaceBase}/surface-chat-indonesia-android.jpg`,
        width: 344,
        height: 763,
        alt: "Create images with Meta AI sheet on Android showing Time to celebrate with the Indonesian flag and Kipas in air tiles",
      },
      {
        surface: "Status",
        platform: "iOS",
        src: `${surfaceBase}/surface-status-indonesia.jpg`,
        width: 592,
        height: 1280,
        alt: "Create any image sheet in status showing red and white fireworks and Frangipani in air tiles",
      },
    ],
  },
];

const flagTapResults = [
  { market: "India", value: "+20%", label: "more people tapped the flag icon in the attachment tray" },
  { market: "Indonesia", value: "+25%", label: "more people tapped the flag icon in the attachment tray" },
];

const creationResults = [
  {
    market: "India",
    value: "+700K",
    label: "extra pDAU on day 1 of India Independence Day week",
  },
  {
    market: "Indonesia",
    value: "+5K",
    label: "pDAU on day 1 of Indonesia Independence Day week, a far more modest lift",
  },
];

const impactStats = [
  { value: "+70%", label: "uptick in non-US baseline DAU the month both Independence Day holidays launched" },
  { value: "−4% → ↑", label: "international regression reversed that month, back to where engagement was before the decline" },
];

function CampaignIllustration() {
  // Each flag hangs from the bunting curve at its center x.
  const flags = [
    { x: 46, y: 34.1, className: "fill-amber-400" },
    { x: 80, y: 40.6, fill: "#ffffff" },
    { x: 114, y: 42.5, className: "fill-emerald-500" },
    { x: 148, y: 40.3, className: "fill-amber-400" },
    { x: 182, y: 33.5, fill: "#ffffff" },
  ];
  return (
    <svg viewBox="0 0 240 200" className="w-full h-auto" aria-hidden>
      {/* Bunting */}
      <path d="M30 26c50 22 130 22 180 0" fill="none" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
      {flags.map((flag) => (
        <path
          key={flag.x}
          d={`M${flag.x} ${flag.y}l14 0-7 18z`}
          className={flag.className}
          fill={flag.fill}
          stroke="#18181b"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      ))}
      {/* Greeting card */}
      <rect x="54" y="70" width="132" height="112" rx="16" fill="#ffffff" stroke="#18181b" strokeWidth="3" />
      <rect x="66" y="82" width="108" height="58" rx="10" className="fill-emerald-200" />
      <circle cx="120" cy="111" r="16" className="fill-amber-300" stroke="#18181b" strokeWidth="2.5" />
      <path d="M78 156h60M78 168h36" stroke="#18181b" strokeWidth="4" strokeLinecap="round" />
      {/* Sparkles */}
      <path
        d="M206 76c2 10 5 13 15 15-10 2-13 5-15 15-2-10-5-13-15-15 10-2 13-5 15-15z"
        className="fill-emerald-500"
        stroke="#18181b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M30 120c1 6 3 8 9 9-6 1-8 3-9 9-1-6-3-8-9-9 6-1 8-3 9-9z"
        fill="#ffffff"
        stroke="#18181b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const heroTags = [
  { Icon: CalendarHeart, label: "Diwali", className: "left-0 top-1/3" },
  { Icon: Sparkles, label: "Independence Day", className: "right-0 top-1/2" },
  { Icon: Globe, label: "India · Indonesia", className: "left-2 bottom-1" },
];

export function GenAICulturalCampaignsHero() {
  return (
    <CaseStudyHero
      eyebrow="Case study · WhatsApp"
      title={
        <>
          Driving GenAI adoption with <HeroAccent>cultural campaigns</HeroAccent>
        </>
      }
      subtitle="Regional holidays, an AI Content Studio, and global GenAI growth."
      tags={["0→1 program", "GenAI images", "Global markets"]}
      illustration={<CampaignIllustration />}
      floatingTags={heroTags}
    />
  );
}

export default function GenAIWhatsAppCulturalCampaignsContent() {
  return (
    <article>
      <SectionHeading id="the-problem">The problem</SectionHeading>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        In early 2026, GenAI image creation adoption was strong in the US, but
        international engagement was regressing. Our US-centric branding and
        promotion were failing our highest-growth markets.
      </p>
      <SplitWithScreen
        screen={
          <Screen
            src="/work/whatsapp-genai-cultural-campaigns/inspiration-grid-western-centric.png"
            alt="Meta AI image creation screen showing a grid of Western-leaning inspiration prompts such as superhero chores, red carpet, and action hero themes"
            width={473}
            height={1024}
            caption="Cowboys and red carpet events are definitely not universally relevant concepts."
          />
        }
      >
        <IconPoints points={auditPoints} />
      </SplitWithScreen>
      <p className="text-zinc-600 dark:text-zinc-400 mb-4">
        On top of that, AI Images had chronic issues with awareness,
        comprehension, and need:
      </p>
      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        {funnelHealth.map(({ Icon, name, value, detail }) => (
          <div
            key={name}
            className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-5"
          >
            <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              <span className="flex size-7 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-400">
                <Icon className="size-3.5" aria-hidden />
              </span>
              {name}
            </p>
            <p className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              {value}
            </p>
            <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">{detail}</p>
          </div>
        ))}
      </div>
      <GoalPanel
        Icon={Lightbulb}
        eyebrow="What data science found"
        headline={
          <>
            <Accent>Holiday celebrations</Accent> are the single biggest
            motivator for marginal users to try GenAI image creation.
          </>
        }
      >
        We needed a low-friction, contextual nudge at the right cultural
        moment.
      </GoalPanel>

      <Divider />

      <SectionHeading id="in-short">In short</SectionHeading>
      <div className="grid gap-4 sm:grid-cols-2 mb-6">
        <InShortCard label="What I did" className="sm:col-span-2">
          <p className="text-zinc-700 dark:text-zinc-300 mb-3">
            I built a regional holiday calendar program from the ground up and
            established an AI content team to power cultural campaigns, driving
            up AI image engagement in key markets. Along the way, I:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-zinc-700 dark:text-zinc-300 marker:text-emerald-600 dark:marker:text-emerald-400">
            <li>
              Created the holiday selection process from 0→1, prioritizing
              which holidays to launch by synthesizing input from cross-functional
              partners.
            </li>
            <li>
              Set up approval processes with legal and comms so every holiday we
              chose steered clear of sensitive, legally risky, or reputationally
              risky territory.
            </li>
            <li>
              Made sure the prompts themselves were culturally respectful, with
              no appropriation or misinterpretation of concepts that matter to
              the countries we created celebration content for.
            </li>
          </ul>
        </InShortCard>
        <InShortCard label="Key impact" className="sm:col-span-2">
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { value: "+70%", label: "non-US baseline DAU the month of the holidays" },
              { value: "+700K", label: "extra pDAU on day 1 of India Independence Day" },
              { value: "−4% → ↑", label: "international regression reversed" },
            ].map((stat) => (
              <div key={stat.value}>
                <p className="text-3xl font-semibold tracking-tight text-emerald-700 dark:text-emerald-400">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">{stat.label}</p>
              </div>
            ))}
          </div>
        </InShortCard>
      </div>

      <Divider />

      <SectionHeading id="insight-growth-lever">The insight: Cultural expression as a growth lever</SectionHeading>
      <GoalPanel
        Icon={Sparkles}
        eyebrow="The insight"
        headline={
          <>
            In high-growth markets, people used GenAI for{" "}
            <Accent>cultural celebration</Accent>, not generic use cases.
          </>
        }
      >
        Working with AI Expressions user research and market analysis, I found
        people wanted to create and share these within their social circles:
      </GoalPanel>
      <Chips items={["Personalized festival greetings", "Holiday stickers", "Patriotic imagery"]} />

      <Divider />

      <SectionHeading id="localized-gtm-engine">The strategy: The localized GTM engine</SectionHeading>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        To start this new marketing operation, I rallied cross-functional
        partners to choose viable holidays, check local relevance, screen for
        sensitive or legal risks, and plan launch timelines across design,
        marketing, translation, and engineering. We anchored the strategy on
        three pillars:
      </p>
      <IconPoints points={strategyPoints} />


      <h3 className="text-lg font-semibold mt-8 mb-4">
        Prioritizing markets and curating a culturally sensitive holiday calendar
      </h3>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        Before creating a single prompt or animation, I needed a rigorously
        curated holiday calendar: one that maximized daily prompting growth
        while making every celebration feel authentic, respectful, and
        culturally sensitive. To avoid guessing which moments would resonate, I
        synthesized input across four partners:
      </p>
      <div className="mb-6 grid gap-8 md:grid-cols-[1fr_19rem] items-center">
        <IconPoints points={calendarPartnerPoints} />
        <div className="mx-auto w-full max-w-80">
          <MarketOverlapDiagram />
        </div>
      </div>
      <p className="text-zinc-600 dark:text-zinc-400 mb-4">
        When I triangulated those four lists, a clear overlap emerged:{" "}
        <span className="font-medium text-zinc-900 dark:text-zinc-100">
          Brazil, India, Indonesia, and Mexico
        </span>{" "}
        stood out as the four high-signal markets where cultural moments could
        make the biggest splash and meaningfully lift prompting DAU. From there,
        we locked in a seasonal calendar featuring moments like:
      </p>
      <div className="mb-4">
        <Chips items={calendarHighlights} />
      </div>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        This case study walks through our first two major launches from that
        calendar: Indian and Indonesian Independence Days.
      </p>

      <Divider />

      <SectionHeading id="ai-content-studio">Building the AI Content Studio (0→1)</SectionHeading>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        With no existing infrastructure for localized AI asset production, I
        built a new operating model by influencing crucial partners.
      </p>
      <IconPoints points={studioPoints} />

      <Divider />

      <SectionHeading id="holiday-prompts">Crafting high-quality holiday prompts</SectionHeading>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        With the markets and holidays prioritized, we moved into the model
        work. Each holiday became its own activation, powered by a small set of
        high-quality prompts. These are the prompts behind the India and
        Indonesia Independence Day activations. Each one spells out the
        palette, composition, and render style, so the output feels local
        rather than generic.
      </p>
      {campaignPrompts.map((campaign) => (
        <div key={campaign.market} className="mb-8">
          <h3 className="text-lg font-semibold mb-4">{campaign.market} activation</h3>
          <ul className="space-y-4">
            {campaign.prompts.map((prompt) => (
              <li
                key={prompt.src}
                className="flex gap-4 sm:gap-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-4"
              >
                <Image
                  src={prompt.src}
                  alt={prompt.alt}
                  width={153}
                  height={277}
                  className="w-24 sm:w-32 h-auto shrink-0 self-start rounded-lg"
                />
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
                    {prompt.title}
                  </p>
                  <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {prompt.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <Divider />

      <SectionHeading id="cultural-review">Reviewing every prompt for cultural sensitivity</SectionHeading>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        Before anything shipped, I set up a streamlined review framework so
        every AI-generated asset was safe, inclusive, and globally compliant.
        Each prompt and its images went through two layers of review:
      </p>
      <ol className="mb-8 flex flex-wrap items-center gap-2" aria-label="Review path">
        {reviewSteps.map((step, i) => (
          <li key={step} className="flex items-center gap-2">
            <span
              className={
                i === 0 || i === reviewSteps.length - 1
                  ? "rounded-full bg-zinc-900 dark:bg-zinc-100 px-3 py-1 text-sm font-medium text-white dark:text-zinc-900"
                  : "rounded-full border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-800 dark:text-emerald-300"
              }
            >
              {step}
            </span>
            {i < reviewSteps.length - 1 && (
              <ArrowRight className="size-4 text-zinc-400" aria-hidden />
            )}
          </li>
        ))}
      </ol>
      <IconPoints points={reviewPoints} />

      <Divider />

      <SectionHeading id="launch">Launching in WhatsApp</SectionHeading>
      <p className="text-zinc-600 dark:text-zinc-400 mb-4">
        The best holiday content only works if people find it. Traffic to the
        AI hub behind the AI Images entry point in the chat attachment tray was{" "}
        <span className="font-medium text-zinc-900 dark:text-zinc-100">
          very low, in the single digits
        </span>
        , so we needed a way to draw attention to the holiday content.
      </p>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        In partnership with the motion design team, we built a localized
        animation in the attachment tray that swaps the AI Images icon with a
        national flag (🇮🇳 India on Aug 15, 🇮🇩 Indonesia on Aug 17) to inspire
        people to generate celebratory Independence Day images via the Imagine
        Intents bottom sheet.
      </p>
      <h3 className="text-lg font-semibold mt-8 mb-4">
        In execution: Holiday content across surfaces
      </h3>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        The holiday tiles showed up across three AI image surfaces: chat,
        calling backgrounds, and status.
      </p>
      {holidaySurfaces.map((row) => (
        <div key={row.market} className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-3">
            {row.market}
          </p>
          <div className="grid grid-cols-3 gap-3 sm:gap-6">
            {row.screens.map((screen) => (
              <figure key={screen.src}>
                {/* Rounding is a share of the frame's size and larger than any source
                    screenshot's own corners, so their white corners are clipped and
                    every phone has the same shape at any width. */}
                <div
                  className="aspect-[353/763] overflow-hidden bg-zinc-900 ring-1 ring-zinc-200 dark:ring-zinc-800"
                  style={{ borderRadius: "11% / 5.1%" }}
                >
                  <Image
                    src={screen.src}
                    alt={screen.alt}
                    width={screen.width}
                    height={screen.height}
                    className="size-full object-cover object-top"
                  />
                </div>
                <figcaption className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="rounded-full bg-emerald-100 dark:bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-800 dark:text-emerald-300">
                    {screen.surface}
                  </span>
                  <span className="text-xs text-zinc-500 dark:text-zinc-400">{screen.platform}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      ))}

      <h3 className="text-lg font-semibold mt-8 mb-4">
        In execution: The flag entry point, end to end
      </h3>
      <figure className="mb-8 max-w-md">
        <video
          controls
          playsInline
          className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800"
        >
          <source
            src="/work/whatsapp-genai-cultural-campaigns/independence-day-flag-entry-point.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
        <figcaption className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
          Tapping the flag in the attachment tray, creating an Independence Day
          image with Meta AI, and sending it in a chat, on iOS and Android.
        </figcaption>
      </figure>

      <Divider />

      <SectionHeading id="impact">The impact</SectionHeading>
      <p className="text-zinc-600 dark:text-zinc-400 mb-8">
        India and Indonesia celebrate Independence Day two days apart, so the
        two launches played out as one moment. The impact builds from the first
        tap on a flag to a reversed international trend.
      </p>

      <NumberedLabel index={1} part="Top of the funnel" title="The flag got people in the door" size="lg" />
      <p className="text-zinc-600 dark:text-zinc-400 mb-4">
        Swapping the AI Images icon for a national flag turned a feature people
        overlooked into a timely invitation.
      </p>
      <div className="mb-10 grid gap-4 sm:grid-cols-2">
        {flagTapResults.map((result) => (
          <InShortCard key={result.market} label={result.market}>
            <p className="text-4xl font-semibold tracking-tight text-emerald-700 dark:text-emerald-400">
              {result.value}
            </p>
            <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">{result.label}</p>
          </InShortCard>
        ))}
      </div>

      <NumberedLabel index={2} part="Day 1 activity" title="People prompted and sent the celebration images" size="lg" />
      <p className="text-zinc-600 dark:text-zinc-400 mb-4">
        On day 1 of each holiday, the taps turned into real usage, with a big
        difference between the two markets:
      </p>
      <div className="mb-10 grid gap-4 sm:grid-cols-2">
        {creationResults.map((result) => (
          <InShortCard key={result.market} label={result.market}>
            <p className="text-4xl font-semibold tracking-tight text-emerald-700 dark:text-emerald-400">
              {result.value}
            </p>
            <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">{result.label}</p>
          </InShortCard>
        ))}
      </div>

      <NumberedLabel index={3} part="Top-line metrics" title="The holiday month became a new growth trajectory" size="lg" />
      <p className="text-zinc-600 dark:text-zinc-400 mb-4">
        Zooming out from day 1, these are top-line upticks we saw across the
        month the two holidays launched, around the same time:
      </p>
      <StatsPanel Icon={ArrowUpRight} eyebrow="A new growth trajectory" stats={impactStats}>
        <p className="text-sm text-zinc-400">
          And it didn&rsquo;t stop there. We launched many more holidays after
          these two, and each one kept increasing non-US engagement, created
          its own spike, and slowly lifted the top line by bringing in more new
          visitors.
        </p>
      </StatsPanel>
    </article>
  );
}
