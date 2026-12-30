import { ArrowDown, ArrowDownRight, ArrowRight, CalendarHeart, Check, Heart, Languages, LayoutGrid, MapPin, MessageCircleOff, Palette, PartyPopper, Pizza, ScanSearch, ShieldCheck } from "lucide-react";
import { Fragment } from "react";
import { Cover, d, Dots, Head, Img, Point, Stat, type Deck } from "../kit";
import { CulturalCampaignsPreview } from "../../components/ThumbnailPreviews";

const B = "/work/whatsapp-genai-cultural-campaigns";

export const cultural: Deck = {
  slug: "cultural-campaigns",
  title: "Making Meta AI images globally loved",
  blurb: "4M → 22.9M daily prompting",
  preview: <CulturalCampaignsPreview />,
  slides: [
    {
      id: "cover",
      notes: [
        "This is the story of how we **supercharged AI image prompting in global markets**. I founded the AI image model team, and we made content people actually wanted to send.",
        "Daily prompting on WhatsApp went from 4 million to **22.9 million**.",
      ],
      content: (
        <Cover
          eyebrow="Case study · WhatsApp · AI images"
          title={<>Making Meta AI images <span className="c-blue">globally loved</span></>}
          lede="We made AI images people around the world wanted to send, and daily prompting grew about 6x."
          chips={[["Founder, AI image model team", "blue"], ["Transformed icebreaker images", "green"], ["~6× daily prompting", "yellow"]]}
          art={
            <div style={{ position: "absolute", left: 1170, top: 190, width: 620, height: 700 }}>
              {[
                ["tile-emo-surprised-bunny", 0, 0, -4],
                ["prompt-india-flag", 330, 40, 3],
                ["tile-confetti-presents", 20, 340, 3],
                ["prompt-indonesia-kipas", 340, 380, -3],
              ].map(([s, x, y, r], i) => (
                <Img key={s as string} src={`${B}/${s}.${String(s).startsWith("tile") ? "jpg" : "png"}`} alt="" className="tile pop" style={{ position: "absolute", left: x as number, top: y as number, width: 290, height: 300, transform: `rotate(${r}deg)`, ...d(i + 2) }} />
              ))}
            </div>
          }
        />
      ),
    },
    {
      id: "problem",
      notes: [
        "In early 2026, the number of AI image prompts we get a day was **down 4% outside the US**. Even India and Indonesia were lagging, and those are places WhatsApp usually wins.",
        "We had a suspect: **the icebreakers**. That page is where people first see what AI image creation is about, and it showed only US-centric imagery, all in one style.",
      ],
      content: (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 400px", gap: 110, height: "100%", alignItems: "center" }}>
          <div>
            <Head eyebrow="The problem" mb={48}>AI image creation was slipping<br />in our non‑US markets</Head>
            <div className="rise" style={{ ...d(1), display: "flex", alignItems: "center", gap: 36, marginBottom: 56 }}>
              <div>
                <p className="lede" style={{ color: "#202124", fontWeight: 600 }}>Daily image prompting outside the US went down by</p>
                <p className="body">Early 2026</p>
              </div>
              <p className="big c-red" style={{ whiteSpace: "nowrap" }}>4%</p>
            </div>
            <div className="points">
              <Point i={2} Icon={ArrowDownRight} color="red" title="Lagging where we usually win">India and Indonesia</Point>
              <Point i={3} Icon={ScanSearch} color="yellow" title="Our suspect: the icebreakers">US-centric imagery, one style, on the first page people see</Point>
            </div>
          </div>
          <div>
            <Img src={`${B}/inspiration-grid-western-centric.png`} alt="Old AI image inspiration grid with superhero, red carpet and action hero prompts" className="phone rise" style={{ width: 400, height: 780, ...d(2) }} />
            <p className="hand rise" style={{ ...d(4), marginTop: 18, textAlign: "center", color: "#C5221F" }}>Cowboys and red carpets aren’t universal</p>
          </div>
        </div>
      ),
    },
    {
      id: "research",
      tone: "tint",
      notes: [
        "UX Research **confirmed our suspicion**. In a study with 41 people in Brazil, India, Indonesia and Egypt, the icebreakers weren’t landing, for exactly those reasons. The images were **irrelevant to their everyday chats**, and the **style felt off**: too dark, too aggressive, too fake.",
        "What would inspire them? Images they could see themselves **sending to friends and family**: human emotions to react to what someone said, or to celebrate a moment. And cute, playful styles, like anime. Promotion couldn’t fix that. **We had to change the images themselves.**",
      ],
      content: (
        <>
          <Head eyebrow="UX Research confirmed it" mb={20}>Our icebreakers weren’t landing outside the US</Head>
          <p className="lede rise" style={d(1)}>41 users · Brazil, India, Indonesia, Egypt</p>
          <div className="fill">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
              <div className="card rise" style={{ ...d(2), borderTop: "12px solid #EA4335" }}>
                <p className="label" style={{ color: "#C5221F" }}>Why they weren’t sharing</p>
                <div className="points" style={{ gap: 28, margin: "28px 0 32px" }}>
                  <Point Icon={MessageCircleOff} color="red" title="Irrelevant to everyday chats">No reason to send it</Point>
                  <Point Icon={Palette} color="red" title="Stylistically off">
                    
                    <div className="chips" style={{ marginTop: 16 }}>
                      {["Too dark", "Aggressive", "Fake", "Too complex"].map((t) => <p key={t} className="chip chip-red" style={{ padding: "8px 18px", fontSize: 22 }}>{t}</p>)}
                    </div>
                  </Point>
                </div>
              </div>
              <div className="card rise" style={{ ...d(3), borderTop: "12px solid #34A853" }}>
                <p className="label" style={{ color: "#188038" }}>What would inspire them</p>
                <div className="points" style={{ gap: 28, margin: "28px 0 32px" }}>
                  <Point Icon={Heart} color="green" title="Images they’d send to loved ones">Emotions to react with, moments to celebrate</Point>
                  <Point Icon={Palette} color="green" title="Cute, playful styles">Anime won across the board</Point>
                </div>
                <div className="chips">
                  {["Reactions", "Celebrations", "Everyday moments"].map((t) => <p key={t} className="chip chip-green">{t}</p>)}
                </div>
              </div>
            </div>
            <p className="quote rise" style={{ ...d(4), marginTop: 44, fontSize: 34, borderColor: "#1967D2" }}>We had to change the images themselves.</p>
          </div>
        </>
      ),
    },
    {
      id: "holiday-insight",
      notes: [
        "Our recurring UXR survey showed a second problem: people found **less and less reason to create** AI images. The share who felt they needed AI features fell from 49% to 45%.",
        "Then data science on Central Meta products spotted when people do create: **holidays**. Usage spiked as people sent each other Christmas cards and Happy Diwali greetings. So we set out to **build on that behavior**.",
      ],
      content: (
        <>
          <Head eyebrow="The second finding">People also needed a reason to create</Head>
          <div className="fill">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
              <div className="card rise" style={{ ...d(1), borderTop: "12px solid #EA4335" }}>
                <p className="label" style={{ color: "#C5221F" }}>Our recurring UXR survey</p>
                <p className="mid c-red" style={{ margin: "36px 0 28px", whiteSpace: "nowrap" }}>49% → 45%</p>
                <p className="body">felt they needed AI features</p>
              </div>
              <div className="card rise" style={{ ...d(2), borderTop: "12px solid #34A853" }}>
                <p className="label" style={{ color: "#188038" }}>Central Meta data science</p>
                <p className="point-title" style={{ fontSize: 38, margin: "32px 0 24px" }}>Usage <span className="c-green">spiked around holidays</span></p>
                <p className="body">Christmas cards, Diwali greetings</p>
              </div>
            </div>
            <div className="card flat rise" style={{ ...d(3), marginTop: 40, display: "flex", justifyContent: "space-between", gap: 40, alignItems: "center", borderColor: "#1967D2" }}>
              <p className="point-title" style={{ fontSize: 34 }}>So: seasonal holiday content</p>
              <div className="chips" style={{ flexWrap: "nowrap" }}>
                {["🎄 Christmas", "🪔 Diwali", "💀 Día de los Muertos"].map((t) => <p key={t} className="chip chip-blue">{t}</p>)}
              </div>
            </div>
          </div>
        </>
      ),
    },
    {
      id: "strategy",
      notes: [
        "So now I had two findings, and I gave each one its own prong. The images didn’t fit people’s chats, so we’d make **everyday images worth sending**. And people needed a reason to create, so we’d **show up for their holidays**.",
        "Let’s start with the everyday.",
      ],
      content: (
        <>
          <Head eyebrow="The strategy">Two findings, two prongs</Head>
          <div className="fill">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
              {[
                { n: 1, c: "#1967D2", Icon: Heart, color: "blue" as const, f: "Our images didn’t fit people’s chats", t: "Create a new everyday inventory", x: "Playful and relevant enough to send, based on what users told us." },
                { n: 2, c: "#188038", Icon: CalendarHeart, color: "green" as const, f: "Holidays give people a reason to create", t: "Create seasonal holiday content", x: "Reach people at the moments they’re most likely to create." },
              ].map((g) => (
                <div key={g.n} className="rise" style={d(g.n)}>
                  <p className="label">What we learned</p>
                  <p className="body" style={{ color: "#202124" }}>{g.f}</p>
                  <ArrowDown size={44} color={g.c} aria-hidden style={{ display: "block", margin: "24px 0" }} />
                  <div className="card" style={{ borderTop: `12px solid ${g.c}` }}>
                    <p className="label" style={{ color: g.c, marginBottom: 24 }}>Prong {g.n}</p>
                    <Point Icon={g.Icon} color={g.color} title={g.t}>{g.x}</Point>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      ),
    },
    {
      id: "team",
      tone: "tint",
      notes: [
        "We needed a whole new image inventory, but WhatsApp had **no AI art team, and no headcount to hire one. So I built it.**",
        "Our in-house illustrators were making icons, brand and marketing art. I pitched them on becoming an AI art team, set them up on internal playgrounds, taught them how to structure a prompt, and set the goals.",
        "That became **WhatsApp’s first AI art team**. Together, they made about **50 new images** people would want to send.",
      ],
      content: (
        <>
          <Head eyebrow="Prong 1 · Building the team" mb={32}>I built WhatsApp’s first AI art team, with no headcount</Head>
          <div className="fill">
            <div className="rise" style={{ ...d(1), display: "grid", gridTemplateColumns: "1fr 56px 1.2fr 56px 1fr", gap: 20, alignItems: "stretch" }}>
              {[
                { l: "The gap", c: "#C5221F", t: "No AI art team, no headcount", x: "Our illustrators made icons, brand and marketing art. No one owned AI images." },
                { l: "How I built it", c: "#1967D2", list: ["Pitched illustrators on AI art", "Set them up on internal playgrounds", "Taught them prompting structures", "Set the goals"] },
                { l: "The result", c: "#188038", big: "~50", t: "new images people would want to send", x: "Made by WhatsApp’s first AI art team" },
              ].flatMap((b, i) => [
                ...(i ? [<div key={`a${b.l}`} style={{ display: "grid", placeItems: "center" }}><ArrowRight size={52} color="#5F6368" aria-hidden /></div>] : []),
                <div key={b.l} className="card" style={{ padding: "40px 40px 44px", borderTop: `10px solid ${b.c}`, display: "flex", flexDirection: "column", justifyContent: "flex-start", gap: 14 }}>
                  <p className="label" style={{ color: b.c, fontSize: 22, marginBottom: 6 }}>{b.l}</p>
                  {b.list ? (
                    b.list.map((t) => (
                      <p key={t} style={{ display: "flex", gap: 14, alignItems: "flex-start", fontSize: 32, fontWeight: 600, lineHeight: 1.3, margin: "6px 0" }}><Check size={32} color={b.c} strokeWidth={3} aria-hidden style={{ flex: "none", marginTop: 3 }} />{t}</p>
                    ))
                  ) : (
                    <>
                      {b.big && <p style={{ fontSize: 120, fontWeight: 700, lineHeight: 1, color: b.c, margin: 0 }}>{b.big}</p>}
                      <p style={{ fontSize: 40, fontWeight: 600, lineHeight: 1.2, margin: 0 }}>{b.t}</p>
                      <p style={{ fontSize: 28, lineHeight: 1.4, color: "#5F6368", margin: 0 }}>{b.x}</p>
                    </>
                  )}
                </div>,
              ])}
            </div>
          </div>
        </>
      ),
    },
    {
      id: "working-prompts",
      notes: [
        "Here’s what they made. A cozy hug, for when a friend needs one. A birthday cake, for the big moments. A slice of pizza, just because.",
        "They feel like one family because the prompts share **one structure**: a clear subject up close, soft 3D, bright color, gentle light.",
      ],
      content: (
        <>
          <Head eyebrow="Prong 1 · The working prompts" mb={28}>What the AI art team created</Head>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(8, 1fr)", columnGap: 20, rowGap: 32 }}>
            {[
              {
                name: "Human emotions", Icon: Heart, c: "#C5221F", span: 7,
                tiles: [
                  ["emo-cozy-hug", "Cozy hug", "Two fuzzy ball characters hugging, wrapped in blanket"],
                  ["emo-comforting-you", "Comforting you", "A furry friend chick holding umbrella over crying friend"],
                  ["emo-surprised-bunny", "Surprised bunny", "Bunny in shocked face, floating exclamation marks"],
                  ["emo-turtle", "Tired turtle", "Tired looking turtle inside the shell, holding coffee mug"],
                  ["emo-sleeping-time", "Sleeping time", "Crescent Moon and a small star hugging each other"],
                  ["emo-smiling-sun", "Smiling sun", "Close-up of a smiling sun with sunglasses"],
                  ["emo-hearts-v3", "Hearts in the air", "Many 3D hearts hugging each other, soft texture"],
                ],
              },
              {
                name: "Special moments", Icon: PartyPopper, c: "#B06000", span: 3,
                tiles: [
                  ["childs-birthday", "Child’s birthday", "Large cake with candle, surrounded by baby wooden toys"],
                  ["confetti-presents", "Confetti presents", "Gift boxes bursting with confetti and ribbons"],
                  ["confetti-in-the-air", "Confetti in the air", "Vibrant confetti floating in light blue sky"],
                ],
              },
              {
                name: "Everyday delight", Icon: Pizza, c: "#188038", span: 5,
                tiles: [
                  ["pizza", "Pizza slices", "Floating pepperoni pizza slices, large and small"],
                  ["picnic", "Picnic", "Picnic blanket, basket, fruits, sandwich and drinks"],
                  ["kitchen", "Sunlit kitchen", "Pumpkin, pie, onion and spices on soft-toned tiles"],
                  ["donuts", "Donut swim tubes", "Donut swim tubes, popsicles and pineapples"],
                  ["hamburger-house", "Hamburger house", "Huge hamburger house in a village of lego blocks"],
                ],
              },
            ].map((g, gi) => (
              <Fragment key={g.name}>
                <div className="rise" style={{ ...d(gi + 1), gridColumn: `span ${g.span}`, borderTop: `6px solid ${g.c}`, paddingTop: 14 }}>
                  <p className="point-title" style={{ color: g.c, fontSize: 28, display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}><g.Icon size={28} aria-hidden />{g.name}</p>
                  <div style={{ display: "grid", gridTemplateColumns: `repeat(${g.span}, 1fr)`, gap: 20 }}>
                    {g.tiles.map(([src, n, t]) => (
                      <figure key={src}>
                        <Img src={`${B}/tile-${src}.jpg`} alt={n} className="tile" style={{ width: "100%", height: 190 }} />
                        <p className="point-title" style={{ marginTop: 10, fontSize: 21 }}>{n}</p>
                        <p className="small" style={{ fontSize: 18, lineHeight: 1.3 }}>{t}</p>
                      </figure>
                    ))}
                  </div>
                </div>
                {gi === 0 && (
                  <div className="rise" style={{ ...d(2), alignSelf: "center", textAlign: "center" }}>
                    <p className="point-title" style={{ fontSize: 64, lineHeight: 1.1 }}>~50</p>
                    <p className="small" style={{ fontSize: 22 }}>icebreakers in all. Here are 15.</p>
                  </div>
                )}
              </Fragment>
            ))}
          </div>
        </>
      ),
    },
    {
      id: "validated",
      notes: [
        "So did it work? We showed people the before and the after in Brazil, India and Indonesia, and **the after won** on relevance and on style.",
        "Among people who already used AI images, 7 out of 21 preferred the old style for sharing on WhatsApp. For the new one, it was **17**. Among non-users, it went from 2 to **14 out of 17**. It’s a small study, but it pointed one way in every market.",
      ],
      content: (
        <div style={{ display: "grid", gridTemplateColumns: "668px 1fr", gap: 84, height: "100%", alignItems: "center" }}>
          <div style={{ display: "flex", gap: 32 }}>
            <figure className="rise" style={d(1)}>
              <Img src={`${B}/inspiration-grid-western-centric.png`} alt="Old inventory" className="phone" style={{ width: 320, height: 690, opacity: 0.6, filter: "grayscale(0.6)" }} />
              <p className="cap">Before</p>
            </figure>
            <figure className="rise" style={d(2)}>
              <Img src={`${B}/new-inventory-2.jpg`} alt="New inventory with smiling sun, child’s birthday and confetti" className="phone" style={{ width: 320, height: 690 }} />
              <p className="cap" style={{ color: "#188038" }}>After</p>
            </figure>
          </div>
          <div>
            <Head eyebrow="Prong 1 · Did the new inventory work?" mb={20}>Users preferred the new images</Head>
            <p className="body rise" style={{ ...d(1), marginBottom: 36 }}>In interviews across Brazil, India and Indonesia, participants compared the before and after. The after scored higher on <b className="c-ink">relevance</b> and <b className="c-ink">preferred style</b>.</p>
            <p className="label rise" style={{ ...d(2), marginBottom: 20 }}>People who preferred each style for sharing on WhatsApp</p>
            {[
              { g: "AI image users", t: 21, a: 7, b: 17 },
              { g: "Non-users", t: 17, a: 2, b: 14 },
            ].map((r, i) => (
              <div key={r.g} className="rise" style={{ ...d(i + 3), marginBottom: 36 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 12 }}>
                  <p className="point-title">{r.g}</p>
                  <p className="body"><b className="c-ink">{r.a} → <span className="c-green">{r.b}</span></b> of {r.t}</p>
                </div>
                <div className="bar" style={{ marginBottom: 10 }}><div className="bar-fill sd-grow" style={{ width: `${(r.a / r.t) * 100}%`, background: "#BDC1C6" }} /></div>
                <div className="bar"><div className="bar-fill sd-grow" style={{ width: `${(r.b / r.t) * 100}%`, background: "#34A853", ...d(i + 1) }} /></div>
              </div>
            ))}
            <div className="chips rise" style={{ ...d(5), marginBottom: 32 }}>
              {["Relevant to their chats", "Fresh and bright", "Preferred in every market"].map((t) => <p key={t} className="chip chip-green">{t}</p>)}
            </div>
            <p className="quote rise" style={{ ...d(6), fontSize: 25, borderColor: "#34A853" }}>“I’m more likely to share these on WhatsApp because they are closer to the topics that I’m interested in.” <span className="small">· Participant in Brazil</span></p>
          </div>
        </div>
      ),
    },
    {
      id: "calendar",
      tone: "tint",
      notes: [
        "With the everyday working, we turned to holidays. First, where? Data science pointed us to **Brazil, India, Indonesia and Mexico**: most of our activity, but AI image use was declining.",
        "Then, which holidays? Three teams shaped the list. WhatsApp’s holiday team shared past activations that did well, like stickers. Facebook’s cultural team, who feature holiday greetings in Feed, shared their insights. And our localization and translation partners, who are from these countries, gave us the holidays that matter most to them, from lived experience. That became one calendar of **15 holidays**. And we started with two: India’s and Indonesia’s Independence Days.",
      ],
      content: (
        <>
          <Head eyebrow="Prong 2 · Seasonal holiday content" mb={20}>We picked the markets, then the holidays</Head>
          <div className="fill">
            <div style={{ display: "grid", gridTemplateColumns: "430px 60px 500px 90px 1fr", alignItems: "stretch", height: 720 }}>
              <div className="rise" style={{ ...d(1), display: "flex", flexDirection: "column" }}>
                <p className="label" style={{ color: "#188038", height: 64 }}>1 · Where to focus</p>
                <div className="card" style={{ flex: 1, padding: 32, borderTop: "10px solid #34A853", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <p className="point-title" style={{ color: "#188038" }}>Data Science</p>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px 12px" }}>
                    {[["🇧🇷", "Brazil"], ["🇮🇳", "India"], ["🇮🇩", "Indonesia"], ["🇲🇽", "Mexico"]].map(([f, n]) => (
                      <div key={n}>
                        <p style={{ fontSize: 60, lineHeight: 1.1 }}>{f}</p>
                        <p className="point-title" style={{ fontSize: 26 }}>{n}</p>
                      </div>
                    ))}
                  </div>
                  <p className="small" style={{ fontSize: 24 }}>Most of our user activity, but <strong style={{ color: "#C5221F" }}>AI image use was declining</strong></p>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", paddingTop: 64 }}>
                <ArrowRight size={44} color="#5F6368" aria-hidden />
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <p className="label rise" style={{ ...d(2), color: "#1967D2", height: 64 }}>2 · Which holidays to celebrate</p>
                <div style={{ flex: 1, display: "grid", gridTemplateRows: "repeat(3, 1fr)", gap: 20 }}>
                  {[
                    { n: "WhatsApp holiday team", c: "#FBBC04", ink: "#B06000", t: "Past activations that did well, like stickers" },
                    { n: "Facebook cultural team", c: "#4285F4", ink: "#1967D2", t: "Insights from holiday greetings in Feed" },
                    { n: "Localization + translation", c: "#9177C7", ink: "#6B4FA8", t: "The holidays that matter most, from lived experience" },
                  ].map((q, i) => (
                    <div key={q.n} className="card rise" style={{ ...d(i + 2), padding: "20px 28px", borderLeft: `10px solid ${q.c}`, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                      <p className="point-title" style={{ fontSize: 28, color: q.ink }}>{q.n}</p>
                      <p className="small" style={{ fontSize: 24 }}>{q.t}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ paddingTop: 64 }}>
                <svg viewBox="0 0 90 656" width="90" height="656" fill="none" strokeWidth="4" aria-hidden>
                  <path d="M6 103 C50 103 30 328 72 328" stroke="#FBBC04" />
                  <path d="M6 553 C50 553 30 328 72 328" stroke="#9177C7" />
                  <path d="M6 328 H72" stroke="#4285F4" />
                  <path d="M66 316 L82 328 L66 340" stroke="#5F6368" />
                </svg>
              </div>
              <div className="rise" style={{ ...d(5), display: "flex", flexDirection: "column" }}>
                <p className="label" style={{ height: 64 }}>3 · Our seasonal calendar</p>
                <div className="card" style={{ flex: 1, padding: 32, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <p className="point-title" style={{ fontSize: 40 }}>15 holidays</p>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12 }}>
                    {Array.from({ length: 15 }, (_, i) => (
                      <div key={i} style={{ height: 72, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 42, lineHeight: 1, background: i < 2 ? "#E6F4EA" : "#F1F3F4", border: i < 2 ? "4px solid #34A853" : "2px solid #DADCE0" }}>
                        {["🇮🇳", "🇮🇩", "🪔", "🎆", "🎄"][i]}
                      </div>
                    ))}
                  </div>
                  <p className="small" style={{ fontSize: 24 }}>Including Diwali, Día de los Muertos, Ramadan, Christmas and more</p>
                  <div>
                    <p className="label" style={{ color: "#188038", fontSize: 22, marginBottom: 8 }}>First two launches</p>
                    <p className="point-title" style={{ fontSize: 26 }}>India’s Independence Day · Aug. 15</p>
                    <p className="point-title" style={{ fontSize: 26 }}>Indonesia’s Independence Day · Aug. 17</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      ),
    },
    {
      id: "prompts",
      notes: [
        "Three things made these work. First, **styled by research**: we wrote the prompt language to match the aesthetic UXR said users wanted, and held the holiday images to that style.",
        "Second, **culturally accurate**: localization and translation gave us symbols and concepts that resonate, like kipas fans and frangipani for Indonesia. Third, **safe to celebrate**: I set up legal, privacy and comms approvals to make sure no holiday had sensitive undertones, to flag risky content, and to check it against what’s happening in the world.",
      ],
      content: (
        <>
          <Head eyebrow="Prong 2 · Creating the holiday content">We designed a celebratory look for the Independence Days</Head>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 700px", gap: 80, flex: 1, minHeight: 0, alignItems: "center" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
              {[
                ["prompt-india-flag", "India", "Fireworks in the flag’s colors"],
                ["prompt-india-confetti", "India", "Saffron, cream and green confetti"],
                ["prompt-indonesia-flag", "Indonesia", "Red and white fireworks"],
                ["prompt-indonesia-kipas", "Indonesia", "Kipas fans and frangipani"],
              ].map(([src, m, t], i) => (
                <figure key={src} className="rise" style={d(i + 1)}>
                  <Img src={`${B}/${src}.png`} alt={`${m}: ${t}`} className="tile" style={{ width: "100%", height: 400 }} />
                  <p className="point-title" style={{ marginTop: 16, fontSize: 26 }}>{m}</p>
                  <p className="small" style={{ fontSize: 22 }}>{t}</p>
                </figure>
              ))}
            </div>
            <div className="points">
              <Point i={3} Icon={Palette} color="blue" title="1 · Styled by research">Prompt language matched the styles UXR said users wanted</Point>
              <Point i={4} Icon={Languages} color="yellow" title="2 · Culturally accurate">Localization chose resonant symbols and concepts</Point>
              <Point i={5} Icon={ShieldCheck} color="green" title="3 · Safe to celebrate">Legal, privacy and comms checks for sensitive holidays, risky content and world events</Point>
            </div>
          </div>
        </>
      ),
    },
    {
      id: "flag",
      tone: "tint",
      notes: [
        "Then, mid-launch, I noticed a problem. Globally, when people opened the chat menu, only **5% or fewer** tapped the AI image entry point. Marginal users might never find what we’d made.",
        "So with the motion design team, we turned that icon into an **animated flag** on each Independence Day. After it launched, click-through to AI images went up **20% in India and 25% in Indonesia**.",
      ],
      content: (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 620px", gap: 90, paddingRight: 70, height: "100%", alignItems: "center" }}>
          <div>
            <Head eyebrow="Prong 2 · A challenge mid-launch" mb={36}>Marginal users may miss our content</Head>
            <div className="rise" style={{ ...d(1), borderLeft: "8px solid #EA4335", paddingLeft: 28, marginBottom: 32 }}>
              <p className="label" style={{ color: "#C5221F", marginBottom: 8 }}>What I noticed</p>
              <p className="body">Globally, only <b className="c-ink">≤5%</b> of people who opened the chat menu tapped the AI image entry point</p>
            </div>
            <div className="rise" style={{ ...d(2), borderLeft: "8px solid #34A853", paddingLeft: 28, marginBottom: 44 }}>
              <p className="label" style={{ color: "#188038", marginBottom: 8 }}>What we did</p>
              <p className="body">An <b className="c-ink">animated flag</b> on that entry point for each Independence Day</p>
            </div>
            <p className="label rise" style={{ ...d(3), color: "#1967D2", marginBottom: 4 }}>After the flag launched</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
              <Stat i={3} value="+20%" label="click-through in India 🇮🇳" />
              <Stat i={4} value="+25%" label="click-through in Indonesia 🇮🇩" />
            </div>
          </div>
          <video className="shot rise" style={{ width: 620, height: "auto", ...d(2) }} src={`${B}/independence-day-flag-entry-point.mp4`} autoPlay muted loop playsInline aria-label="Tapping the flag in the attachment tray and creating an Independence Day image" />
        </div>
      ),
    },
    {
      id: "surfaces",
      notes: [
        "And we didn’t stop at the tray. The holiday content showed up **everywhere people create** AI images: in chat, calling backgrounds and Status.",
        "This is India’s set. Indonesia got its own. And each one launched **only where it’s celebrated**, so it always felt like it was made for you.",
      ],
      content: (
        <div style={{ display: "grid", gridTemplateColumns: "560px 1fr", gap: 90, height: "100%", alignItems: "center" }}>
          <div>
            <Head eyebrow="Prong 2 · In execution">It showed up everywhere people create</Head>
            <div className="points">
              <Point i={1} Icon={LayoutGrid} color="blue" title="Three AI image surfaces">Chat, calling backgrounds and Status.</Point>
              <Point i={2} Icon={MapPin} color="green" title="Only where it’s celebrated">India’s set launched in India, and Indonesia’s in Indonesia.</Point>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 36, justifyItems: "center" }}>
            {[
              ["surface-chat-india-android", "Chat", "Android"],
              ["surface-calling-india-ios", "Calling backgrounds", "iOS"],
              ["surface-status-india", "Status", "iOS"],
            ].map(([src, t, p], i) => (
              <figure key={src} className="rise" style={d(i + 2)}>
                <Img src={`${B}/${src}.jpg`} alt={`India Independence Day icebreakers in ${t}`} className="phone" style={{ width: 304, height: 650 }} />
                <p className="cap"><span style={{ color: "#202124" }}>{t}</span> · {p}</p>
              </figure>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: "impact",
      tone: "statement",
      notes: [
        "First, the India and Indonesia holiday activations drove a **70% increase** in daily active image prompting. Then, with everyday images plus holidays, daily prompting went from 4 million to **22.9 million**. Nearly six times.",
        "We couldn’t isolate each launch, but we saw daily prompting jump every time one went live. What made it a winning strategy was **designing for global appeal**: inspiring people, meeting them where they are, and staying relevant to how they actually use it.",
      ],
      content: (
        <>
          <Dots />
          <p className="eyebrow rise" style={d(0)}>The impact of both prongs · Spring to mid-December 2026</p>
          <h2 className="head rise" style={{ ...d(0), marginBottom: 64 }}>Daily prompting grew nearly 6×</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 64, marginBottom: 64 }}>
            <Stat light i={1} value="+70%" label="daily active image prompting from the India and Indonesia holidays" />
            <Stat light i={2} value="4M→22.9M" label="daily AI image prompting on WhatsApp overall" />
          </div>
          <p className="lede rise" style={{ ...d(4), paddingTop: 40, borderTop: "2px solid rgba(248,249,250,.3)", width: 1500 }}>
            <b style={{ color: "#F8F9FA" }}>What won:</b> designing for global appeal. Inspire people, meet them where they are, and stay relevant to how they actually chat.
          </p>
        </>
      ),
    },
  ],
};
