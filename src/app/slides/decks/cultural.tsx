import { ArrowDown, ArrowDownRight, ArrowRight, CalendarHeart, Check, Heart, Languages, LayoutGrid, MapPin, MessageCircleOff, Palette, PartyPopper, Pizza, ScanSearch, ShieldCheck } from "lucide-react";
import { Fragment } from "react";
import { Cover, d, Dots, Head, Img, Point, Stat, type Deck } from "../kit";
import { CulturalCampaignsPreview } from "../../components/ThumbnailPreviews";

const B = "/work/whatsapp-genai-cultural-campaigns";

export const cultural: Deck = {
  slug: "cultural-campaigns",
  title: "Making WhatsApp’s GenAI Expressions truly global",
  blurb: "4M → 22.9M daily prompting",
  preview: <CulturalCampaignsPreview />,
  slides: [
    {
      id: "cover",
      notes:
        "This is the story of how I made WhatsApp’s AI image creation hub feel like it was built for our biggest markets, not just the US. I founded the AI image model team that made it happen, and daily prompting grew from 4 million to 22.9 million.",
      content: (
        <Cover
          eyebrow="Case study · WhatsApp · AI images"
          title={<>Making GenAI expressions <span className="c-blue">truly global</span></>}
          lede="Turning a US-centric AI image hub into one that our top markets wanted to send in chat."
          chips={[["Founder, AI image model team", "blue"], ["India + Indonesia", "green"], ["~6× daily prompting", "yellow"]]}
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
      notes:
        "In early 2026, AI image creation was slipping in our non-US markets. Daily active prompting, the number of AI image prompts we get a day, was down 4% outside the US. It was lagging even in India and Indonesia, where WhatsApp features usually win. So I audited what people saw when they opened the hub. Our inspiration prompts leaned on US pop culture, like red carpets and superheroes. We were asking the world to create images that had little to do with their lives.",
      content: (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 400px", gap: 110, height: "100%", alignItems: "center" }}>
          <div>
            <Head eyebrow="The problem" mb={48}>AI image creation was slipping<br />in our non‑US markets</Head>
            <div className="rise" style={{ ...d(1), display: "flex", alignItems: "center", gap: 36, marginBottom: 56 }}>
              <p className="big c-red" style={{ whiteSpace: "nowrap" }}>−4%</p>
              <div>
                <p className="lede" style={{ color: "#202124", fontWeight: 600 }}>daily active prompting outside the US</p>
                <p className="body">The number of AI image prompts we get a day, in early 2026</p>
              </div>
            </div>
            <div className="points">
              <Point i={2} Icon={ArrowDownRight} color="red" title="Lagging where we usually win">India and Indonesia, two of WhatsApp’s strongest markets.</Point>
              <Point i={3} Icon={ScanSearch} color="yellow" title="Inspiration that didn’t translate">Our prompts leaned on US pop culture, like the Oscars and superheroes.</Point>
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
      notes:
        "To find out why, UX Research ran a study with 41 WhatsApp users in Brazil, India, Indonesia and Egypt. They looked at the inventory you just saw. They weren’t sharing for two reasons. First, it was irrelevant to their everyday chats, so there was no reason to send it to family and friends. Second, it was stylistically off: too dark, aggressive, fake and too complex. What they wanted was playful, fresh and relatable: happy people, celebrations, real emotion. So promotion alone wouldn’t fix this. We had to change the inventory itself.",
      content: (
        <>
          <Head eyebrow="What users told us" mb={20}>Our images didn’t fit the chats people were having</Head>
          <p className="lede rise" style={d(1)}>UX Research study with 41 WhatsApp users in Brazil, India, Indonesia and Egypt</p>
          <div className="fill">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
              <div className="card rise" style={{ ...d(2), borderTop: "12px solid #EA4335" }}>
                <p className="label" style={{ color: "#C5221F" }}>Why they weren’t sharing</p>
                <div className="points" style={{ gap: 28, margin: "28px 0 32px" }}>
                  <Point Icon={MessageCircleOff} color="red" title="Irrelevant to everyday chats">Not what they talk about with family and friends, so no reason to send it.</Point>
                  <Point Icon={Palette} color="red" title="Stylistically off">
                    The images felt:
                    <div className="chips" style={{ marginTop: 16 }}>
                      {["Too dark", "Aggressive", "Fake", "Too complex"].map((t) => <p key={t} className="chip chip-red" style={{ padding: "8px 18px", fontSize: 22 }}>{t}</p>)}
                    </div>
                  </Point>
                </div>
              </div>
              <div className="card rise" style={{ ...d(3), borderTop: "12px solid #34A853" }}>
                <p className="label" style={{ color: "#188038" }}>What they wanted instead</p>
                <div className="points" style={{ gap: 28, margin: "28px 0 32px" }}>
                  <Point Icon={Heart} color="green" title="Relatable, with real emotion">Human experiences they recognize from their own lives.</Point>
                  <Point Icon={Palette} color="green" title="Playful, fresh styles">Not the serious, gritty look of our existing images.</Point>
                </div>
                <div className="chips">
                  {["Happy people", "Celebrations", "Relatable moments"].map((t) => <p key={t} className="chip chip-green">{t}</p>)}
                </div>
              </div>
            </div>
            <p className="quote rise" style={{ ...d(4), marginTop: 44, fontSize: 34, borderColor: "#1967D2" }}>To win outside the US, we had to change the inventory itself.</p>
          </div>
        </>
      ),
    },
    {
      id: "holiday-insight",
      notes:
        "So the inventory had to change. But it wasn’t our only problem. In a survey of about 1,000 WhatsApp users, the share who felt they needed AI features dropped from 49% to 45%. People didn’t have a reason to create. Then our data science partners showed us when they do: image creation rises around every popular holiday, and holidays are the biggest motivator for new users to try it. So we could give people that reason, with seasonal content for the holidays they already celebrate, like Christmas, Diwali and Día de los Muertos.",
      content: (
        <>
          <Head eyebrow="The second finding">People also needed a reason to create</Head>
          <div className="fill">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
              <div className="card rise" style={{ ...d(1), borderTop: "12px solid #EA4335" }}>
                <p className="label" style={{ color: "#C5221F" }}>Fewer people saw a need for AI</p>
                <p className="mid c-red" style={{ margin: "36px 0 28px", whiteSpace: "nowrap" }}>49% → 45%</p>
                <p className="body">felt they needed AI features, in a survey of about 1,000 WhatsApp users</p>
              </div>
              <div className="card rise" style={{ ...d(2), borderTop: "12px solid #34A853" }}>
                <p className="label" style={{ color: "#188038" }}>What data science found</p>
                <p className="point-title" style={{ fontSize: 38, margin: "32px 0 24px" }}><span className="c-green">Holidays</span> are the biggest motivator for new users to try AI images</p>
                <p className="body">Image creation rose globally around every popular holiday.</p>
              </div>
            </div>
            <div className="card flat rise" style={{ ...d(3), marginTop: 40, display: "flex", justifyContent: "space-between", gap: 40, alignItems: "center", borderColor: "#1967D2" }}>
              <p className="point-title" style={{ fontSize: 34 }}>The solution: seasonal holiday content</p>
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
      notes:
        "So we had two findings: the everyday images weren’t worth sending, and people needed a reason to create. I set up a two-pronged strategy, one prong for each. First, create a new everyday inventory that’s relevant enough to send in a chat. Second, create seasonal holiday content for the moments when people are most likely to create. I’ll start with the inventory.",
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
      notes:
        "Prong one was a new inventory: about 50 icebreakers in three categories, all based on what users said they’d share. Human emotions, special moments and everyday delight. But no team owned AI image production, so to make it I built one. Our illustrators were doing iconography, brand and marketing work. I convinced them to become an AI art studio. I set them up on internal playgrounds, taught them prompting structures, and set the goals for what the new inventory needed to be.",
      content: (
        <>
          <Head eyebrow="Prong 1 · A new everyday inventory" mb={32}>We created ~50 new images people would want to send</Head>
          <div className="rise" style={{ ...d(1), display: "grid", gridTemplateColumns: "1fr 44px 1.25fr 44px 1fr", gap: 20, alignItems: "center" }}>
            {[
              { l: "Who made it", c: "#5F6368", t: "Our in-house illustrators", x: "They’d done iconography, brand and marketing illustration" },
              { l: "How I led them", c: "#1967D2", t: "", x: "", list: ["Set them up on internal playgrounds", "Taught them prompting structures", "Set the goals"] },
              { l: "What they became", c: "#188038", t: "Our first AI art studio", x: "Creating across three categories users said they’d share" },
            ].flatMap((b, i) => [
              ...(i ? [<ArrowRight key={`a${b.l}`} size={44} color="#5F6368" aria-hidden />] : []),
              <div key={b.l} className="card" style={{ padding: "24px 28px", height: "100%", borderTop: `8px solid ${b.c}` }}>
                <p className="label" style={{ color: b.c }}>{b.l}</p>
                {b.list ? (
                  b.list.map((t) => (
                    <p key={t} style={{ display: "flex", gap: 12, alignItems: "center", fontSize: 26, fontWeight: 600, lineHeight: 1.45 }}><Check size={24} color={b.c} strokeWidth={3} aria-hidden />{t}</p>
                  ))
                ) : (
                  <>
                    <p className="point-title">{b.t}</p>
                    <p className="small">{b.x}</p>
                  </>
                )}
              </div>,
            ])}
          </div>
          <div className="fill">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }}>
              {[
                { Icon: Heart, color: "red" as const, name: "Human emotions", why: "To react to what just happened in the chat", tiles: ["emo-cozy-hug", "emo-surprised-bunny"] },
                { Icon: PartyPopper, color: "yellow" as const, name: "Special moments", why: "To mark birthdays, parties and greetings with friends and family", tiles: ["childs-birthday", "confetti-presents"] },
                { Icon: Pizza, color: "green" as const, name: "Everyday delight", why: "Food and home, so it feels part of daily life", tiles: ["pizza", "picnic"] },
              ].map((c, i) => (
                <div key={c.name} className="card rise" style={{ ...d(i + 2), padding: 28, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <Point Icon={c.Icon} color={c.color} title={c.name}>{c.why}</Point>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 24 }}>
                    {c.tiles.map((t) => <Img key={t} src={`${B}/tile-${t}.jpg`} alt="" className="tile" style={{ width: "100%", height: 200 }} />)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      ),
    },
    {
      id: "validated",
      notes:
        "So did the new inventory work? In interviews across Brazil, India and Indonesia, participants compared the before and after, and the after scored higher on relevance and preferred style. Among AI image users, those who preferred it for sharing on WhatsApp went from 7 to 17 out of 21. Among non-users, from 2 to 14 out of 17. It’s a small, directional study, but people in every market preferred the new images. So prong one was working.",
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
      notes:
        "The new inventory gave people everyday reasons to create. Prong two was the moments they’re most motivated to: holidays. I didn’t want to guess which ones, so I asked four partners. Data science showed where people message most, and where we could convert them to AI. Facebook’s cultural activations team shared which holiday greetings performed best. WhatsApp marketing shared their sticker campaign results, like Diwali. And our translators, who come from these markets, named the holidays that matter most. Four markets were on every list, and we started with India’s and Indonesia’s Independence Days.",
      content: (
        <>
          <Head eyebrow="Prong 2 · Seasonal holiday content" mb={20}>Next, we chose which holidays to create for</Head>
          <p className="lede rise" style={d(1)}>In high-growth markets, people used AI images to celebrate: festival greetings, holiday stickers and patriotic images.</p>
          <div className="fill">
            <div style={{ display: "grid", gridTemplateColumns: "1130px 1fr", gap: 56, alignItems: "center" }}>
              <div className="rise" style={{ ...d(1), position: "relative", height: 540 }}>
                {[
                  { n: "Data Science", c: "#34A853", ink: "#188038", x: 0, y: 0, t: "Where people message most, and our biggest chances to convert them to AI" },
                  { n: "FB Cultural Activations", c: "#4285F4", ink: "#1967D2", x: 1, y: 0, t: "Which holiday greetings did best in our target countries" },
                  { n: "WhatsApp Marketing", c: "#FBBC04", ink: "#B06000", x: 0, y: 1, t: "Results from their holiday sticker campaigns, like Diwali" },
                  { n: "Translation + Localization", c: "#9177C7", ink: "#6B4FA8", x: 1, y: 1, t: "Translators from these markets named the holidays that matter most" },
                ].map((q) => (
                  <Fragment key={q.n}>
                    <div style={{ position: "absolute", left: 305 + q.x * 200, top: 10 + q.y * 200, width: 320, height: 320, borderRadius: "50%", background: `${q.c}22`, border: `4px solid ${q.c}` }} />
                    <div style={{ position: "absolute", [q.x ? "right" : "left"]: 0, top: 40 + q.y * 280, width: 280 }}>
                      <p className="point-title" style={{ fontSize: 26, color: q.ink }}>{q.n}</p>
                      <p className="small" style={{ fontSize: 23 }}>{q.t}</p>
                    </div>
                  </Fragment>
                ))}
                <div className="card pop" style={{ ...d(3), position: "absolute", left: 425, top: 185, width: 280, padding: 22, textAlign: "center" }}>
                  <p className="label" style={{ fontSize: 20, marginBottom: 8 }}>On all 4 lists</p>
                  <p className="point-title" style={{ fontSize: 26 }}>Brazil · India · Indonesia · Mexico</p>
                </div>
              </div>
              <div className="points">
                <p className="label rise" style={d(2)}>First launches</p>
                {[["🇮🇳", "India’s Independence Day", "Aug. 15"], ["🇮🇩", "Indonesia’s Independence Day", "Aug. 17"]].map(([f, n, dt], i) => (
                  <div key={n} className="card rise" style={{ ...d(i + 3), display: "flex", gap: 28, alignItems: "center", padding: 28 }}>
                    <p style={{ fontSize: 72, lineHeight: 1 }}>{f}</p>
                    <div><p className="point-title">{n}</p><p className="small">{dt}</p></div>
                  </div>
                ))}
                <p className="body rise" style={d(5)}>Each launched only in the country that celebrates it.</p>
              </div>
            </div>
          </div>
        </>
      ),
    },
    {
      id: "prompts",
      notes:
        "With our first two holidays chosen, my team designed a look for each one. We set the color palette and composition, so the images felt beautiful and celebratory: fireworks and confetti in each flag’s colors. We also worked with our localization team to understand the common concepts people connect with each holiday, like kipas, traditional fans, and frangipani flowers for Indonesia. Then every prompt and image went through checks I set up for legal, privacy, comms and cultural fit, to catch insensitive content and anything that might pose a risk.",
      content: (
        <>
          <Head eyebrow="Prong 2 · Creating the holiday content">We designed a celebratory look for each holiday</Head>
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
              <Point i={3} Icon={Palette} color="blue" title="A beautiful, celebratory style">My team set the color palette and composition for each holiday.</Point>
              <Point i={4} Icon={Languages} color="yellow" title="Concepts people recognize">We worked with localization to find common ways to illustrate each holiday.</Point>
              <Point i={5} Icon={ShieldCheck} color="green" title="Reviewed before launch">I set up legal, privacy, comms and cultural fit checks to catch insensitive or risky content.</Point>
            </div>
          </div>
        </>
      ),
    },
    {
      id: "flag",
      tone: "tint",
      notes:
        "Now we had the content, but it only works if people find it, and only 5% or fewer of people who opened the attachment tray tapped AI Images. So with motion design, we swapped the AI Images icon for an animated national flag on each Independence Day. Taps on the icon went up 20% in India and 25% in Indonesia.",
      content: (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 620px", gap: 90, paddingRight: 70, height: "100%", alignItems: "center" }}>
          <div>
            <Head eyebrow="Prong 2 · Getting it seen">Then a flag led people to it</Head>
            <p className="lede rise" style={{ ...d(1), marginBottom: 48 }}>Only <b className="c-ink">5% or fewer</b> tapped AI Images in the attachment tray. So with motion design, we turned its icon into an animated flag on each Independence Day. Tapping it opened the holiday icebreakers.</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
              <Stat i={2} value="+20%" label="taps on the icon in India 🇮🇳" />
              <Stat i={3} value="+25%" label="taps on the icon in Indonesia 🇮🇩" />
            </div>
          </div>
          <video className="shot rise" style={{ width: 620, height: "auto", ...d(2) }} src={`${B}/independence-day-flag-entry-point.mp4`} autoPlay muted loop playsInline aria-label="Tapping the flag in the attachment tray and creating an Independence Day image" />
        </div>
      ),
    },
    {
      id: "surfaces",
      notes:
        "And chat wasn’t the only place people met it. The holiday icebreakers showed up on all three surfaces where people create AI images: chat, calling backgrounds and Status. This is India’s set. Indonesia got its own, with its flag, kipas fans and frangipani. Each one launched only in the country that celebrates the holiday, so nobody in the US saw India’s Independence Day.",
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
      notes:
        "So, both prongs together. From the spring refresh through the holiday launches into mid-December, daily AI image prompting grew from 4 million to 22.9 million, nearly six times. In our first holiday month, non-US daily users rose 70%, and the 4% decline in non-US daily active prompting turned around. Every holiday after that added its own spike. We couldn’t isolate each launch’s effect, so we tracked top-line daily prompting, which jumped as each one went live. The lesson: relevance beats reach. Make content people actually want to send, then meet them at their moments.",
      content: (
        <>
          <Dots />
          <p className="eyebrow rise" style={d(0)}>The impact of both prongs · Spring to mid-December 2026</p>
          <h2 className="head rise" style={{ ...d(0), marginBottom: 64 }}>Daily prompting grew nearly 6×</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr", gap: 64, marginBottom: 64 }}>
            <Stat light i={1} value="4M→22.9M" label="daily AI image prompting on WhatsApp" />
            <Stat light i={2} value="+70%" label="non-US daily users in our first holiday month" />
            <Stat light i={3} value="−4% → ↑" label="non-US daily active prompting (AI image prompts a day)" />
          </div>
          <p className="lede rise" style={{ ...d(4), paddingTop: 40, borderTop: "2px solid rgba(248,249,250,.3)", width: 1500 }}>
            <b style={{ color: "#F8F9FA" }}>The lesson:</b> relevance beats reach. Make content people want to send, then meet them at the moments they celebrate.
          </p>
        </>
      ),
    },
  ],
};
