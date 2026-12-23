import type { ReactNode } from "react";
import { ArrowDown, ArrowRight, CalendarClock, Check, Database, Eye, KeyRound, Lock, Megaphone, Newspaper, NotebookPen, Users } from "lucide-react";
import { CardPoint, Cover, d, Dots, Head, Img, InShort, Point, Step, type Deck } from "../kit";
import { MusePreview } from "../../components/ThumbnailPreviews";

const B = "/work/muse-whatsapp";

const test = [
  { t: "Meet Muse, the AI you can customize", a: "Customization: name it, design its avatar", v: 59, tier: 1 },
  { t: "Meet Muse, your new personal AI agent", a: "Specific tasks: canceling subscriptions, catching price drops", v: 59, tier: 1 },
  { t: "Meet Muse, your new personal AI agent", a: "Everyday tasks: reservations, groceries", v: 51, tier: 2 },
  { t: "Your life, handled", a: "Abstract", v: 47, tier: 3 },
  { t: "Your to-dos, handled", a: "Abstract", v: 39, tier: 3 },
  { t: "Let Muse take things off your plate", a: "Abstract", v: 29, tier: 3 },
];

type Span = [top: number, bottom: number];

/**
 * The phone on the left and its surface on the right. The framework parts are stacked in the same order as on
 * screen, and each one has a line to the words it became. `spans` are the y-ranges of those words on the phone.
 */
