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
  GraduationCap,
  Heart,
  Languages,
  Lightbulb,
  Megaphone,
  MessageCircleOff,
  Palette,
  PartyPopper,
  PenTool,
  Pizza,
  ScanSearch,
  Send,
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
  { id: "in-short", title: "In short" },
  { id: "the-problem", title: "The problem" },
  { id: "user-research", title: "What users told us" },
  { id: "user-issues", title: "Overall user issues" },
  { id: "strategy", title: "The strategy: Two prongs" },
  { id: "everyday-inventory", title: "Prong 1: A more relevant everyday inventory" },
  { id: "inventory-validation", title: "Validating the new inventory" },
  { id: "insight-growth-lever", title: "Prong 2: Cultural holiday campaigns" },
  { id: "localized-gtm-engine", title: "The localized GTM engine" },
  { id: "holiday-prompts", title: "Holiday prompts" },
  { id: "cultural-review", title: "Reviewing for cultural sensitivity" },
  { id: "launch", title: "Launching in WhatsApp" },
  { id: "impact", title: "The impact" },
];

const auditPoints: IconPoint[] = [
  {
    Icon: ArrowDownRight,
    label: "A 4% drop outside the US",
    text: "Engagement outside the US was falling while US engagement grew.",
  },
  {
    Icon: ScanSearch,
    label: "US-centric inspiration",
    text: "An audit of WhatsApp's AI image experience found our icebreakers skewed heavily toward US pop culture, like the Oscars and superheroes.",
  },
  {
    Icon: Globe,
    label: "Key regions underperforming",
    text: "India and Indonesia were lagging, even though they're critical WhatsApp markets where our other features usually win.",
  },
];

/** Unmoderated UXR study: 41 WhatsApp users in Brazil, India, Indonesia, and Egypt. */

/** Post-creation UXR: old vs. new inventory, tested with the same cohorts. Counts are people who preferred each style for sharing in WhatsApp. */
const validationShareIntent = [
  { group: "AI image users", total: 21, before: 7, after: 17 },
  { group: "Non-users", total: 17, before: 2, after: 14 },
];

const validationQuotes = [
  {
    text: "I'm more likely to share these on WhatsApp because they are closer to the topics that I'm interested in. For example, the hearts. I have two daughters and a wife. We often share cute images.",
    who: "Participant in Brazil, WhatsApp AI image user",
  },
];

const validationPositives: IconPoint[] = [
  {
    Icon: Sparkles,
    label: "Fresh and bright",
    text: "People described the new style as beautiful, clear, and fresh, with softer and brighter colors.",
  },
  {
    Icon: Heart,
    label: "Made for chats",
    text: "It matched what people talk about on WhatsApp, like celebrations, parties, and emotions, and fit naturally in 1:1 and group chats.",
  },
  {
    Icon: Globe,
    label: "Preferred everywhere",
    text: "People preferred it in every market we tested.",
  },
];

const researchFeelings = ["Too dark", "Aggressive", "Scary", "Fake", "Artificial", "Too complex"];

const researchWants = [
  "Happy people",
  "Celebrations",
  "Other relatable human experiences",
];

const researchPoints: IconPoint[] = [
  {
    Icon: MessageCircleOff,
    label: "Disconnected from everyday chats",
    text: "People saw it as less connected to the informal topics they actually message about.",
  },
  {
    Icon: Send,
    label: "No reason to send it",
    text: "They saw no reason to share these images with family and friends in 1:1 or group chats.",
  },
];

const strategyPoints: IconPoint[] = [
  {
    Icon: Target,
    label: "Market prioritization",
    text: "Choosing the markets that would drive AI image growth.",
  },
  {
    Icon: CalendarHeart,
    label: "The cultural calendar",
    text: "In-app campaigns for holidays and other high-intent moments.",
  },
  {
    Icon: Zap,
    label: "Agile execution with engineers",
    text: "Launch timelines built for fast, trend-responsive rollouts.",
  },
];

const studioPoints: IconPoint[] = [
  {
    Icon: Palette,
    label: "In-house creative pivot",
    text: "I convinced the Product Design illustration and branding teams to expand into AI image generation, turning a traditional design team into a nimble, AI-native art studio.",
  },
  {
    Icon: GraduationCap,
    label: "Trained to prompt well",
    text: "I taught the team to prompt well, then gave them the problem statement and a clear picture of what the new inventory needed to be.",
  },
];

const strategyProngs = [
  {
    name: "Refresh the everyday inventory",
    detail: "Make icebreakers playful and relevant enough to send in chat, based on what users told us.",
    href: "#everyday-inventory",
  },
  {
    name: "Launch cultural holiday campaigns",
    detail: "Reach people at the holiday moments when data science showed they're most likely to create.",
    href: "#insight-growth-lever",
  },
];

