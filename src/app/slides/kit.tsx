/* eslint-disable @next/next/no-img-element */
import type { CSSProperties, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

export type SlideDef = {
  id: string;
  tone?: "tint" | "statement";
  /** What the presenter says, word for word: a short script in a few small paragraphs. Wrap words in **double asterisks** to bold them. */
  notes: string[];
  content: ReactNode;
};

export type Deck = {
  slug: string;
  title: string;
  blurb: string;
  /** The same composed thumbnail as the case study card on the home page. */
  preview: ReactNode;
  slides: SlideDef[];
};

type Color = "blue" | "red" | "yellow" | "green";

/** Stagger index for entrance animations. */
export const d = (i: number) => ({ "--i": i } as CSSProperties);

export function Img({ src, alt, className = "shot", style }: { src: string; alt: string; className?: string; style?: CSSProperties }) {
  return <img src={src} alt={alt} className={className} style={style} draggable={false} />;
}

export function Point({ Icon, color, title, children, i = 0 }: { Icon: LucideIcon; color: Color; title: string; children?: ReactNode; i?: number }) {
  return (
    <div className="point rise" style={d(i)}>
      <div className={`badge b-${color}`}>
        <Icon aria-hidden strokeWidth={2.2} />
      </div>
      <div>
        <h3 className="point-title">{title}</h3>
        {children && <div className="small">{children}</div>}
      </div>
    </div>
  );
}

export function CardPoint({ Icon, color, title, children, i = 0 }: { Icon: LucideIcon; color: Color; title: string; children?: ReactNode; i?: number }) {
  const edge = { blue: "#4285F4", red: "#EA4335", yellow: "#FBBC04", green: "#34A853" }[color];
  return (
    <div className="card point rise" style={{ ...d(i), borderLeft: `12px solid ${edge}` }}>
      <div className={`badge b-${color}`}>
        <Icon aria-hidden strokeWidth={2.2} />
      </div>
      <div>
        <h3 className="point-title">{title}</h3>
        {children && <div className="small">{children}</div>}
      </div>
    </div>
  );
}

export function Step({ n, color, title, children, i = 0 }: { n: number | string; color: Color; title: string; children?: ReactNode; i?: number }) {
  return (
    <div className="point rise" style={d(i)}>
      <p className={`step s-${color}`}>{n}</p>
      <div>
        <h3 className="point-title">{title}</h3>
        {children}
      </div>
    </div>
  );
}

export function Stat({ value, label, i = 0, light = false }: { value: string; label: string; i?: number; light?: boolean }) {
  return (
    <div className="rise" style={d(i)}>
      <p className={`big ${light ? "c-sun" : "c-blue"}`}>{value}</p>
      <p className="body" style={{ marginTop: 14, color: light ? "#E8F0FE" : undefined }}>{label}</p>
    </div>
  );
}

/** Small decorative Google-color dots. */
export function Dots({ at = "tr" }: { at?: "tr" | "br" }) {
  const top = at === "tr";
  return (
    <>
      <div className="dot d-yellow pop" style={{ right: 150, [top ? "top" : "bottom"]: 110, width: 44, height: 44, ...d(5) }} />
      <div className="dot d-green pop" style={{ right: 96, [top ? "top" : "bottom"]: 180, width: 20, height: 20, ...d(6) }} />
      <div className="dot d-red pop" style={{ right: 220, [top ? "top" : "bottom"]: 200, width: 14, height: 14, ...d(7) }} />
    </>
  );
}

export function Head({ eyebrow, children, mb }: { eyebrow: string; children: ReactNode; mb?: number }) {
  return (
    <>
      <p className="eyebrow rise" style={d(0)}>{eyebrow}</p>
      <h2 className="head rise" style={{ ...d(0), marginBottom: mb ?? 40 }}>{children}</h2>
    </>
  );
}

/** One-sentence snapshot of the whole story: situation, bold move, impact. */
export function InShort({ children, art }: { children: ReactNode; art: ReactNode }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 700px", gap: 90, height: "100%", alignItems: "center" }}>
      <div>
        <p className="eyebrow rise" style={{ ...d(0), marginBottom: 32 }}>In short</p>
        <h2 className="statement-text rise" style={{ ...d(1), fontSize: 68, lineHeight: 1.18 }}>{children}</h2>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>{art}</div>
    </div>
  );
}

export function Cover({ eyebrow, title, lede, chips, art, role = "Content Design" }: { eyebrow?: string; title: ReactNode; lede: string; chips?: [string, Color | "ink"][]; art: ReactNode; role?: string }) {
  return (
    <>
      <div style={{ position: "absolute", left: 128, top: 0, width: 980, height: 1080, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        {eyebrow && <p className="eyebrow rise" style={d(0)}>{eyebrow}</p>}
        <h1 className="title rise" style={{ ...d(1), marginBottom: 36 }}>{title}</h1>
        <p className="lede rise" style={{ ...d(2), width: 880, marginBottom: chips?.length ? 40 : 56 }}>{lede}</p>
        {chips?.length ? (
          <div className="chips rise" style={{ ...d(3), marginBottom: 48 }}>
            {chips.map(([t, c]) => (
              <p key={t} className={`chip chip-${c}`}>{t}</p>
            ))}
          </div>
        ) : null}
        <p className="body rise" style={{ ...d(4), color: "#202124", fontWeight: 600 }}>Leslie Lee Chen · {role}</p>
      </div>
      {art}
      <div className="dot d-yellow pop" style={{ left: 1160, top: 150, width: 40, height: 40, ...d(4) }} />
      <div className="dot d-red pop" style={{ left: 1780, top: 880, width: 28, height: 28, ...d(5) }} />
      <div className="dot d-blue pop" style={{ left: 1130, top: 860, width: 22, height: 22, ...d(6) }} />
    </>
  );
}
