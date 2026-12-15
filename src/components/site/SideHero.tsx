import { memo, useEffect, useRef, useState, type CSSProperties, type MouseEvent as ReactMouseEvent, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import {
  ArrowRight, BadgeCheck, BarChart3, Building2, Camera, CheckCircle2, Eye, Heart, MessageCircle, Play, Send, ShieldCheck, Sparkles, UserPlus,
} from "lucide-react";
import { DotfluenceMark } from "./DotfluenceMark";
import { cn } from "@/lib/utils";

/**
 * Home hero: one scene that switches between "creator" and "brand".
 * A phone in the middle tilts toward the mouse, Instagram-style objects float around it with parallax
 * and move out of the pointer's way, and picking a side wipes in a new colour, spins the phone and
 * re-scatters the objects. Phones and reduced motion get a calm, mostly static version.
 */

type Side = "creator" | "brand";
type Kind = "heart" | "heartSm" | "heartXs" | "play" | "comment" | "followers" | "paid" | "mark" | "views" | "chart" | "checked" | "verified";
type Spot = { kind: Kind; x: number; y: number; depth: number };

/* Big screens: spots across the whole hero, kept clear of the two text columns and the switch. */
const WIDE: Record<Side, Spot[]> = {
  creator: [
    { kind: "heart", x: 56, y: 36, depth: 1.4 },
    { kind: "play", x: 39, y: 66, depth: 1.2 },
    { kind: "comment", x: 24, y: 11, depth: 0.7 },
    { kind: "followers", x: 78, y: 12, depth: 0.9 },
    { kind: "paid", x: 84, y: 86, depth: 1.1 },
    { kind: "mark", x: 9, y: 84, depth: 0.8 },
    { kind: "heartSm", x: 50, y: 5, depth: 0.6 },
    { kind: "heartXs", x: 95, y: 30, depth: 0.5 },
  ],
  brand: [
    { kind: "views", x: 33, y: 14, depth: 1.3 },
    { kind: "chart", x: 64, y: 88, depth: 1.2 },
    { kind: "checked", x: 13, y: 12, depth: 0.8 },
    { kind: "verified", x: 88, y: 14, depth: 1.0 },
    { kind: "mark", x: 91, y: 85, depth: 0.7 },
    { kind: "play", x: 8, y: 84, depth: 1.1 },
    { kind: "heartSm", x: 69, y: 6, depth: 0.6 },
    { kind: "followers", x: 26, y: 90, depth: 0.9 },
  ],
};

/* Phones and tablets: a few objects hugging the phone only, so they never cover the words. */
const NARROW: Record<Side, Spot[]> = {
  creator: [
    { kind: "heart", x: 88, y: 22, depth: 1 },
    { kind: "play", x: 12, y: 62, depth: 1 },
    { kind: "followers", x: 22, y: 8, depth: 1 },
    { kind: "paid", x: 80, y: 88, depth: 1 },
    { kind: "heartSm", x: 92, y: 55, depth: 1 },
  ],
  brand: [
    { kind: "views", x: 78, y: 94, depth: 1 },
    { kind: "chart", x: 86, y: 64, depth: 1 },
    { kind: "verified", x: 88, y: 14, depth: 1 },
    { kind: "checked", x: 22, y: 88, depth: 1 },
    { kind: "heartSm", x: 10, y: 52, depth: 1 },
  ],
};

const COPY: Record<Side, { body: string; cta: string; to: string }> = {
  creator: {
    body: "Find paid campaigns, agree your fee in writing and see your payday before you apply. Free to join.",
    cta: "I’m a creator", to: "/creators",
  },
  brand: {
    body: "Check creators’ real Instagram numbers, and see their posts checked before you pay. First campaign free.",
    cta: "I’m a brand or agency", to: "/brands",
  },
};

/* Written out in full so the CSS build keeps both classes. */
const BG: Record<Side, string> = { creator: "dh-bg-creator", brand: "dh-bg-brand" };

const SWAP_AT = 520; // ms: the moment the scene swaps, halfway through the switch

function useMedia(query: string) {
  const [match, setMatch] = useState(() => typeof window !== "undefined" && window.matchMedia(query).matches);
  useEffect(() => {
    const list = window.matchMedia(query);
    const update = () => setMatch(list.matches);
    update();
    list.addEventListener("change", update);
    return () => list.removeEventListener("change", update);
  }, [query]);
  return match;
}

/* ---------- The floating objects ---------- */

function HeartShape({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 64 58" width={size} height={size * 0.9} className="dh-heart" aria-hidden="true">
      <defs>
        <radialGradient id="dh-heart-fill" cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor="#ff8fb0" />
          <stop offset=".45" stopColor="#ee2a7b" />
          <stop offset="1" stopColor="#9b1458" />
        </radialGradient>
      </defs>
      <path d="M32 56S2 37.5 2 18.5C2 8.8 9.6 2 18.4 2 24.6 2 29.4 5.4 32 10c2.6-4.6 7.4-8 13.6-8C54.4 2 62 8.8 62 18.5 62 37.5 32 56 32 56Z" fill="url(#dh-heart-fill)" />
      <ellipse cx="18" cy="15" rx="8" ry="5" fill="#fff" opacity=".55" transform="rotate(-28 18 15)" />
    </svg>
  );
}

const Floater = memo(function Floater({ kind }: { kind: Kind }) {
  switch (kind) {
    case "heart": return <HeartShape size={86} />;
    case "heartSm": return <HeartShape size={46} />;
    case "heartXs": return <HeartShape size={30} />;
    case "play": return <span className="dh-orb"><Play className="size-7 translate-x-[2px] fill-white" /></span>;
    case "mark": return <DotfluenceMark className="dh-mark size-16" />;
    case "comment": return <span className="dh-bubble"><MessageCircle className="size-4 text-[#ee2a7b]" />obsessed with this</span>;
    case "followers": return <span className="dh-pill"><span className="dh-pill-icon"><UserPlus className="size-4" /></span>+2,418 followers</span>;
    case "paid": return <span className="dh-pill dh-pill-green"><span className="dh-pill-icon"><CheckCircle2 className="size-4" /></span>₹24,000 paid</span>;
    case "views": return <span className="dh-pill dh-pill-blue"><span className="dh-pill-icon"><Eye className="size-4" /></span>1.2M real views</span>;
    case "checked": return <span className="dh-pill dh-pill-blue"><span className="dh-pill-icon"><ShieldCheck className="size-4" /></span>Post checked</span>;
    case "verified": return <span className="dh-orb dh-orb-blue"><BadgeCheck className="size-8" /></span>;
    case "chart": return (
      <span className="dh-chart">
        <span className="flex items-center gap-1.5 text-[11px] font-bold text-white/70"><BarChart3 className="size-3.5" />Reach</span>
        <span className="mt-2 flex h-10 items-end gap-1">{[38, 52, 46, 70, 64, 88, 100].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</span>
      </span>
    );
  }
});

/* Position, pop, pointer push and bob each have their own layer, and all of them use only transform and
   opacity, so the graphics chip moves them without laying out or repainting the page. */
function Floaters({ spots, phase, refs }: { spots: Spot[]; phase: "idle" | "in" | "out"; refs?: React.MutableRefObject<(HTMLDivElement | null)[]> }) {
  return (
    <div className="dh-floaters" aria-hidden="true" data-phase={phase}>
      {spots.map((spot, index) => (
        <div key={index} className="dh-float" style={{ "--x": `${spot.x}%`, "--y": `${spot.y}%`, "--i": index } as CSSProperties}>
          <div className="dh-popper">
            <div ref={refs ? element => { refs.current[index] = element; } : undefined} className="dh-push">
              <div className="dh-bob" style={{ "--d": `${(index % 4) * -1.3}s` } as CSSProperties}><Floater kind={spot.kind} /></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- The phone ---------- */

const CreatorScreen = memo(function CreatorScreen() {
  return (
    <div className="dh-screen dh-reel">
      <div className="dh-reel-art" />
      <div className="relative flex items-center justify-between px-4 pt-4 text-[13px] font-bold"><span>Reels</span><Camera className="size-4" /></div>
      <div className="dh-toast">
        <DotfluenceMark className="size-7" />
        <span className="min-w-0"><b className="block text-[12px] leading-tight">Payment sent</b><span className="block text-[11px] leading-tight text-white/70">₹24,000 · paid on time</span></span>
        <CheckCircle2 className="ml-auto size-4 shrink-0 text-emerald-300" />
      </div>
      <div className="absolute bottom-[132px] right-3 grid justify-items-center gap-4 text-[10px] font-bold">
        <span className="grid justify-items-center gap-1"><Heart className="size-6 fill-white" />48.2K</span>
        <span className="grid justify-items-center gap-1"><MessageCircle className="size-6" />1,204</span>
        <span className="grid justify-items-center gap-1"><Send className="size-6" />9.1K</span>
      </div>
      <div className="absolute inset-x-0 bottom-0 p-4">
        <div className="flex items-center gap-2 text-[12px] font-bold">
          <span className="dh-avatar" />meera.makes
          <span className="rounded-md border border-white/50 px-2 py-0.5 text-[10px]">Follow</span>
        </div>
        <p className="mt-2 text-[11px] leading-snug text-white/85">My 3-step monsoon skincare routine ✨</p>
        <p className="mt-1 text-[10px] font-semibold text-white/60">Paid partnership · checked by Dotfluence</p>
      </div>
    </div>
  );
});

const BrandScreen = memo(function BrandScreen() {
  const rows = [["kabir.cooks", "#f9a03f", "#ee2a7b"], ["the.ananya", "#8134af", "#515bd4"], ["rohan.fits", "#3b82f6", "#22d3ee"]];
  return (
    <div className="dh-screen dh-dash">
      <div className="flex items-center justify-between px-4 pt-4">
        <span><span className="block text-[10px] font-bold uppercase tracking-wider text-white/50">Campaign</span><b className="text-[15px]">Winter launch</b></span>
        <span className="flex items-center gap-1 rounded-full bg-emerald-400/15 px-2 py-1 text-[10px] font-bold text-emerald-300"><i className="size-1.5 rounded-full bg-emerald-300" />Live</span>
      </div>
      <div className="grid grid-cols-2 gap-2 px-4 pt-4">
        {[["Reach", "2.4M"], ["Creators", "18"], ["Posts checked", "18/18"], ["Spend", "₹3.1L"]].map(([label, value]) => (
          <span key={label} className="rounded-xl border border-white/10 bg-white/[.04] p-2.5"><span className="block text-[10px] text-white/55">{label}</span><b className="text-[15px]">{value}</b></span>
        ))}
      </div>
      <div className="mx-4 mt-3 rounded-xl border border-white/10 bg-white/[.04] p-3">
        <span className="text-[10px] font-bold text-white/55">Views this week</span>
        <div className="mt-2 flex h-16 items-end gap-1.5">{[30, 44, 40, 62, 58, 80, 96].map((h, i) => <i key={i} className="dh-dash-bar" style={{ height: `${h}%` }} />)}</div>
      </div>
      <ul className="mt-3 grid gap-2 px-4">
        {rows.map(([handle, a, b]) => (
          <li key={handle} className="flex items-center gap-2 text-[11px] font-semibold">
            <span className="size-6 rounded-full" style={{ background: `linear-gradient(135deg, ${a}, ${b})` }} />{handle}
            <span className="ml-auto flex items-center gap-1 text-[10px] text-sky-300"><ShieldCheck className="size-3.5" />Checked</span>
          </li>
        ))}
      </ul>
    </div>
  );
});

/* Both screens stay painted and only swap opacity, so nothing has to be drawn in the middle of the spin. */
function Phone({ side, spinRef, tiltRef }: { side: Side; spinRef: React.RefObject<HTMLDivElement>; tiltRef: React.RefObject<HTMLDivElement> }) {
  return (
    <div className="dh-phone-stage" aria-hidden="true">
      <div ref={tiltRef} className="dh-tilt">
        <div ref={spinRef} className="dh-spin">
          <div className="dh-phone dh-front dh-front-creator" data-on={side === "creator"}>
            <div className="dh-notch" />
            <CreatorScreen />
            <div className="dh-glare" />
          </div>
          <div className="dh-phone dh-front dh-front-brand" data-on={side === "brand"}>
            <div className="dh-notch" />
            <BrandScreen />
            <div className="dh-glare" />
          </div>
          <div className="dh-phone dh-back"><DotfluenceMark className="size-20" /></div>
        </div>
      </div>
      <div className="dh-phone-shadow" />
    </div>
  );
}

/* ---------- The switch cards ---------- */

function SideCard({ side, active, onPick, icon, title, line }: { side: Side; active: boolean; onPick: (side: Side, event: ReactMouseEvent<HTMLButtonElement>) => void; icon: ReactNode; title: string; line: string }) {
  return (
    <button type="button" aria-pressed={active} onClick={event => onPick(side, event)} className={cn("dh-card", side === "brand" && "dh-card-brand")}>
      <span className="dh-card-icon">{icon}</span>
      <span className="min-w-0 text-left">
        <b className="block text-[15px] leading-tight sm:text-base">{title}</b>
        <span className="block text-[12px] leading-snug text-white/65 sm:text-[13px]">{line}</span>
      </span>
    </button>
  );
}

/* ---------- The hero ---------- */

export function SideHero() {
  const reduce = useReducedMotion() ?? false;
  const wide = useMedia("(min-width: 1024px)");
  const finePointer = useMedia("(pointer: fine)");
  const live = wide && finePointer && !reduce; // full pointer effects only on a desktop with a mouse

  const [side, setSide] = useState<Side>("creator"); // what the buttons show as picked
  const [shown, setShown] = useState<Side>("creator"); // what the scene shows right now
  const [phase, setPhase] = useState<"idle" | "in" | "out">("idle");
  const [wipe, setWipe] = useState({ on: false, x: "50%", y: "50%" }); // where the new colour grows from

  const stageRef = useRef<HTMLElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const spinRef = useRef<HTMLDivElement>(null);
  const riseRef = useRef<HTMLDivElement>(null);
  const pushRefs = useRef<(HTMLDivElement | null)[]>([]);
  const timers = useRef<number[]>([]);
  const visible = useRef(true);
  const wakeRef = useRef<() => void>(() => {});
  const spotsRef = useRef<Spot[]>(WIDE.creator);
  spotsRef.current = (wide ? WIDE : NARROW)[shown];

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  /* Only animate while the hero is on screen and the tab is visible. */
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => { visible.current = entry.isIntersecting; stage.dataset.paused = String(!entry.isIntersecting); });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  /* Pointer: the phone tilts toward it, objects drift with depth and slide out of its way. */
  useEffect(() => {
    const stage = stageRef.current;
    if (!live || !stage) return;
    const tiltElement = tiltRef.current;
    const pushElements = pushRefs.current;
    const pointer = { x: -9999, y: -9999, nx: 0, ny: 0 };
    const tilt = { x: 0, y: 0 };
    const offsets = WIDE.creator.map(() => ({ x: 0, y: 0 }));
    let rect = stage.getBoundingClientRect();
    let frame = 0;
    let stale = false;
    const measure = () => { stale = true; };
    // The loop sleeps once everything has settled, and wakes on the next mouse move or side switch.
    const wake = () => { if (!frame) frame = requestAnimationFrame(tick); };
    wakeRef.current = wake;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !visible.current) return;
      if (stale) { rect = stage.getBoundingClientRect(); stale = false; }
      pointer.x = event.clientX - rect.left; pointer.y = event.clientY - rect.top;
      pointer.nx = Math.max(-1, Math.min(1, (pointer.x / rect.width) * 2 - 1));
      pointer.ny = Math.max(-1, Math.min(1, (pointer.y / rect.height) * 2 - 1));
      wake();
    };
    const onLeave = () => { pointer.x = pointer.y = -9999; pointer.nx = pointer.ny = 0; wake(); };
    const RADIUS = 220;
    const tick = () => {
      frame = 0;
      if (!visible.current || document.hidden) return;
      let moving = Math.abs(pointer.nx - tilt.x) + Math.abs(pointer.ny - tilt.y) > 0.002;
      tilt.x += (pointer.nx - tilt.x) * 0.06;
      tilt.y += (pointer.ny - tilt.y) * 0.06;
      tiltElement?.style.setProperty("transform", `rotateY(${(tilt.x * 22).toFixed(2)}deg) rotateX(${(-tilt.y * 14).toFixed(2)}deg)`);
      const spots = spotsRef.current;
      pushElements.forEach((element, index) => {
        const spot = spots[index];
        if (!element || !spot) return;
        const px = -tilt.x * spot.depth * 46, py = -tilt.y * spot.depth * 28;
        const dx = (spot.x / 100) * rect.width + px - pointer.x, dy = (spot.y / 100) * rect.height + py - pointer.y;
        const distance = Math.hypot(dx, dy) || 1;
        let rx = 0, ry = 0;
        if (distance < RADIUS) { const force = (1 - distance / RADIUS) ** 2 * 110; rx = (dx / distance) * force; ry = (dy / distance) * force; }
        const offset = offsets[index];
        if (Math.abs(px + rx - offset.x) + Math.abs(py + ry - offset.y) > 0.3) moving = true;
        offset.x += (px + rx - offset.x) * 0.1;
        offset.y += (py + ry - offset.y) * 0.1;
        element.style.transform = `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0) rotate(${(offset.x * 0.12).toFixed(1)}deg)`;
      });
      if (moving) frame = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, { passive: true });
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      wakeRef.current = () => {};
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure);
      if (tiltElement) tiltElement.style.transform = "";
      pushElements.forEach(element => { if (element) element.style.transform = ""; });
    };
  }, [live]);

  /* Little hearts (or blue dots for brands) rising behind the scene. */
  useEffect(() => {
    const layer = riseRef.current;
    if (!wide || reduce || !layer) return;
    const id = window.setInterval(() => {
      if (!visible.current || document.hidden || layer.childElementCount > 9) return;
      const dot = document.createElement("span");
      dot.className = "dh-rise-item";
      const size = 10 + Math.random() * 18;
      dot.style.cssText = `left:${Math.random() * 100}%;width:${size}px;height:${size}px;--sway:${(Math.random() - 0.5) * 120}px;animation-duration:${6 + Math.random() * 4}s;opacity:${0.25 + Math.random() * 0.4}`;
      dot.addEventListener("animationend", () => dot.remove(), { once: true });
      layer.appendChild(dot);
    }, 800);
    return () => { clearInterval(id); layer.replaceChildren(); };
  }, [wide, reduce]);

  const pick = (next: Side, event: ReactMouseEvent<HTMLButtonElement>) => {
    if (next === side) return;
    const stage = stageRef.current?.getBoundingClientRect();
    const button = event.currentTarget.getBoundingClientRect();
    // Keyboard clicks have no pointer position: start the wipe from the card's middle.
    const cx = event.clientX || button.left + button.width / 2, cy = event.clientY || button.top + button.height / 2;
    const x = stage ? `${cx - stage.left}px` : "50%", y = stage ? `${cy - stage.top}px` : "50%";
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setSide(next);
    setWipe({ on: true, x, y });

    if (reduce) { setShown(next); setPhase("idle"); return; }

    spinRef.current?.animate(
      wide
        ? [{ transform: "rotateY(0deg) scale(1)" }, { transform: "rotateY(360deg) scale(.86)", offset: 0.5 }, { transform: "rotateY(720deg) scale(1)" }]
        : [{ transform: "rotateY(0deg)" }, { transform: "rotateY(360deg)" }],
      { duration: wide ? 1150 : 800, easing: "cubic-bezier(.65,0,.3,1)" },
    );
    setPhase("in");
    timers.current.push(window.setTimeout(() => { setShown(next); setPhase("out"); requestAnimationFrame(() => wakeRef.current()); }, SWAP_AT));
    timers.current.push(window.setTimeout(() => setPhase("idle"), SWAP_AT + 1000));
  };

  const copy = COPY[shown];
  const spots = (wide ? WIDE : NARROW)[shown];

  return (
    <section ref={stageRef} className="dh-hero" data-side={shown} aria-labelledby="dh-title">
      {/* Colour: the old side sits underneath, the new side grows out from where you clicked. */}
      <div className="dh-bgs" style={{ "--cx": wipe.x, "--cy": wipe.y } as CSSProperties} aria-hidden="true">
        {(["creator", "brand"] as const).map(name => (
          <div key={name} className={cn("dh-bg", side === name && "dh-bg-top", side === name && wipe.on && !reduce && "dh-wipe")}><div className={cn("dh-bg-fill", BG[name])} /></div>
        ))}
      </div>
      <div ref={riseRef} className={cn("dh-rise", shown === "creator" ? "dh-rise-creator" : "dh-rise-brand")} aria-hidden="true" />
      {wide && <Floaters spots={spots} phase={phase} refs={pushRefs} />}

      <div className="dh-grid">
        <h1 id="dh-title" className="sr-only">Brand deals, made simple.</h1>

        <div className="dh-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-bold text-white/80 sm:text-sm">
            <span className="size-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" aria-hidden="true" /> The Instagram campaign platform
          </span>
          <p className="dh-title" aria-hidden="true">Brand deals,</p>
          <p className="dh-title dh-title-2 lg:hidden" aria-hidden="true"><em className={shown === "creator" ? "creator-gradient-text" : "brand-gradient-text"}>made simple.</em></p>
          <p key={shown} className="dh-body">{copy.body}</p>
        </div>

        <div className="dh-center">
          {!wide && <Floaters spots={spots} phase={phase} />}
          <Phone side={shown} spinRef={spinRef} tiltRef={tiltRef} />
        </div>

        <div className="dh-right">
          <p className="dh-title dh-title-2 hidden lg:block" aria-hidden="true"><em className={shown === "creator" ? "creator-gradient-text" : "brand-gradient-text"}>made simple.</em></p>
          <div className="dh-pick">
            <p className="text-xs font-extrabold uppercase tracking-[.18em] text-white/60">Who are you?</p>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-1 xl:grid-cols-2">
              <SideCard side="creator" active={side === "creator"} onPick={pick} icon={<Sparkles className="size-5" />} title="I’m a creator" line="Brand deals with a fixed payday" />
              <SideCard side="brand" active={side === "brand"} onPick={pick} icon={<Building2 className="size-5" />} title="I’m a brand or agency" line="Real creators, checked posts" />
            </div>
            <Link to={COPY[side].to} className={cn("mt-4 w-full sm:w-fit", side === "creator" ? "creator-button" : "brand-button")}>
              {side === "creator" ? "Start as a creator" : "Start as a brand or agency"} <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