const inventoryCategories = [
  {
    Icon: Heart,
    name: "Human emotions",
    purpose: "Something to send in response to what just happened in the chat.",
    examples: ["Surprised bunny", "Cozy hug", "Comforting you", "Thumbs up"],
  },
  {
    Icon: PartyPopper,
    name: "Special moments",
    purpose: "Birthdays, parties, and greetings, or a group photo for an event chat.",
    examples: ["Child's birthday", "Confetti presents", "1st place trophy"],
  },
  {
    Icon: Pizza,
    name: "Everyday delight",
    purpose: "Food, picnics, and the kitchen, so the inventory feels part of everyday life.",
    examples: ["Pizza slices", "Picnic", "Sunlit kitchen"],
  },
];

const tileBase = "/work/whatsapp-genai-cultural-campaigns/tile-";

/** Working output from the AI image model team, grouped by category. Prompts shown where we have them. */
const categoryWork = [
  {
    category: "Human emotions",
    tiles: [
      {
        slug: "emo-hearts-v3",
        name: "Hearts in the air",
        prompt:
          "Many 3D hearts hugging each other, large and small sizes, soft texture, yellow, orange and green colors, floating in the light blue sky, soft lighting, dreamy aesthetic",
      },
      {
        slug: "emo-smiling-sun",
        name: "Smiling sun",
        prompt:
          "Close-up of a smiling sun with sunglass, in the style of a CGI 3D render, with soft, rounded features and expressive personality. Clean, stylized design with exaggerated proportions, blending realism and animation-inspired charm. Dynamic lighting, smooth natural textures, soft shadows, and meticulous details create a playful, family-friendly tone.",
      },
      {
        slug: "emo-cozy-hug",
        name: "Cozy hug",
        prompt:
          "Close-up of two fuzzy ball characters hugging each other, wrapped in blanket, warm natural lighting, smooth texture",
      },
      {
        slug: "emo-turtle",
        name: "Tired turtle",
        prompt:
          "Close-up side view of a tired looking turtle character hiding inside the shell, cgi 3d style, one turtle hand holding coffee mug, simple background, greeneries, soft and round features, expressive personality",
      },
      {
        slug: "emo-surprised-bunny",
        name: "Surprised bunny",
        prompt:
          "Close-up of bunny in shocked face, floating exclamation marks in the air, in the style of a cgi 3d render, with soft rounded features and expressive personality",
      },
      {
        slug: "emo-sleeping-time",
        name: "Sleeping time",
        prompt:
          "Close-up shot of huge crescent Moon and a small star character hugging each other, close-up on facial expression, closed eyes, smiling, floating in the air, in the style of 3d render, warm radiance colors, subsurface lighting, inner glow, expressive personality, volumetric diffusion, aura effect, smooth, plastic texture, ambient haze, dark blue to purple gradient background",
      },
      {
        slug: "emo-comforting-you",
        name: "Comforting you",
        prompt:
          "A crying furry chick character sitting in rainy weather, a furry friend chick standing beside holding umbrella over crying friend, comforting, cgi 3d style, soft and round features, warm tone palette, expressive personality",
      },
    ],
  },
  {
    category: "Special moments",
    tiles: [
      {
        slug: "childs-birthday",
        name: "Child's birthday",
        prompt:
          "Close-up of a large cake floating in center, middle of the air, candle on top, surrounded by few baby wooden toys, bear, bunny, dinosaur, various colors and shapes, confetti, light wood, purple background, natural lighting, smooth texture, simple composition",
      },
      {
        slug: "confetti-in-the-air",
        name: "Confetti in the air",
        prompt:
          "Close-up of vibrant confetti floating in light blue sky, vibrant vivid colors, round, square, star, heart shapes, light sparkles, soft dreamy aesthetic",
      },
      {
        slug: "confetti-presents",
        name: "Confetti presents",
        prompt:
          "Close-up of large gift boxes bursting in the air with confetti and ribbons, in the style of clay sculptures, vibrant tones, natural lighting, pink to purple gradient background, smooth texture, simple style",
      },
    ],
  },
  {
    category: "Everyday delight",
    tiles: [
      {
        slug: "pizza",
        name: "Pizza slices",
        prompt:
          "Close-up of floating pepperoni pizza slices, large and small sizes, in cgi 3d style, deep red brown gradient background, confettis, rounded, simple features, smooth texture, soft color and texture, simple composition, vibrant colors, dreamy aesthetic",
      },
      {
        slug: "donuts",
        name: "Donut swim tubes",
        prompt:
          "Close-up of donut swim tubes, popsicles and pineapples floating in the air, playful composition, vibrant colors, light blue background, natural lighting, smooth texture, dreamy aesthetic",
      },
      {
        slug: "hamburger-house",
        name: "Hamburger house",
        prompt: "Huge hamburger house in a village built by lego blocks, vibrant colors, soft tone, smooth texture",
      },
      {
        slug: "picnic",
        name: "Picnic",
        prompt:
          "Close-up of picnic blanket, basket, fruits, sandwich and drinks floating in the air, cgi 3d style, rounded shapes, smooth texture, soft tone, green hills and blue sky in the background",
      },
      {
        slug: "kitchen",
        name: "Sunlit kitchen",
        prompt:
          "CGI 3D render of four main kitchen objects arranged in a neat grid on soft-toned tiles \u2014 a orange pumpkin, a pie, an onion, and a bowl of spices. Rounded shapes, smooth textures, gentle lighting, warm color palette, minimal composition, soft shadows, modern kitchen aesthetic.",
      },
    ],
  },
] as { category: string; tiles: { slug: string; name: string; prompt?: string }[] }[];

