import { Children, isValidElement, useEffect, useRef, useState, type CSSProperties, type ElementType, type PointerEvent, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { cn } from "@/lib/utils";

const SPRING = { stiffness: 120, damping: 22, mass: 0.4 };

const LITE_QUERY = "(max-width: 1023px), (pointer: coarse), (prefers-reduced-motion: reduce)";
/** True on phones, tablets and touch screens (and for reduced motion): they get light, cheap animation. */
export function useLite() {
  const [lite, setLite] = useState(() => typeof window === "undefined" || window.matchMedia(LITE_QUERY).matches);
  useEffect(() => {
    const query = window.matchMedia(LITE_QUERY);
    const update = () => setLite(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return lite;
}

/** The light version used on phones: a short fade and lift when it comes into view, no blur or 3D. */
function LiteIn({ children, className, delay = 0, as = "div" }: { children: ReactNode; className?: string; delay?: number; as?: "div" | "li" | "section" | "span" }) {
  const Component = motion[as];
  return (
    <Component className={className} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -6% 0px" }} transition={{ duration: 0.45, delay, ease: [0.2, 0.7, 0.2, 1] }}>
      {children}
    </Component>
  );
}

/** A card that tilts in 3D toward the mouse. Touch screens get a flat card. */
export function Tilt({ as: Tag = "div", className, children, max = 9, style }: { as?: ElementType; className?: string; children: ReactNode; max?: number; style?: CSSProperties }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const move = (event: PointerEvent<HTMLElement>) => {
    const element = ref.current;
    if (!element || event.pointerType !== "mouse" || reduce) return;
    const box = element.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width, y = (event.clientY - box.top) / box.height;
    element.style.setProperty("--ry", `${(x - 0.5) * max * 2}deg`);
    element.style.setProperty("--rx", `${(0.5 - y) * max * 2}deg`);
    element.style.setProperty("--mx", `${x * 100}%`);
    element.style.setProperty("--my", `${y * 100}%`);
  };
  const leave = () => { ref.current?.style.setProperty("--rx", "0deg"); ref.current?.style.setProperty("--ry", "0deg"); };
  return (
    <Tag ref={ref} onPointerMove={move} onPointerLeave={leave} className={cn("tilt", className)} style={style}>
      {children}
      <span aria-hidden="true" className="tilt-glare" />
    </Tag>
  );
}

/** Splits a heading into words that rise into place one after another. Styled parts (like <em>) move as one word. */
export function Words({ children, delay = 0, inView = true }: { children: ReactNode; delay?: number; inView?: boolean }) {
  const reduce = useReducedMotion();
  const lite = useLite();
  if (reduce) return <>{children}</>;
  if (lite) return inView ? <LiteIn as="span" className="inline-block">{children}</LiteIn>
    : <motion.span className="inline-block" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay }}>{children}</motion.span>;
  const pieces: ReactNode[] = [];
  Children.forEach(children, child => {
    if (typeof child === "string") child.split(/(\s+)/).forEach(part => pieces.push(part));
    else if (isValidElement(child) && child.type === "br") pieces.push(child);
    else pieces.push(child);
  });
  let index = 0;
  return (
    <>
      {pieces.map((piece, key) => {
        if (typeof piece === "string" && !piece.trim()) return piece;
        if (isValidElement(piece) && piece.type === "br") return <br key={key} className={(piece.props as { className?: string }).className} />;
        const order = index++;
        const variants = {
          hidden: { opacity: 0, y: "70%", rotateX: -60, filter: "blur(8px)" },
          shown: { opacity: 1, y: "0%", rotateX: 0, filter: "blur(0px)", transition: { duration: 0.7, delay: delay + order * 0.06, ease: [0.2, 0.7, 0.2, 1] } },
        };
        // The outer box is watched, not the moving word: the word starts clipped out of sight, so it never counts as "in view".
        return (
          <motion.span key={key} className="inline-block overflow-hidden pb-[0.12em] align-bottom [perspective:600px]"
            initial="hidden" {...(inView ? { whileInView: "shown", viewport: { once: true, margin: "0px 0px -10% 0px" } } : { animate: "shown" })}>
            <motion.span className="inline-block origin-bottom" variants={variants}>
              {piece}
            </motion.span>
          </motion.span>
        );
      })}
    </>
  );
}

/** Rises into view: up, unblurred, slightly rotated back in 3D. */
export function Rise({ children, className, delay = 0, as = "div" }: { children: ReactNode; className?: string; delay?: number; as?: "div" | "li" | "section" }) {
  const reduce = useReducedMotion();
  const lite = useLite();
  const Component = motion[as];
  if (reduce) return <Component className={className}>{children}</Component>;
  if (lite) return <LiteIn as={as} className={className} delay={Math.min(delay, 0.2)}>{children}</LiteIn>;
  return (
    <Component className={className}
      initial={reduce ? false : { opacity: 0, y: 70, rotateX: -22, scale: 0.94, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ type: "spring", stiffness: 70, damping: 16, delay }}
      style={{ transformPerspective: 1000 }}>
      {children}
    </Component>
  );
}

/** Mouse position over an area, from -0.5 to 0.5, smoothed. */
export function useMouse() {
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, SPRING), sy = useSpring(y, SPRING);
  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - box.left) / box.width - 0.5);
    y.set((event.clientY - box.top) / box.height - 0.5);
  };
  const onPointerLeave = () => { x.set(0); y.set(0); };
  return { x: sx, y: sy, handlers: { onPointerMove, onPointerLeave } };
}

