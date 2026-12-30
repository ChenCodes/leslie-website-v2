import type { ReactNode } from "react";
import { CalendarClock, Database, Eye, Megaphone, Newspaper, NotebookPen, Users } from "lucide-react";
import { CardPoint, Cover, d, Dots, Head, Img, Point, Step, type Deck } from "../kit";
import { MusePreview } from "../../components/ThumbnailPreviews";

const B = "/work/muse-whatsapp";

const test = [
  { t: "Meet Muse, the AI you can customize", a: "Customization: name it, design its avatar", tag: ["Customization", "#8430CE", "#F3E8FD"], b: "Choose your Muse’s name, design its avatar, and personalize how it communicates with you.", v: 59, tier: 1 },
  { t: "Meet Muse, your new personal AI agent", a: "Specific tasks: canceling subscriptions, catching price drops", tag: ["Specific tasks", "#1967D2", "#E8F0FE"], b: "Hand off tasks to Muse, from canceling subscriptions to catching price drops.", v: 59, tier: 1 },
  { t: "Meet Muse, your new personal AI agent", a: "Everyday tasks: reservations, groceries, calendar", tag: ["Everyday tasks", "#B06000", "#FEEFC3"], b: "Hand off everyday tasks like booking reservations, grocery shopping and managing your calendar.", v: 51, tier: 2 },
  { t: "Your life, handled", a: "", b: "Meet Muse, your new personal AI agent. Hand off everyday tasks like booking reservations, grocery shopping and managing your calendar.", v: 47, tier: 3 },
  { t: "Your to-dos, handled", a: "", b: "Meet Muse, your new personal AI agent. Hand off everyday tasks like booking reservations, grocery shopping and managing your calendar.", v: 39, tier: 3 },
  { t: "Let Muse take things off your plate", a: "", b: "Hand off everyday tasks like booking reservations, grocery shopping and managing your calendar.", v: 29, tier: 3 },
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
          lede="In seven business days, I built the content strategy that launched Muse, our new AI agent, on WhatsApp."
          chips={[["Content Design Lead", "blue"], ["5 teams", "green"], ["7 business days", "yellow"]]}
          art={<Img src={`${B}/muse-channel-promo.jpg`} alt="WhatsApp channel post introducing Muse, with a Try Muse button" className="phone pop" style={{ position: "absolute", left: 1300, top: 100, width: 399, height: 880, borderRadius: 46, transform: "rotate(3deg)", ...d(2) }} />}
        />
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
        "All we had from the Muse team was this: their **user education page**. It listed Muse’s main use cases, but it was written to **inform, not to sell**.",
        "That made sense for them. Their users had already decided to sign up, so the page **didn’t need a hook**. Ours hadn’t decided, so we did.",
        "And they had **a full page**. We had a small banner and a couple of seconds, so we had to be far more selective with every word.",
      ],
      content: (
        <div style={{ display: "grid", gridTemplateColumns: "640px 350px 1fr", gap: 72, height: "100%", alignItems: "center" }}>
          <div>
            <Head eyebrow="The challenge" mb={44}>Their page informed. Ours had to sell.</Head>
            <div className="points">
              <Step i={2} n={1} color="red" title="The wrong tone to sell"><p className="small">It explained Muse. We needed to hook people.</p></Step>
              <Step i={3} n={2} color="blue" title="Far less space"><p className="small">We had to pick only the key use cases from it.</p></Step>
            </div>
          </div>
          <figure className="rise" style={d(1)}>
            <p className="label" style={{ textAlign: "center", marginBottom: 16 }}>Their education page</p>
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
          <Head eyebrow="What I did with no time or research" mb={28}>I anchored our content in a Facebook test</Head>
          <div className="fill">
            <div className="card rise" style={{ ...d(1), marginTop: 24, padding: "28px 44px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
                <p className="label">Taps per 10,000 people who saw each headline</p>
                <p className="label">Facebook feed · 734K people</p>
              </div>
              {test.map((r, i) => (
                <div key={i} style={{ display: "grid", gridTemplateColumns: "980px 1fr 70px", gap: 28, alignItems: "center", marginBottom: i < 5 ? 16 : 0 }}>
                  <p style={{ fontSize: 26, fontWeight: r.tier < 3 ? 600 : 400, color: r.tier < 3 ? "#202124" : "#5F6368" }}>“{r.t}”{r.tag && <span style={{ display: "inline-block", marginLeft: 14, padding: "3px 14px", borderRadius: 999, fontSize: 18, fontWeight: 600, verticalAlign: "middle", color: r.tag[1], background: r.tag[2] }}>{r.tag[0]}</span>}<span className="small" style={{ display: "block", fontSize: 21, fontWeight: 400, lineHeight: 1.35, marginTop: 2 }}>{r.b}</span></p>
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
      id: "insights",
      tone: "tint",
      notes: [
        "Here’s what the top three told me. **All three opened with “Meet Muse.”** People tapped when they knew exactly what it was.",
        "With the same headline, **specific tasks beat everyday ones**, 59 to 51. And the abstract promises, like “Your life, handled,” all came last.",
      ],
      content: (
        <>
          <Head eyebrow="The Facebook test" mb={28}>What the numbers taught us</Head>
          <div className="fill" style={{ gap: 32 }}>
            <div className="card rise" style={{ ...d(1), padding: "30px 44px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
                <p className="label">Top 3 · taps per 10,000 people</p>
                <p className="label">Facebook feed · 734K people</p>
              </div>
              {test.slice(0, 3).map((r, i) => (
                <div key={i} style={{ display: "grid", gridTemplateColumns: "640px 1fr 70px", gap: 28, alignItems: "center", marginBottom: i < 2 ? 16 : 0 }}>
                  <p style={{ fontSize: 26, fontWeight: 600, color: "#202124" }}>“{r.t}”<span className="small" style={{ display: "block", fontSize: 23, fontWeight: 400 }}><b className="c-ink">{r.a.split(": ")[0]}:</b> {r.a.split(": ")[1]}</span></p>
                  <div className="bar"><div className="bar-fill sd-grow" style={{ width: `${(r.v / 60) * 100}%`, background: r.tier === 1 ? "#34A853" : "#81C995", ...d(i) }} /></div>
                  <p style={{ fontSize: 28, fontWeight: 700, color: "#188038" }}>{r.v}</p>
                </div>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 40, padding: "0 8px", marginTop: 28 }}>
              {[
                ["1", "blue", "“Meet Muse” opened every top headline"],
                ["2", "green", "Specific descriptions drew more taps"],
                ["3", "red", "Abstract promises came last"],
              ].map(([n, c, t], i) => (
                <div key={n} className="rise" style={{ ...d(i + 3), display: "flex", gap: 20, alignItems: "flex-start" }}>
                  <p className={`step s-${c}`} style={{ flex: "none" }}>{n}</p>
                  <p style={{ fontSize: 32, fontWeight: 600, lineHeight: 1.25, color: "#202124", margin: 0 }}>{t}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      ),
    },
    {
      id: "principles",
      notes: [
        "That gave me three principles. **Name the product first**, because “Meet Muse” won. **Name the tasks**, because specific beat general. And **inform, don’t appeal to emotion**, because “take things off your plate” sounds nice, but it doesn’t tell you anything.",
        "In other words, **say what people will get, not how they’ll feel.**",
      ],
      content: (
        <>
          <Head eyebrow="From data to content principles">Three content principles</Head>
          <div className="fill">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 36 }}>
              {[
                ["1", "blue", "Name the product first", "Users were drawn to promotions with a clear name and branding."],
                ["2", "green", "Name tasks and use cases", "Show what people can hand off."],
                ["3", "red", "Inform, don’t appeal to emotion", "Users wanted information, not lofty, abstract promises."],
              ].map(([n, c, t, b], i) => (
                <div key={n} className="card rise" style={{ ...d(i + 1), padding: "44px 40px 48px" }}>
                  <p className={`step s-${c}`} style={{ marginBottom: 24 }}>{n}</p>
                  <p className="label">Principle</p>
                  <p className="point-title" style={{ fontSize: 40, marginBottom: 12 }}>{t}</p>
                  <p className="small" style={{ fontSize: 26 }}>{b}</p>
                </div>
              ))}
            </div>
            <p className="quote rise" style={{ ...d(4), marginTop: 48, fontSize: 34 }}>Say what people will get, not how they’ll feel.</p>
          </div>
        </>
      ),
    },
    {
      id: "framework",
      notes: [
        "Then I turned those principles into a **reusable template**: four slots we could plug and play on every touchpoint. Header: I wanted a name people would lock onto, and users were drawn to an introduction like “Meet Muse.” Leading line: “Hand off everyday tasks.” Use cases: email, calendar, reservations. CTA: “Try Muse.”",
        "Each slot maps to a principle. Name the product first. Lead with tasks, so Muse isn’t mistaken for Meta’s other AI. Show what it does, using use cases from past WhatsApp research. And one simple, on-brand CTA. Any team could fill it in and stay consistent.",
      ],
      content: (
        <>
          <Head eyebrow="The reusable template">One plug-and-play template for every touchpoint</Head>
          <p className="lede rise" style={{ ...d(1), width: 1560 }}>Four slots, built on our principles, for <b style={{ color: "#202124" }}>on-brand copy on any surface</b>.</p>
          <div className="fill">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px 40px", marginTop: 40 }}>
              {[
                [1, "blue", "Header · introduce it by name", "New: Meet Muse, your personal AI agent", "People locked onto an intro like “Meet Muse”"],
                [2, "green", "Leading line · lead with tasks", "Hand off everyday tasks…", "The hero task that sets Muse apart from Meta’s other AI"],
                [3, "yellow", "Use cases · show what it does", "Email + calendar · booking reservations", "Top use cases from research, in order. Add more when there’s room."],
                [4, "red", "CTA · one clear action", "Try Muse", "Simple, active and on brand"],
              ].map(([n, c, t, copy, why], i) => (
                <div key={n as number} className="card rise" style={{ ...d(i + 1), display: "flex", gap: 28, padding: "38px 40px 42px" }}>
                  <p className={`step s-${c}`}>{n}</p>
                  <div>
                    <p className="label" style={{ marginBottom: 12, fontSize: 22 }}>{t}</p>
                    <p className="point-title" style={{ fontSize: 36, marginBottom: 8 }}>{copy}</p>
                    <p className="small" style={{ fontSize: 26 }}>{why}</p>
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