const newInventoryScreens = [1, 2, 3].map((n) => ({
  src: `/work/whatsapp-genai-cultural-campaigns/new-inventory-${n}.jpg`,
  width: 1170,
  height: 2532,
}));

const reviewSteps = [
  "Prompts & images",
  "Marketing",
  "Legal",
  "Privacy",
  "Comms",
  "Translation & localization",
  "Launch",
];

const reviewPoints: IconPoint[] = [
  {
    Icon: ShieldCheck,
    label: "Marketing, legal, privacy, and comms review",
    text: "Checked for legal, privacy, and brand risks.",
  },
  {
    Icon: Languages,
    label: "Translation and localization",
    text: "Vetted each prompt for cultural fit in its market, and checked for insensitive content or inaccurate cultural depictions and themes.",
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
    text: "Showed where WhatsApp chat and voice messaging was concentrated, and where our biggest opportunities to convert people to AI were.",
  },
  {
    Icon: PenTool,
    label: "Facebook Cultural Activations (Content Design)",
    text: "Shared which of their holiday celebrations and greetings performed best in our target countries.",
  },
  {
    Icon: Megaphone,
    label: "WhatsApp Marketing",
    text: "Shared results from their holiday sticker campaigns, like stickers celebrating Diwali and other market-specific holidays.",
  },
  {
    Icon: Languages,
    label: "Translation & Localization",
    text: "Our translators come from these markets, so they named the holidays that matter most to their own communities.",
  },
];

/** Calendar pages for the holiday program; the first two are covered in this case study. */
const calendarMoments = [
  { name: "India's Independence Day", date: "Aug. 15", month: "Aug", icon: "🇮🇳", featured: true },
  { name: "Indonesia's Independence Day", date: "Aug. 17", month: "Aug", icon: "🇮🇩", featured: true },
];

function CalendarMoments() {
  return (
    <ol className="grid max-w-md grid-cols-2 gap-4">
      {calendarMoments.map((m, i) => (
        <li
          key={m.name}
          className={`overflow-hidden rounded-xl border bg-white dark:bg-zinc-950 ${
            m.featured
              ? "border-emerald-500 shadow-lg shadow-emerald-900/10"
              : "border-zinc-200 dark:border-zinc-800 opacity-70"
          } ${i % 2 === 0 ? "-rotate-1" : "rotate-1"}`}
        >
          <p
            className={`px-3 py-1.5 text-center text-xs font-semibold uppercase tracking-wider ${
              m.featured
                ? "bg-emerald-600 text-white dark:bg-emerald-500 dark:text-zinc-950"
                : "bg-zinc-200 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
            }`}
          >
            {m.month}
          </p>
          <div className="px-3 pt-4 pb-4 text-center">
            <p className="text-4xl leading-none" aria-hidden>
              {m.icon}
            </p>
            <p className="mt-3 text-sm font-semibold leading-snug text-zinc-900 dark:text-zinc-100">{m.name}</p>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{m.date}</p>
            <p
              className={`mt-3 text-[11px] font-semibold uppercase tracking-wider ${
                m.featured ? "text-emerald-700 dark:text-emerald-400" : "text-zinc-400 dark:text-zinc-500"
              }`}
            >
              {m.featured ? "In this case study" : "Up next"}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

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
    { x: 310, y: 326, anchor: "end", lines: ["Translation &", "Localization"] },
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
    market: "India's Independence Day",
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
    market: "Indonesia's Independence Day",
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
    market: "India's Independence Day",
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
        alt: "Create any image sheet in Status showing Vibrant stardusts and Time to celebrate tiles in orange, white, and green",
      },
    ],
  },
  {
    market: "Indonesia's Independence Day",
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
        alt: "Create any image sheet in Status showing red and white fireworks and Frangipani in air tiles",
      },
    ],
  },
];