/** The hero picture: tilted back in 3D, it straightens and lifts as you scroll, and leans toward the mouse. */
export function HeroStage({ children, stickers, mouse }: { children: ReactNode; stickers?: ReactNode; mouse: { x: MotionValue<number>; y: MotionValue<number> } }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const progress = useSpring(scrollYProgress, SPRING);
  const scrollTilt = useTransform(progress, [0.25, 0.6], [16, -4]);
  const mouseTiltX = useTransform(mouse.y, [-0.5, 0.5], [7, -7]);
  const rotateX = useTransform(() => scrollTilt.get() + mouseTiltX.get());
  const rotateY = useTransform(mouse.x, [-0.5, 0.5], [-10, 10]);
  const scale = useTransform(progress, [0.25, 0.6], [0.92, 1.03]);
  const y = useTransform(progress, [0, 1], [40, -80]);
  const stickerX = useTransform(mouse.x, [-0.5, 0.5], [30, -30]);
  const stickerY = useTransform(() => mouse.y.get() * -30 + (progress.get() - 0.5) * -220);
  const lite = useLite();
  if (reduce) return <div className="relative">{children}<div className="pointer-events-none absolute inset-0">{stickers}</div></div>;
  if (lite) return (
    <motion.div className="relative" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }}>
      {children}
      {stickers && <div aria-hidden="true" className="pointer-events-none absolute inset-0">{stickers}</div>}
    </motion.div>
  );
  return (
    <div ref={ref} className="relative [perspective:1400px]">
      <motion.div style={{ rotateX, rotateY, scale, y, transformStyle: "preserve-3d" }} initial={{ opacity: 0, y: 120 }} animate={{ opacity: 1 }} transition={{ duration: 0.9, delay: 0.2 }}>
        {children}
      </motion.div>
      {stickers && <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ x: stickerX, y: stickerY }}>{stickers}</motion.div>}
    </div>
  );
}

/** A picture beside text: swings in from the side in 3D and drifts as you scroll. */
export function ScrollSwing({ children, flip, className }: { children: ReactNode; flip?: boolean; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const progress = useSpring(scrollYProgress, SPRING);
  const rotateY = useTransform(progress, [0, 0.45, 1], [flip ? 28 : -28, 0, flip ? -8 : 8]);
  const rotateX = useTransform(progress, [0, 0.45, 1], [12, 0, -6]);
  const scale = useTransform(progress, [0, 0.45, 1], [0.88, 1, 0.98]);
  const y = useTransform(progress, [0, 1], [36, -36]);
  const opacity = useTransform(progress, [0, 0.22], [0, 1]);
  const lite = useLite();
  if (reduce) return <div className={className}>{children}</div>;
  if (lite) return <LiteIn className={className}>{children}</LiteIn>;
  return (
    <div ref={ref} className={cn("[perspective:1400px]", className)}>
      <motion.div style={{ rotateY, rotateX, scale, y, opacity, transformStyle: "preserve-3d" }}>{children}</motion.div>
    </div>
  );
}

/** A tilted, floating label stuck onto a picture. */
export function Sticker({ children, className, rotate = -6, delay = 0, dark }: { children: ReactNode; className?: string; rotate?: number; delay?: number; dark?: boolean }) {
  return (
    <motion.span aria-hidden="true" className={cn("sticker absolute z-10", dark && "sticker-dark", className)}
      style={{ ["--rot" as string]: `${rotate}deg`, ["--delay" as string]: `${delay}s` }}
      initial={{ opacity: 0, scale: 0.3 }} animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.8 + delay * 0.25 }}>
      {children}
    </motion.span>
  );
}