function SurfaceCallouts({ src, alt, phoneWidth, textX, spans, useCases, children }: {
  src: string; alt: string; phoneWidth: number; textX: Span; spans: Span[]; useCases: string; children: ReactNode;
}) {
  // The text column starts at the same x on every slide, whatever the phone's width.
  const W = 1664, H = 840, COL = 570, ROW = 88, TOP = 470;
  const parts = [
    ["Header", "#4285F4", "New: Meet Muse, your personal AI agent"],
    ["Leading line", "#34A853", "Hand off everyday tasks"],
    ["Use cases", "#FBBC04", useCases],
    ["CTA", "#EA4335", "Try Muse"],
  ];
  return (
    <div style={{ height: "100%", display: "flex", alignItems: "center" }}>
      <div style={{ position: "relative", width: W, height: H, flexShrink: 0 }}>
        <div style={{ position: "absolute", left: COL, top: 0, width: W - COL }}>{children}</div>
        <Img src={src} alt={alt} className="phone rise" style={{ position: "absolute", left: 0, top: 0, width: phoneWidth, height: H, borderRadius: 44, ...d(1) }} />
        <p className="label rise" style={{ position: "absolute", left: COL, top: TOP - 44, fontSize: 20, ...d(3) }}>How the framework shows up</p>
        {parts.map(([part, color, copy], i) => (
          <div key={part} className="rise" style={{ position: "absolute", left: COL, top: TOP + i * ROW, width: W - COL, height: ROW, display: "flex", alignItems: "center", ...d(3) }}>
            <div style={{ borderLeft: `6px solid ${color}`, paddingLeft: 18, whiteSpace: "nowrap" }}>
              <p className="small" style={{ fontSize: 20 }}>{part}</p>
              <p style={{ fontSize: 26, fontWeight: 600, lineHeight: 1.3, color: "#202124" }}>{copy}</p>
            </div>
          </div>
        ))}
        <svg className="rise" width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, pointerEvents: "none", ...d(3) }} aria-hidden>
          {parts.map(([part, color], i) => {
            const [t, btm] = spans[i];
            const y0 = TOP + i * ROW + ROW / 2, y1 = (t + btm) / 2;
            const x1 = textX[1], mid = (COL + phoneWidth) / 2;
            return (
              <g key={part}>
                <rect x={textX[0]} y={t} width={textX[1] - textX[0]} height={btm - t} rx={4} fill={color} opacity={part === "CTA" ? 0.12 : 0.22} />
                <path d={`M ${COL} ${y0} C ${mid} ${y0}, ${mid} ${y1}, ${phoneWidth} ${y1} L ${x1} ${y1}`} fill="none" stroke={color} strokeWidth={3} />
                <rect x={x1 - 2.5} y={t} width={5} height={btm - t} rx={2.5} fill={color} />
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

export const muse: Deck = {
  slug: "muse",
  title: "Driving Muse engagement on WhatsApp",
  blurb: "0 → 4M in 1.5 months",
  preview: <MusePreview />,
  slides: [
    {
      id: "cover",
      notes: [
        "Muse is Meta’s new personal AI agent, and my job was to get **WhatsApp users to start using it**.",
        "That took two things: upsells that made people **want to try it**, and privacy notices that made them **feel safe** doing it. I led content design across five teams, and we had seven business days.",
      ],
      content: (
        <Cover
          eyebrow="Case study · WhatsApp · Muse"
          title={<>Driving <span className="c-blue">Muse</span> engagement on WhatsApp</>}
          lede="The goal: get WhatsApp users to start using our new personal AI agent, through upsells and privacy notices."
          chips={[["Content Design Lead", "blue"], ["5 teams", "green"], ["7 business days", "yellow"]]}
          art={<Img src={`${B}/muse-channel-promo.jpg`} alt="WhatsApp channel post introducing Muse, with a Try Muse button" className="phone pop" style={{ position: "absolute", left: 1300, top: 100, width: 399, height: 880, borderRadius: 46, transform: "rotate(3deg)", ...d(2) }} />}
        />
      ),
    },
    {
      id: "in-short",
      tone: "statement",
      notes: [
        "Here’s the short version. Seven days. No WhatsApp research. So I wrote the **Muse writing playbook**, and we used it to launch promotions across WhatsApp.",
        "A month and a half later, Muse hit **4 million daily prompts** from WhatsApp. Here’s how it happened.",
      ],
      content: (
        <InShort
          art={
            <>
              <div className="card rise" style={{ ...d(2), width: 270, padding: 28 }}>
                <p className="mid c-blue" style={{ textAlign: "center" }}>7</p>
                <p className="point-title" style={{ textAlign: "center", fontSize: 26, marginBottom: 20 }}>business days</p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 8, marginTop: 20 }}>
                  {Array.from({ length: 10 }, (_, i) => (
                    <div key={i} style={{ height: 52, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", background: i < 7 ? "#CEEAD6" : "#F1F3F4" }}>
                      {i < 7 && <Check size={24} color="#188038" strokeWidth={3} aria-hidden />}
                    </div>
                  ))}
                </div>
              </div>
              <ArrowRight size={56} color="#FDE293" aria-hidden />
              <Img src={`${B}/muse-announcement.jpg`} alt="WhatsApp message introducing Muse, with a Try Muse button" className="phone rise" style={{ width: 330, height: 616, ...d(3) }} />
            </>
          }
        >
          In 7 days, I created a <span className="c-sun">Muse writing playbook</span> for promotions across WhatsApp, helping Muse hit <span className="c-sun">4M daily prompts</span> in 1.5 months.
        </InShort>
      ),
    },
    {
      id: "ask",
      notes: [
        "It started with a big ask. Leadership, including Mark Zuckerberg, wanted people to **download Muse and talk to it right from WhatsApp**. That meant new entry points and new promotions.",
        "Then the launch moved up by a couple of months. Suddenly I had seven business days, and **no research, no testing and no playbook** for how to write about Muse.",
      ],
      content: (
        <>
          <Head eyebrow="The ask">Launch Muse on WhatsApp, fast</Head>
          <div className="fill"><p className="lede rise" style={{ ...d(1), width: 1560, marginBottom: 56 }}>Leadership wanted new entry points and promotions that got WhatsApp users to <b style={{ color: "#202124" }}>download Muse and talk to it from WhatsApp</b>. Then the launch moved up a couple of months.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 36 }}>
            <CardPoint i={2} Icon={CalendarClock} color="red" title="7 business days"><p>To build the content strategy for launch.</p></CardPoint>
            <CardPoint i={3} Icon={Database} color="yellow" title="No WhatsApp data"><p>No time for new UX research or content testing.</p></CardPoint>
            <CardPoint i={4} Icon={NotebookPen} color="blue" title="No playbook"><p>No content system for writing about Muse.</p></CardPoint>
          </div></div>
        </>
      ),
    },
    {
      id: "space",
      tone: "tint",
      notes: [
        "What I did have was this. The Muse team shared their education screen as a reference, but it could only take us so far.",
        "They had a **whole bottom sheet**. We had far less space, so every word had to earn its place with a WhatsApp audience. And their screen **had no hook**, because it didn’t need one. Those people had already decided to sign up. Ours hadn’t, and we had a couple of seconds to stop them. **We needed our own hook.**",
      ],
      content: (
        <div style={{ display: "grid", gridTemplateColumns: "640px 350px 1fr", gap: 72, height: "100%", alignItems: "center" }}>
          <div>
            <Head eyebrow="The challenge" mb={28}>The Muse app’s education screen could only take us so far</Head>
            <p className="body rise" style={{ ...d(1), marginBottom: 44 }}>The Muse team gave us a reference for selling Muse in WhatsApp, but it had two problems.</p>
            <div className="points">
              <Step i={2} n={1} color="blue" title="We had far less space"><p className="small">We had to be selective with our words and ensure they resonated with a WhatsApp audience.</p></Step>
              <Step i={3} n={2} color="red" title="It had no hook"><p className="small">Their users had already decided to sign up. We had seconds to make people stop and read.</p></Step>
            </div>
          </div>
          <figure className="rise" style={d(1)}>
            <p className="label" style={{ textAlign: "center", marginBottom: 16 }}>Their education screen</p>
            <div style={{ position: "relative" }}>
              <Img src={`${B}/central-signup-education.jpg`} alt="Muse app education screen titled A few things to know, filled with education, terms and privacy information" className="phone" style={{ width: 350, height: 778 }} />
              <div className="pop" style={{ ...d(4), position: "absolute", left: "10%", top: "19.8%", width: "80%", height: "5.6%", border: "4px dashed #EA4335", borderRadius: 12, boxSizing: "border-box" }} />
              <p className="chip chip-red pop" style={{ ...d(4), position: "absolute", right: -28, top: "13.2%", fontSize: 22, padding: "8px 18px" }}>No hook</p>
            </div>
            <p className="cap">Seen once people are signing up</p>
          </figure>
          <figure className="rise" style={d(3)}>
            <p className="label" style={{ textAlign: "center", marginBottom: 16 }}>Our WhatsApp banner</p>
            <div style={{ position: "relative" }}>
              <Img src={`${B}/meta-ai-chat-banner.png`} alt="Small Muse banner at the top of a WhatsApp chat: Meet Muse, your new AI agent" className="shot" style={{ width: "100%", height: "auto" }} />
              <div className="pop" style={{ ...d(5), position: "absolute", left: "9.8%", top: "50.5%", width: "51.5%", height: "14%", border: "4px solid #34A853", borderRadius: 10, boxSizing: "border-box" }} />
              <p className="chip chip-green pop" style={{ ...d(5), position: "absolute", left: "37%", top: "25%", fontSize: 21, padding: "7px 18px" }}>Our hook</p>
            </div>
            <p className="cap">Shows up suddenly, with seconds to land</p>
          </figure>
        </div>
      ),
    },
    {
      id: "test",
      notes: [
        "But I didn’t want to guess at it. I’d heard a **Facebook team** had tested content variants earlier in the year, so I went and found the data. Six headlines, 734,000 people, and only the words changed.",
        "The top three all opened the same way: **“Meet Muse.”** Specific tasks, like canceling subscriptions, beat everyday ones, like groceries. And the abstract headlines? Dead last.",
      ],
      content: (
        <>
          <Head eyebrow="What I did with no time or research" mb={20}>I anchored our content in a Facebook test</Head>
          <p className="lede rise" style={d(1)}>A Facebook team had tested content variants earlier in the year, so I had <b className="c-ink">some data</b> to start from.</p>
          <div className="fill">
            <div className="card rise" style={{ ...d(1), marginTop: 24, padding: "28px 44px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
                <p className="label">Taps per 10,000 people who saw each headline</p>
                <p className="label">Facebook feed · 734K people</p>
              </div>
              {test.map((r, i) => (
                <div key={i} style={{ display: "grid", gridTemplateColumns: "640px 1fr 70px", gap: 28, alignItems: "center", marginBottom: i < 5 ? 14 : 0 }}>
                  <p style={{ fontSize: 26, fontWeight: r.tier < 3 ? 600 : 400, color: r.tier < 3 ? "#202124" : "#5F6368" }}>“{r.t}”<span className="small" style={{ display: "block", fontSize: 23, fontWeight: 400 }}>{r.a.includes(": ") ? <><b className="c-ink">{r.a.split(": ")[0]}:</b> {r.a.split(": ")[1]}</> : r.a}</span></p>
                  <div className="bar"><div className="bar-fill sd-grow" style={{ width: `${(r.v / 60) * 100}%`, background: r.tier === 1 ? "#34A853" : r.tier === 2 ? "#81C995" : "#BDC1C6", ...d(i) }} /></div>
                  <p style={{ fontSize: 28, fontWeight: 700, color: r.tier < 3 ? "#188038" : "#5F6368" }}>{r.v}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      ),
    },
    {
      id: "principles",
      tone: "tint",
      notes: [
        "That gave me three principles. **Name the product first**, because “Meet Muse” won. **Name the tasks**, because specific beat general. And **promise clear outcomes**, because “take things off your plate” sounds nice, but it doesn’t tell you anything.",
        "In other words, **say what people will get, not how they’ll feel.**",
      ],
      content: (
        <>
          <Head eyebrow="From data to content principles">Three content principles from the data</Head>
          <div className="fill">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 36 }}>
              {[
                ["1", "blue", "Top headlines opened with “Meet Muse”", "Name the product first", "Users were drawn to promotions with a clear name and branding."],
                ["2", "green", "Specific descriptions got more taps with the same headline", "Name tasks and use cases", "Show what people can hand off."],
                ["3", "red", "Aspirational headlines got the fewest taps", "Promise clear outcomes, not abstract feelings", "“Take things off your plate” was too vague."],
              ].map(([n, c, finding, t, b], i) => (
                <div key={n} className="rise" style={{ ...d(i + 1), display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div className="card flat" style={{ width: "100%", height: 236, padding: "28px 36px", borderColor: "#AECBFA" }}>
                    <p className="label">What the data showed</p>
                    <p className={`c-${c}`} style={{ fontSize: 34, fontWeight: 600, lineHeight: 1.25 }}>{finding}</p>
                  </div>
                  <ArrowDown size={40} color="#5F6368" style={{ margin: "16px 0" }} aria-hidden />
                  <div className="card" style={{ width: "100%", flex: 1, display: "flex", gap: 22 }}>
                    <p className={`step s-${c}`}>{n}</p>
                    <div>
                      <p className="label">Principle</p>
                      <p className="point-title" style={{ fontSize: 32 }}>{t}</p>
                      <p className="small">{b}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <p className="quote rise" style={{ ...d(4), marginTop: 36, fontSize: 32 }}>Say what people will get, not how they’ll feel.</p>
          </div>
        </>
      ),
    },
    {
      id: "framework",
      notes: [
        "Then I turned those principles into something we could write with, fast. **Four parts.** Say hello: “Meet Muse.” Say what it does: “Hand off everyday tasks.” Show how: email, calendar, reservations. Then ask: “Try Muse.”",
        "Each part was a choice. We led with handing off tasks, not personalization, so Muse isn’t mistaken for a different product. The use cases came from past WhatsApp research. And “Try Muse” was simple, active and on brand.",
      ],
      content: (
        <>
          <Head eyebrow="The writing framework">Four consistent parts, many variations</Head>
          <p className="lede rise" style={{ ...d(1), width: 1560 }}>We drew from this framework to write <b style={{ color: "#202124" }}>all the promotional copy</b> across the chat surfaces we needed to launch fast.</p>
          <div className="fill">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px 40px" }}>
              {[
                [1, "blue", "Header", "New: Meet Muse, your personal AI agent", "Locked brand descriptor + tested opener"],
                [2, "green", "Leading line", "Hand off everyday tasks…", "Chosen as the hero use case over personalization. So this personal AI agent isn’t mistaken for a different product."],
                [3, "yellow", "Use cases, in order", "Email + calendar · booking reservations", "Validated by past WhatsApp research on what users would want AI to do. We added tracking prices, another popular use case, when there was room."],
                [4, "red", "One clear CTA", "Try Muse", "Chosen from 4 options with content designers across Meta: simple, action-oriented and on brand"],
              ].map(([n, c, t, copy, why], i) => (
                <div key={n as number} className="card rise" style={{ ...d(i + 1), display: "flex", gap: 24 }}>
                  <p className={`step s-${c}`}>{n}</p>
                  <div>
                    <p className="label" style={{ marginBottom: 8 }}>{t}</p>
                    <p className="point-title" style={{ fontSize: 32 }}>{copy}</p>
                    <p className="small">{why}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      ),
    },
    {
      id: "official-chat",
      tone: "tint",
      notes: [
        "So here it is in the real world. We started with the **official WhatsApp chat**, because people open it on purpose to find out what’s new. They’re already curious.",
        "And because there’s room for a full message, you can see **all four parts** at work, from “Meet Muse” down to “Try Muse.”",
      ],
      content: (
        <SurfaceCallouts
          src={`${B}/muse-announcement.jpg`}
          alt="Official WhatsApp chat message announcing Muse with a Try Muse button"
          phoneWidth={450}
          textX={[26, 342]}
          spans={[[490, 537], [541, 563], [566, 640], [766, 794]]}
          useCases="Managing your email, booking reservations, and tracking prices"
        >
          <Head eyebrow="In execution · Surface 1 of 5">The official WhatsApp chat</Head>
          <div className="points">
            <Point i={1} Icon={Megaphone} color="green" title="Where WhatsApp announces new features">Our first major Muse promotion ran here.</Point>
            <Point i={2} Icon={Eye} color="blue" title="A high-intent space">People open it on purpose to learn what’s new.</Point>
          </div>
        </SurfaceCallouts>
      ),
    },
    {
      id: "channel",
      tone: "tint",
      notes: [
        "Then we went bigger. WhatsApp’s own channel has **234 million followers**.",
        "It’s a busy feed, and our post sat right next to other updates. So we kept it familiar: the same four parts, mirroring the official chat. **Wherever you met Muse, you heard the same story.**",
      ],
      content: (
        <SurfaceCallouts
          src={`${B}/muse-channel-promo.jpg`}
          alt="WhatsApp channel post introducing Muse, with a Try Muse button"
          phoneWidth={381}
          textX={[26, 350]}
          spans={[[640, 658], [660, 678], [680, 719], [760, 782]]}
          useCases="Managing your inbox, booking reservations, and tracking prices"
        >
          <Head eyebrow="In execution · Surface 2 of 5">The WhatsApp channel</Head>
          <div className="points">
            <Point i={1} Icon={Users} color="green" title="234M followers">People follow it for WhatsApp product news.</Point>
            <Point i={2} Icon={Newspaper} color="blue" title="A feed of updates">Our post mirrored the official chat, so the launch read the same everywhere.</Point>
          </div>
        </SurfaceCallouts>
      ),
    },
    {
      id: "surfaces",
      notes: [
        "Then we went smaller. On the Agents page, there’s room for the leading line and the use cases. In a new Meta AI chat, just the header. And the banner is tiny, but it still fits all four.",
        "So the space kept changing, but the voice never did. **Five surfaces, one framework**, and no new testing each time.",
      ],
      content: (
        <>
          <Head eyebrow="In execution · Surfaces 3, 4 and 5">Messaging scaled from entry points to banners</Head>
          <div className="fill">
            <div style={{ display: "grid", gridTemplateColumns: "300px 300px 1fr", gap: 48, alignItems: "end" }}>
              {[
                ["agents-page.png", "3. Agents page", "Connector entry point: leading line + use cases"],
                ["meta-ai-null-state.png", "4. Meta AI null state", "New chat suggestion: header"],
              ].map(([s, t, p], i) => (
                <figure key={s} className="rise" style={d(i + 1)}>
                  <Img src={`${B}/${s}`} alt={t} className="phone" style={{ width: 300, height: 620 }} />
                  <p className="cap"><span style={{ color: "#202124" }}>{t}</span><br />{p}</p>
                </figure>
              ))}
              <div className="rise" style={d(3)}>
                <Img src={`${B}/meta-ai-chat-banner.png`} alt="Meta AI chat banner: Meet Muse, your new AI agent. Try Muse." className="shot" style={{ width: "100%", height: "auto" }} />
                <p className="cap"><span style={{ color: "#202124" }}>5. Meta AI chat banner</span> · all four parts</p>
                <div className="card flat" style={{ marginTop: 32, padding: 28 }}>
                  <p className="label" style={{ marginBottom: 18 }}>The framework in action</p>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28 }}>
                    {[
                      ["Header", "#4285F4", "“Meet Muse”", "Opens the new chat and the banner"],
                      ["Leading line", "#34A853", "“Hand off tasks”", "On the entry point and the banner"],
                      ["Use cases", "#FBBC04", "“Managing emails”", "Comes first wherever tasks are listed"],
                    ].map(([part, color, copy, where]) => (
                      <div key={part} style={{ borderLeft: `6px solid ${color}`, paddingLeft: 18 }}>
                        <p className="small">{part}</p>
                        <p className="point-title" style={{ fontSize: 28 }}>{copy}</p>
                        <p className="small">{where}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      ),
    },
    {
      id: "privacy",
      tone: "tint",
      notes: [
        "But getting people curious is only half of it. **They also have to trust you.** And privacy worries could have stopped people from ever using Muse on WhatsApp.",
        "So the first time someone connected their Muse account, we showed them this. Can Muse read my chats? What does Meta receive? Is my agent safe? **We answered each fear right at the moment they decide**, and I aligned every line with Muse legal, marketing and WhatsApp.",
      ],
      content: (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 400px", gap: 110, height: "100%", alignItems: "center" }}>
          <div>
            <Head eyebrow="Trust-first onboarding">Answering privacy fears where people decide</Head>
            <p className="body rise" style={{ ...d(1), marginBottom: 36 }}>To keep privacy concerns from becoming a <b style={{ color: "#202124" }}>barrier to adoption</b> on WhatsApp, we showed this bottom sheet the first time people connected a Muse account.</p>
            <div className="points" style={{ gap: 30 }}>
              <Point i={1} Icon={Lock} color="green" title="“Can Muse read my chats?”"><p className="quote" style={{ borderColor: "#34A853", fontSize: 24 }}>Yuki can’t see your other WhatsApp chats or contacts unless you’ve taken action to share them.</p></Point>
              <Point i={2} Icon={Eye} color="blue" title="“What does Meta receive?”">Account, subscription, device and chat activity, named upfront with a Learn more link.</Point>
              <Point i={3} Icon={KeyRound} color="yellow" title="“Is my agent safe?”">A footnote warns not to share the Connect link, so no one can take over your Muse.</Point>
            </div>
            <p className="small rise" style={{ ...d(4), marginTop: 30 }}>Aligned with Muse legal, marketing and WhatsApp on every line.</p>
          </div>
          <Img src={`${B}/connect-existing-muse-sheet.jpg`} alt="Connect Yuki to WhatsApp sheet with privacy sections and a Connect button" className="phone rise" style={{ width: 400, height: 800, ...d(2) }} />
        </div>
      ),
    },
    {
      id: "impact",
      tone: "statement",
      notes: [
        "And it worked. Muse went from zero to **4 million daily prompts** from WhatsApp in a month and a half. We’d expected that around month eight, so that’s about **five times faster** than planned.",
        "And in India, people called Muse “so useful,” and said the promotions helped them understand right away what it could do. **That’s what clear words can do.**",
      ],
      content: (
        <>
          <Dots />
          <p className="eyebrow rise" style={d(0)}>The outcome</p>
          <h2 className="head rise" style={{ ...d(0), marginBottom: 56 }}>Muse took off, ~5× faster than planned</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 96, marginBottom: 56, alignItems: "center" }}>
            <div className="rise" style={d(1)}>
              <p className="big c-sun" style={{ fontSize: 150 }}>0 → 4M</p>
              <p style={{ marginTop: 16, fontSize: 44, fontWeight: 600, lineHeight: 1.2, color: "#F8F9FA" }}>daily Muse prompts from WhatsApp</p>
              <p className="lede" style={{ marginTop: 12 }}>1.5 months after launch, with zero missed deadlines</p>
            </div>
            <div className="rise" style={d(2)}>
              {[["Goal", "2M in 2 months"], ["Expected", "4M around month 8"], ["Actual", "4M in 1.5 months"]].map(([k, v], i) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "20px 0", borderTop: i ? "2px solid rgba(248,249,250,.25)" : "none" }}>
                  <p className="body" style={{ color: "#E8F0FE" }}>{k}</p>
                  <p className="body" style={{ color: i === 2 ? "#FDE293" : "#F8F9FA", fontWeight: 700 }}>{v}</p>
                </div>
              ))}
            </div>
          </div>
          <p className="lede rise" style={{ ...d(3), paddingTop: 40, borderTop: "2px solid rgba(248,249,250,.3)", width: 1560 }}>
            <b style={{ color: "#F8F9FA" }}>In India,</b> Muse users called it “so useful,” and said the promotions helped them understand right away what it could do.
          </p>
        </>
      ),
    },
  ],
};