const flagTapResults = [
  { market: "India", value: "+20%", label: "people tapping the AI Images icon when it became a flag" },
  { market: "Indonesia", value: "+25%", label: "people tapping the AI Images icon when it became a flag" },
];

const impactStats = [
  { value: "22.9M", label: "daily AI image prompting on WhatsApp, up from 4M" },
  { value: "~6×", label: "growth in daily prompting" },
];

const holidayMonthResults = [
  { market: "Daily users", value: "+70%", label: "non-US baseline DAU that month" },
  { market: "Non-US engagement", value: "−4% → ↑", label: "we turned the decline around, and engagement went back up" },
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
  { Icon: CalendarHeart, label: "50 new icebreakers", className: "left-0 top-1/3" },
  { Icon: Sparkles, label: "Independence Day", className: "right-0 top-1/2" },
  { Icon: Globe, label: "India · Indonesia", className: "left-2 bottom-1" },
];

export function GenAICulturalCampaignsHero() {
  return (
    <CaseStudyHero
      title={
        <>
          Making WhatsApp&apos;s GenAI Expressions <HeroAccent>Truly Global</HeroAccent>
        </>
      }
      subtitle="Transforming WhatsApp's AI image creation hub from a US-centric experience into a culturally grounded one for our top markets."
      illustration={<CampaignIllustration />}
      floatingTags={heroTags}
    />
  );
}

/** One style for each step inside a subsection, so the next idea is easy to spot. */
function BeatLabel({ children, first = false }: { children: React.ReactNode; first?: boolean }) {
  return (
    <p
      className="mb-4 text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400"
      style={{ marginTop: first ? "2rem" : "3.5rem" }}
    >
      {children}
    </p>
  );
}

/** Wider break between major sections on this page. */
function SectionBreak() {
  return <hr className="border-zinc-200 dark:border-zinc-800" style={{ margin: "4rem 0" }} />;
}