const BUBBLES = [
  { size: 160, left: "4%", top: "6%", color: "#f9a03f", depth: 0.5 },
  { size: 90, left: "84%", top: "10%", color: "#ee2a7b", depth: 1.2 },
  { size: 60, left: "70%", top: "46%", color: "#8134af", depth: 1.8 },
  { size: 130, left: "-4%", top: "58%", color: "#515bd4", depth: 0.8 },
  { size: 44, left: "40%", top: "26%", color: "#ee2a7b", depth: 2.4 },
  { size: 76, left: "90%", top: "76%", color: "#f9a03f", depth: 1.5 },
  { size: 36, left: "18%", top: "88%", color: "#8134af", depth: 2.8 },
];

function Bubble({ bubble, tone, scroll }: { bubble: typeof BUBBLES[number]; tone: "creator" | "brand"; scroll: MotionValue<number> }) {
  const y = useTransform(scroll, value => value * -0.35 * bubble.depth);
  return (
    <motion.span className="bubble" style={{
      y, width: bubble.size, height: bubble.size, left: bubble.left, top: bubble.top,
      background: tone === "creator"
        ? `radial-gradient(circle at 30% 30%, #ffffffcc, ${bubble.color}88 45%, ${bubble.color}22 75%)`
        : "radial-gradient(circle at 30% 30%, #ffffff40, #3b82f640 45%, #6366f10d 75%)",
    }} />
  );
}

/** Glossy bubbles that move at different depths as the page scrolls. */
export function Bubbles(props: { tone?: "creator" | "brand"; className?: string }) {
  const lite = useLite();
  // Phones skip the bubbles: moving blurred shapes on every scroll frame is what made them lag.
  return lite ? null : <MovingBubbles {...props} />;
}

function MovingBubbles({ tone = "creator", className }: { tone?: "creator" | "brand"; className?: string }) {
  const { scrollY } = useScroll();
  const reduce = useReducedMotion();
  return (
    <div aria-hidden="true" className={cn("bubbles", className)}>
      {BUBBLES.map((bubble, index) => reduce
        ? <span key={index} className="bubble" style={{ width: bubble.size, height: bubble.size, left: bubble.left, top: bubble.top, background: bubble.color + "33" }} />
        : <Bubble key={index} bubble={bubble} tone={tone} scroll={scrollY} />)}
    </div>
  );
}

export type StoryStep = { eyebrow: string; title: string; body: string; visual: ReactNode };

function StoryText({ step, index, count, progress, tone, compact }: { step: StoryStep; index: number; count: number; progress: MotionValue<number>; tone: "creator" | "brand"; compact?: boolean }) {
  const start = index / count, end = (index + 1) / count;
  const opacity = useTransform(progress, [start - 0.08, start + 0.04, end - 0.04, end + 0.08], index === 0 ? [1, 1, 1, 0.25] : index === count - 1 ? [0.25, 1, 1, 1] : [0.25, 1, 1, 0.25]);
  const x = useTransform(progress, [start - 0.08, start + 0.04], index === 0 ? [0, 0] : [-14, 0]);
  const bar = useTransform(progress, [start, end], ["0%", "100%"]);
  return (
    <motion.li style={{ opacity, x }} className="relative pl-6">
      <span className="absolute left-0 top-1 h-[calc(100%-4px)] w-[3px] overflow-hidden rounded-full bg-current/10">
        <motion.span className={cn("block w-full rounded-full", tone === "creator" ? "creator-fill" : "bg-[#3b82f6]")} style={{ height: bar }} />
      </span>
      <p className="eyebrow">{step.eyebrow}</p>
      <h3 className={cn("font-extrabold leading-tight", compact ? "mt-1 text-lg xl:text-xl" : "mt-1.5 text-xl xl:text-2xl")}>{step.title}</h3>
      {!compact && <p className="mt-1.5 max-w-md text-sm leading-relaxed text-[var(--muted)] xl:text-[15px]">{step.body}</p>}
    </motion.li>
  );
}

function StoryVisual({ visual, index, count, progress }: { visual: ReactNode; index: number; count: number; progress: MotionValue<number> }) {
  const start = index / count, end = (index + 1) / count, fade = Math.min(0.06, 0.22 / count);
  const first = index === 0, last = index === count - 1;
  const opacity = useTransform(progress, [start - fade, start + fade, end - fade, end + fade], [first ? 1 : 0, 1, 1, last ? 1 : 0]);
  const rotateY = useTransform(progress, [start - fade * 2, start + fade, end - fade, end + fade * 2], [first ? 0 : 40, 0, 0, last ? 0 : -40]);
  const rotateX = useTransform(progress, [start - fade * 2, start + fade], [first ? 0 : 14, 0]);
  const scale = useTransform(progress, [start - fade * 2, start + fade, end - fade, end + fade * 2], [first ? 1 : 0.78, 1, 1, last ? 1 : 0.85]);
  const y = useTransform(progress, [start - fade * 2, start + fade, end - fade, end + fade * 2], [first ? 0 : 120, 0, 0, last ? 0 : -120]);
  return (
    <motion.div className="absolute inset-0 grid place-items-center" style={{ opacity, rotateY, rotateX, scale, y, transformStyle: "preserve-3d" }}>
      <div className="w-full max-w-[560px]">{visual}</div>
    </motion.div>
  );
}

/** A pinned section: the text steps light up and the product screens swap in 3D as you scroll. Phones get a simple stacked version. */
/** compact: the left side lists titles only and the picture carries the detail (used for feature lists). */
export function ScrollStory({ steps, tone, heading, compact }: { steps: StoryStep[]; tone: "creator" | "brand"; heading?: ReactNode; compact?: boolean }) {
  const lite = useLite();
  return (
    <section className="relative">
      {heading && <div className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 lg:pt-24">{heading}</div>}
      {lite ? (
        /* Phones, tablets and reduced motion: one step after another. */
        <ol className={cn("mx-auto max-w-6xl px-4 sm:px-6", heading ? "pb-12 pt-8" : "py-12", compact ? "space-y-6" : "space-y-12")}>
          {steps.map(step => (
            <li key={step.title} className={cn("grid items-center gap-6", !compact && "md:grid-cols-2")}>
              {!compact && <Rise>
                <p className="eyebrow">{step.eyebrow}</p>
                <h3 className="mt-2 text-2xl font-extrabold leading-tight">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[var(--muted)]">{step.body}</p>
              </Rise>}
              <Rise className="min-w-0">{step.visual}</Rise>
            </li>
          ))}
        </ol>
      ) : <PinnedStory steps={steps} tone={tone} compact={compact} />}
    </section>
  );
}

/** Wide screens: the pinned scroll story. Each step gets a set share of the scroll, so there's no dead space. */
function PinnedStory({ steps, tone, compact }: { steps: StoryStep[]; tone: "creator" | "brand"; compact?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.3 });
  return (
    // The pinned block is at most 760px tall and sits in the middle of tall screens, so there's no empty band around it.
    <div ref={ref} className="relative" style={{ height: `calc(min(100vh, 760px) + ${steps.length * (compact ? 38 : 60)}vh)` }}>
      <div className="sticky mx-auto grid max-w-6xl grid-cols-[0.9fr_1.1fr] items-center gap-12 px-6 pb-4"
        style={{ top: "max(0px, calc(50vh - 380px))", height: "min(100vh, 760px)", paddingTop: "clamp(12px, calc(448px - 50vh), 68px)" }}>
        <ol className={compact ? "space-y-[clamp(10px,2.2vh,22px)]" : "space-y-[clamp(14px,3vh,32px)]"}>
          {steps.map((step, index) => <StoryText key={step.title} step={step} index={index} count={steps.length} progress={progress} tone={tone} compact={compact} />)}
        </ol>
        <div className="relative h-[min(560px,calc(100vh-120px))] [perspective:1600px]">
          {steps.map((step, index) => <StoryVisual key={step.title} visual={step.visual} index={index} count={steps.length} progress={progress} />)}
        </div>
      </div>
    </div>
  );
}