export default function GenAIWhatsAppCulturalCampaignsContent() {
  return (
    <article>
      <SectionHeading id="in-short">In short</SectionHeading>
      <div className="grid gap-4 sm:grid-cols-2 mb-6">
        <InShortCard label="The context">
          <p className="text-zinc-700 dark:text-zinc-300">
            WhatsApp&apos;s AI image creation hub felt irrelevant and
            stylistically off outside the US, and our biggest markets
            weren&apos;t engaging with it.
          </p>
        </InShortCard>
        <InShortCard label="My role">
          <p className="text-zinc-900 dark:text-zinc-100 font-semibold mb-2">
            Founder, AI image model team
          </p>
          <p className="text-zinc-700 dark:text-zinc-300">
            I built the team and the program that made our AI icebreakers
            culturally relevant.
          </p>
        </InShortCard>
        <InShortCard label="What I did" className="sm:col-span-2">
          <ul className="list-disc pl-5 space-y-1.5 text-zinc-700 dark:text-zinc-300 marker:text-emerald-600 dark:marker:text-emerald-400">
            <li>Created about 50 new, globally relevant icebreakers with my team.</li>
            <li>Launched cultural holiday campaigns from a 0→1 regional calendar.</li>
            <li>Set up legal and comms approvals for every holiday.</li>
          </ul>
        </InShortCard>
        <InShortCard label="Key impact" className="sm:col-span-2">
          <div className="grid gap-x-8 gap-y-5 sm:grid-cols-3">
            {[
              { value: "4M → 22.9M", label: "daily AI image prompting, up ~6× since spring" },
              { value: "+70%", label: "non-US DAU in our first holiday month" },
              { value: "−4% → ↑", label: "non-US engagement turned around and went back up" },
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

      <SectionBreak />

      <SectionHeading id="the-problem">The problem</SectionHeading>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        In early 2026, AI image creation was growing in the US, but engagement
        everywhere else was slipping. Our US-centric content and promotion
        weren&apos;t landing in our highest-growth markets.
      </p>
      <SplitWithScreen
        screen={
          <Screen
            src="/work/whatsapp-genai-cultural-campaigns/inspiration-grid-western-centric.png"
            alt="Meta AI image creation screen showing a grid of Western-leaning inspiration prompts such as superhero chores, red carpet, and action hero themes"
            width={473}
            height={1024}
            caption="Cowboys and red carpets aren't universal concepts."
          />
        }
      >
        <IconPoints points={auditPoints} />
      </SplitWithScreen>
      <h3 id="user-research" className="text-lg font-semibold mb-3 scroll-mt-28" style={{ marginTop: "4rem" }}>
        What users told us
      </h3>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        WhatsApp UX Research ran an unmoderated study with 41 WhatsApp users in
        Brazil, India, Indonesia, and Egypt. They reviewed the inventory shown
        here and told us how it felt.
      </p>

      <BeatLabel first>How it felt</BeatLabel>
      <div className="mb-8">
        <Chips items={researchFeelings} />
      </div>

      <IconPoints points={researchPoints} />


      <BeatLabel>What people wanted instead</BeatLabel>
      <p className="text-zinc-600 dark:text-zinc-400 mb-4">
        People wanted styles that felt playful, fresh, and relatable, with real
        emotion. Here&apos;s what made them more or less likely to share an AI
        image in a group chat:
      </p>
      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-5">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            More likely to share
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-zinc-900 dark:text-zinc-100 marker:text-emerald-600 dark:marker:text-emerald-400">
            {researchWants.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-5">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Less likely to share
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-zinc-500 dark:text-zinc-400">
            <li>Serious, gritty-looking images like the ones in our existing inventory</li>
          </ul>
        </div>
      </div>
      <BeatLabel>Where it varied by market</BeatLabel>
      <p className="text-zinc-600 dark:text-zinc-400">
        Some styles stood out in the markets that mattered most. In Indonesia,
        cute and anime styles were especially popular.
      </p>
      <p className="mt-8 text-xs text-zinc-500 dark:text-zinc-400">
        Qualitative and directional, given the small sample size per market.
      </p>
      <div className="mt-14 mb-4">
        <GoalPanel
          Icon={Lightbulb}
          eyebrow="What it told us"
          headline={
            <>
              To win outside the US, we had to <Accent>change the inventory itself</Accent>.
            </>
          }
        >
          Better promotion alone wouldn&apos;t fix content that people
          didn&apos;t want to send.
        </GoalPanel>
      </div>
      <h3 id="user-issues" className="text-lg font-semibold mb-3 scroll-mt-28" style={{ marginTop: "4rem" }}>
        Zooming out: Overall user issues
      </h3>
      <p className="text-zinc-600 dark:text-zinc-400 mb-4">
        AI Images also had long-standing problems with awareness,
        comprehension, and need. In a survey of about 1,000 users, this is the
        share who said they knew about AI features, understood them, or felt
        they needed them:
      </p>
      <div className="mb-12 grid gap-4 sm:grid-cols-3">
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
      <div className="mt-4" />
      <GoalPanel
        Icon={Lightbulb}
        eyebrow="What data science found"
        headline={
          <>
            <Accent>Holiday celebrations</Accent> are the single biggest
            motivator for marginal users to try AI image creation.
          </>
        }
      >
        Our Facebook and Instagram data science partners saw image creation
        rise globally around every popular holiday. New visitors made
        Christmas and New Year&apos;s images, and people sent celebratory
        images to each other in chats. This supported our hypothesis that
        holiday content could inspire people to create more, with the right
        nudge at the right cultural moment.
      </GoalPanel>

      <SectionBreak />

      <SectionHeading id="strategy">The strategy: Two prongs</SectionHeading>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        To turn the decline around, I set up a two-pronged strategy, one for
        each finding above:
      </p>
      <ol className="mb-12 grid gap-4 sm:grid-cols-2">
        {strategyProngs.map((prong, i) => (
          <li key={prong.name}>
            <a
              href={prong.href}
              className="block h-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-5 transition hover:border-emerald-300 dark:hover:border-emerald-500/40"
            >
              <NumberedLabel index={i + 1} part={`Prong ${i + 1}`} title={prong.name} />
              <p className="text-sm text-zinc-600 dark:text-zinc-400">{prong.detail}</p>
            </a>
          </li>
        ))}
      </ol>

      <SectionBreak />

      <SectionHeading id="everyday-inventory">Prong 1: A more relevant everyday inventory</SectionHeading>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        Users told us the inventory felt dark and artificial and gave them no
        reason to send anything. The first prong was to replace it with styles
        that felt playful and made sense in a chat. To do that, I needed a team
        that could make AI images at scale.
      </p>

      <h3 id="ai-content-studio" className="text-lg font-semibold mb-4 scroll-mt-28" style={{ marginTop: "4rem" }}>
        Building the AI image model team (0→1)
      </h3>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        No team owned AI image production, so I built one from existing
        partners.
      </p>
      <IconPoints points={studioPoints} />

      <h3 className="text-lg font-semibold mb-3" style={{ marginTop: "4rem" }}>Three categories, grounded in user research</h3>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        Working from what users said they&apos;d actually share, the team
        created about 50 new icebreakers to rotate through, in three
        categories:
      </p>
      <div className="mb-12 grid gap-4 sm:grid-cols-3">
        {inventoryCategories.map(({ Icon, name, purpose, examples }) => (
          <div
            key={name}
            className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-5"
          >
            <span className="mb-3 flex size-9 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-400">
              <Icon className="size-4" aria-hidden />
            </span>
            <p className="font-semibold text-zinc-900 dark:text-zinc-100">{name}</p>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{purpose}</p>
            <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
              e.g. {examples.join(", ")}
            </p>
          </div>
        ))}
      </div>

      <h3 className="text-lg font-semibold mb-3" style={{ marginTop: "4rem" }}>The working prompts</h3>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        What the team made for each category, and the prompt behind each
        image.
      </p>
      {categoryWork.map((group) => (
        <div key={group.category} className="mb-12">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            {group.category}
          </p>
          <ul
            className={
              group.tiles.some((t) => t.prompt)
                ? "grid gap-4 sm:grid-cols-3"
                : "grid grid-cols-3 gap-3 sm:grid-cols-5"
            }
          >
            {group.tiles.map((tile) => (
              <li key={tile.slug}>
                <div className="aspect-square overflow-hidden" style={{ borderRadius: "8%" }}>
                  <Image
                    src={`${tileBase}${tile.slug}.jpg`}
                    alt={`AI icebreaker: ${tile.name}`}
                    width={512}
                    height={512}
                    className="size-full object-cover object-top"
                  />
                </div>
                {tile.prompt && (
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {tile.prompt}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}

      <h3 className="text-lg font-semibold mb-4" style={{ marginTop: "4rem" }}>In execution: The new inventory</h3>
      <div className="mb-2 grid grid-cols-3 gap-3 sm:gap-6">
        {newInventoryScreens.map((screen, i) => (
          <div
            key={screen.src}
            className="aspect-[1170/2532] overflow-hidden bg-zinc-900 ring-1 ring-zinc-200 dark:ring-zinc-800"
            style={{ borderRadius: "11% / 5.1%" }}
          >
            <Image
              src={screen.src}
              alt={
                i === 0
                  ? "Create with Meta AI screen with new icebreakers: Sleeping time, Cat in fire, 1st place trophy, Confetti presents, Surprised bunny, and High-five"
                  : i === 1
                    ? "Create with Meta AI screen with new icebreakers: Ice cream planets, Smiling sun, Child's birthday, Confetti in the air, Vegetable hills, and Underwater winter"
                    : "Create with Meta AI screen with new icebreakers: Vegetable hills, Underwater winter, Thumbs up, Cozy hug, Comforting you, and Work in progress"
              }
              width={screen.width}
              height={screen.height}
              className="size-full object-cover object-top"
            />
          </div>
        ))}
      </div>
      <p className="mb-8 text-sm text-zinc-500 dark:text-zinc-400">
        Icebreakers created by the AI image model team I trained.
      </p>

      <h3 id="inventory-validation" className="text-lg font-semibold mb-3 scroll-mt-28" style={{ marginTop: "4rem" }}>
        Validating the new inventory with users
      </h3>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        WhatsApp UX Research then tested the new inventory against the old one
        in interviews with users in Brazil, India, and Indonesia.
      </p>

      <div className="mb-10 grid grid-cols-2 gap-4 max-w-md">
        {[
          { label: "Old inventory", src: "/work/whatsapp-genai-cultural-campaigns/inspiration-grid-western-centric.png", width: 473, height: 1024, alt: "Old AI image inventory with superhero, red carpet, and action hero themes" },
          { label: "New inventory", src: newInventoryScreens[1].src, width: 1170, height: 2532, alt: "New AI image inventory with ice cream planets, a smiling sun, a child's birthday, and confetti" },
        ].map((shot, i) => (
          <figure key={shot.label}>
            <div
              className={`aspect-[473/1024] overflow-hidden bg-zinc-900 ${i === 1 ? "ring-2 ring-emerald-500" : "ring-1 ring-zinc-200 dark:ring-zinc-800"}`}
              style={{ borderRadius: "11% / 5.1%" }}
            >
              <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} className="size-full object-cover object-top" />
            </div>
            <figcaption
              className={`mt-2 text-center text-xs font-semibold uppercase tracking-wider ${i === 1 ? "text-emerald-700 dark:text-emerald-400" : "text-zinc-500 dark:text-zinc-400"}`}
            >
              {shot.label}
            </figcaption>
          </figure>
        ))}
      </div>

      <BeatLabel first>Who preferred each inventory for sharing in WhatsApp</BeatLabel>
      <div className="grid gap-4 sm:grid-cols-2">
        {validationShareIntent.map((row) => (
          <div
            key={row.group}
            className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-5"
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              {row.group}
            </p>
            <p className="flex items-baseline gap-3 text-3xl font-semibold tracking-tight">
              <span className="text-zinc-400 dark:text-zinc-500">{row.before}</span>
              <ArrowRight className="size-5 self-center text-zinc-400" aria-hidden />
              <span className="text-emerald-700 dark:text-emerald-400">{row.after}</span>
              <span className="text-base font-normal text-zinc-500 dark:text-zinc-400">of {row.total}</span>
            </p>
            <div className="mt-4 space-y-2 text-xs">
              {[
                { label: "Old", value: row.before, bar: "bg-zinc-400 dark:bg-zinc-600" },
                { label: "New", value: row.after, bar: "bg-emerald-500" },
              ].map((bar) => (
                <div key={bar.label} className="flex items-center gap-3">
                  <span className="w-8 text-zinc-500 dark:text-zinc-400">{bar.label}</span>
                  <span className="h-2 flex-1 rounded-full bg-zinc-200 dark:bg-zinc-800">
                    <span
                      className={`block h-2 rounded-full ${bar.bar}`}
                      style={{ width: `${(bar.value / row.total) * 100}%` }}
                    />
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <BeatLabel>What people said about the new inventory</BeatLabel>
      <div className="mb-8">
        <IconPoints points={validationPositives} />
      </div>

      <div className="mb-4 space-y-6">
        {validationQuotes.map((quote) => (
          <blockquote key={quote.who} className="border-l-2 border-emerald-500 pl-4">
            <p className="text-lg font-medium leading-snug text-zinc-900 dark:text-zinc-100">
              &ldquo;{quote.text}&rdquo;
            </p>
            <footer className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">{quote.who}</footer>
          </blockquote>
        ))}
      </div>
      <p className="mb-8 text-xs text-zinc-500 dark:text-zinc-400">
        Qualitative and directional, given the small sample size per market.
      </p>

      <div className="mt-10" />
      <GoalPanel
        Icon={Target}
        eyebrow="The verdict"
        headline={
          <>
            We <Accent>hit the mark</Accent>.
          </>
        }
      >
        The new inventory delivered the changes users asked for: imagery that
        felt fresh, relevant, and worth sharing with the people they chat with
        most.
      </GoalPanel>

      <SectionBreak />

      <SectionHeading id="insight-growth-lever">Prong 2: Cultural holiday campaigns</SectionHeading>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        The new inventory gave people everyday reasons to create. The second
        prong focused on the moments when people are most motivated to create:
        holidays.
      </p>
      <GoalPanel
        Icon={Sparkles}
        eyebrow="The insight"
        subtle
        headline={
          <>
            In high-growth markets, people used AI images for{" "}
            <Accent>cultural celebration</Accent>, not generic use cases.
          </>
        }
      >
        AI Expressions user research and market analysis showed what people in
        these markets wanted to create and share with friends and family:
      </GoalPanel>
      <Chips items={["Personalized festival greetings", "Holiday stickers", "Patriotic imagery"]} />

      <SectionBreak />

      <SectionHeading id="localized-gtm-engine">The localized GTM engine</SectionHeading>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        To turn that insight into campaigns, I rallied cross-functional
        partners to pick holidays, check local relevance, screen for legal and
        sensitivity risks, and plan launches across design, marketing,
        translation, and engineering. The program had three pillars:
      </p>
      <IconPoints points={strategyPoints} />


      <h3 className="text-lg font-semibold mb-4" style={{ marginTop: "4rem" }}>
        Prioritizing markets and building a culturally sensitive holiday calendar
      </h3>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        Before writing a single prompt, I needed a holiday calendar that would
        grow daily prompting and feel authentic and respectful. Instead of
        guessing, I gathered input from four partners:
      </p>
      <div className="mb-10 grid gap-8 md:grid-cols-[1fr_19rem] items-center">
        <IconPoints points={calendarPartnerPoints} />
        <div className="mx-auto w-full max-w-80">
          <MarketOverlapDiagram />
        </div>
      </div>
      <p className="text-zinc-600 dark:text-zinc-400 mb-4">
        Four markets showed up on every list:{" "}
        <span className="font-medium text-zinc-900 dark:text-zinc-100">
          Brazil, India, Indonesia, and Mexico
        </span>
        . That&apos;s where cultural moments could make the biggest splash and
        lift prompting DAU. From there, we locked in a seasonal calendar.
      </p>
      <p className="mt-10 mb-8 text-xl font-medium leading-snug text-zinc-900 dark:text-zinc-50">
        This case study covers our first two launches from that calendar:{" "}
        <span className="text-emerald-700 dark:text-emerald-400">
          India&apos;s and Indonesia&apos;s Independence Days
        </span>
        .
      </p>
      <CalendarMoments />
      <p className="text-zinc-600 dark:text-zinc-400" style={{ marginTop: "1.5rem" }}>
        Each holiday launched only in the country that celebrates it as a
        public holiday. India&apos;s icebreakers appeared in India, and
        Indonesia&apos;s in Indonesia, not in the US or anywhere else.
      </p>

      <SectionBreak />

      <SectionHeading id="holiday-prompts">Crafting high-quality holiday prompts</SectionHeading>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        With markets and holidays set, the AI image model team wrote a small
        set of high-quality prompts for each holiday. Here are the prompts for
        India&apos;s and Indonesia&apos;s Independence Days. Each one spells out
        the palette, composition, and render style, so the result feels local,
        not generic.
      </p>
      {campaignPrompts.map((campaign) => (
        <div key={campaign.market} className="mb-12">
          <h3 className="text-lg font-semibold mb-4" style={{ marginTop: "2.5rem" }}>{campaign.market} activation</h3>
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

      <SectionBreak />

      <SectionHeading id="cultural-review">Reviewing every prompt for cultural sensitivity</SectionHeading>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        Before anything shipped, every prompt and its images went through a
        review path I set up to keep each asset safe, inclusive, and compliant.
        It had two layers:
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

      <SectionBreak />

      <SectionHeading id="launch">Launching in WhatsApp</SectionHeading>
      <p className="text-zinc-600 dark:text-zinc-400 mb-4">
        Holiday content only works if people find it. Of everyone who opened
        the chat attachment tray, only{" "}
        <span className="font-medium text-zinc-900 dark:text-zinc-100">
          5% or fewer
        </span>{" "}
        tapped AI Images, so we needed to draw attention to it.
      </p>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        With the motion design team, we built a localized animation that
        swaps the AI Images icon in the attachment tray for a national flag
        (🇮🇳 India on Aug. 15, 🇮🇩 Indonesia on Aug. 17). Tapping it opens the
        creation hub with Independence Day icebreakers.
      </p>
      <figure className="mb-8 max-w-md" style={{ marginTop: "2rem" }}>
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
      <h3 className="text-lg font-semibold mb-4" style={{ marginTop: "4rem" }}>
        In execution: Holiday content across surfaces
      </h3>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        The holiday icebreakers appeared on three AI image surfaces: chat,
        calling backgrounds, and Status.
      </p>
      {holidaySurfaces.map((row) => (
        <div key={row.market} className="mb-10">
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
                  <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    {screen.surface}
                  </span>
                  <span className="text-xs text-zinc-500 dark:text-zinc-400">{screen.platform}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      ))}


      <SectionBreak />

      <SectionHeading id="impact">The impact</SectionHeading>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        From the spring inventory refresh through holiday launches into
        mid-December 2026, daily AI image prompting on WhatsApp grew nearly
        sixfold.
      </p>
      <StatsPanel Icon={ArrowUpRight} eyebrow="Spring to mid-December 2026" stats={impactStats}>
        <p className="text-sm text-zinc-400">
          With limited data science support, we couldn&apos;t add detailed
          logging to isolate each launch&apos;s effect. Instead, we tracked
          top-line daily prompting, which jumped as the new inventory and each
          holiday went live.
        </p>
      </StatsPanel>

      <p className="text-zinc-600 dark:text-zinc-400 mb-8">
        Here&apos;s how our first holiday launches started that growth.
      </p>

      <div style={{ marginTop: "3rem" }} />
      <NumberedLabel index={1} part="Top of the funnel" title="The flag got people in the door" size="lg" />
      <p className="text-zinc-600 dark:text-zinc-400 mb-4">
        Swapping the AI Images icon for a national flag turned a feature people
        overlooked into a timely invitation.
      </p>
      <div className="grid gap-4 sm:grid-cols-2" style={{ marginBottom: "4.5rem" }}>
        {flagTapResults.map((result) => (
          <InShortCard key={result.market} label={result.market}>
            <p className="text-4xl font-semibold tracking-tight text-emerald-700 dark:text-emerald-400">
              {result.value}
            </p>
            <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">{result.label}</p>
          </InShortCard>
        ))}
      </div>

      <NumberedLabel index={2} part="Our first holiday month" title="We turned the decline around" size="lg" />
      <p className="text-zinc-600 dark:text-zinc-400 mb-4">
        India and Indonesia celebrate Independence Day two days apart, so the
        two launches played out as one moment.
      </p>
      <div className="grid gap-4 sm:grid-cols-2" style={{ marginBottom: "1.5rem" }}>
        {holidayMonthResults.map((result) => (
          <InShortCard key={result.market} label={result.market}>
            <p className="text-4xl font-semibold tracking-tight text-emerald-700 dark:text-emerald-400">
              {result.value}
            </p>
            <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">{result.label}</p>
          </InShortCard>
        ))}
      </div>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        Every holiday we launched after that added its own spike in non-US
        engagement.
      </p>
    </article>
  );
}
