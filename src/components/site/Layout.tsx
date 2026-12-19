import { useEffect, useState, type ElementType, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowRight, Menu, Moon, Sun, X } from "lucide-react";
import { Bubbles, HeroStage, Rise, ScrollStory, ScrollSwing, Tilt, Words, useMouse } from "./Motion";
import { CREATORS_OPEN, legalLinks, platformLinks } from "@/lib/platformLinks";
import { cn } from "@/lib/utils";
import { DotfluenceMark } from "./DotfluenceMark";

export type Audience = "home" | "creator" | "brand";

type NavItem = { to: string; label: string; short?: string };

export const CREATOR_NAV: NavItem[] = [
  { to: "/creators", label: "Overview" },
  { to: "/creators/campaigns", label: "Campaigns & pay" },
  { to: "/creators/growth", label: "Grow" },
  { to: "/creators/media-kit", label: "Media kit" },
  { to: "/creators/faq", label: "FAQ" },
];

export const BRAND_NAV: NavItem[] = [
  { to: "/brands", label: "Overview" },
  { to: "/brands/discovery", label: "Discovery" },
  { to: "/brands/creator-lookup", label: "Creator lookup", short: "Lookup" },
  { to: "/brands/sourcing", label: "Managed sourcing", short: "Sourcing" },
  { to: "/brands/campaigns", label: "Campaigns" },
  { to: "/brands/payments", label: "Payments" },
  { to: "/agencies", label: "Agencies" },
  { to: "/pricing", label: "Pricing" },
];

const THEME: Record<Audience, string> = { home: "site-home", creator: "site-creator", brand: "site-brand" };

/** Sets the tab title and description (the site is a single-page app). */
export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [title, description]);
}

/** Fades sections up as they scroll into view. Content stays visible if JavaScript or the observer is missing. */
function useReveal(key: string) {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    document.documentElement.classList.add("js-reveal");
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) { entry.target.setAttribute("data-shown", "true"); observer.unobserve(entry.target); }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    document.querySelectorAll("[data-reveal]:not([data-shown])").forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, [key]);
}

export function Wordmark({ audience }: { audience: Audience }) {
  return (
    <Link to="/" className="inline-flex shrink-0 items-center gap-2 font-display text-lg font-extrabold tracking-tight sm:text-xl" aria-label="Dotfluence home">
      <DotfluenceMark />
      <span>Dotfluence</span>
      {audience !== "home" && (
        <span className="hidden rounded-full border border-current/15 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider opacity-70 min-[420px]:inline">
          {audience === "creator" ? "Creators" : "Business"}
        </span>
      )}
    </Link>
  );
}

/** The creator sign-up button. Until launch it says "Coming soon" and goes nowhere. */
export function CreatorSignup({ children, className }: { children: ReactNode; className?: string }) {
  if (!CREATORS_OPEN) return <span className={cn("creator-button creator-soon", className)}>Coming soon</span>;
  return <a href={platformLinks.creator.signup} className={cn("creator-button", className)}>{children}</a>;
}

function CreatorSoonBanner() {
  return (
    <p className="relative bg-[linear-gradient(90deg,#c71c64,#8134af_62%,#515bd4)] px-4 py-2.5 text-center text-sm font-bold text-white">
      Dotfluence for creators is launching soon. <span className="inline-block font-medium">Sign-ups open at launch.</span>
    </p>
  );
}

function PrimaryCta({ audience, className }: { audience: Audience; className?: string }) {
  if (audience === "creator") return <CreatorSignup className={cn("!min-h-10 !px-4 whitespace-nowrap text-sm", className)}>Join free</CreatorSignup>;
  if (audience === "brand") return <a href={platformLinks.brand.signup} className={cn("brand-button !min-h-10 !px-4 whitespace-nowrap text-sm", className)}>Start free</a>;
  return null;
}

export type BrandTheme = "dark" | "light";

export function SiteNav({ audience, theme, onToggleTheme }: { audience: Audience; theme?: BrandTheme; onToggleTheme?: () => void }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const links = audience === "creator" ? CREATOR_NAV : audience === "brand" ? BRAND_NAV : [];
  const login = audience === "brand" ? platformLinks.brand.login : CREATORS_OPEN ? platformLinks.creator.login : null;

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="site-nav" data-scrolled={scrolled || open}>
      <div className={cn("mx-auto flex h-16 items-center justify-between gap-3 px-4 sm:px-6", audience === "brand" ? "max-w-7xl" : "max-w-6xl")}>
        <Wordmark audience={audience} />
        {links.length > 0 && (
          <nav aria-label="Pages" className={cn("hidden items-center gap-0.5 whitespace-nowrap", audience === "brand" ? "xl:flex" : "lg:flex")}>
            {links.map(link => <NavLink key={link.to} to={link.to} end className="nav-link" title={link.short ? link.label : undefined}>{link.short ?? link.label}</NavLink>)}
          </nav>
        )}
        <div className="flex items-center gap-2">
          {audience === "home" ? (
            <>
              <Link to="/creators" className="nav-link hidden sm:inline-flex">For creators</Link>
              <Link to="/brands" className="nav-link hidden sm:inline-flex">For brands</Link>
              <a href={login ?? platformLinks.brand.login} className="rounded-full border border-white/15 px-4 py-2 text-sm font-bold hover:bg-white/5">Log in</a>
            </>
          ) : (
            <>
              {onToggleTheme && (
                <button type="button" onClick={onToggleTheme} aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"} title={theme === "light" ? "Dark theme" : "Light theme"}
                  className="hidden size-10 place-items-center rounded-full border border-current/15 transition-transform hover:rotate-12 sm:grid">
                  {theme === "light" ? <Moon className="size-[18px]" aria-hidden="true" /> : <Sun className="size-[18px]" aria-hidden="true" />}
                </button>
              )}
              {login && <a href={login} className="nav-link hidden whitespace-nowrap sm:inline-flex">Log in</a>}
              <PrimaryCta audience={audience} />
              <button type="button" onClick={() => setOpen(value => !value)} aria-expanded={open} aria-controls="site-menu"
                className={cn("grid size-10 place-items-center rounded-full border border-current/15", audience === "brand" ? "xl:hidden" : "lg:hidden")} aria-label={open ? "Close menu" : "Open menu"}>
                {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
              </button>
            </>
          )}
        </div>
      </div>
      {open && links.length > 0 && (
        <nav id="site-menu" aria-label="Pages" className={cn("border-t border-[var(--line)] px-4 pb-5 pt-2", audience === "brand" ? "xl:hidden" : "lg:hidden")}>
          <ul className="mx-auto grid max-w-6xl gap-1">
            {links.map(link => (
              <li key={link.to}>
                <NavLink to={link.to} end className={({ isActive }) => cn("flex items-center justify-between rounded-2xl px-4 py-3 text-base font-bold", isActive ? "bg-current/[.07]" : "opacity-80")}>
                  {link.label} <ArrowRight className="size-4 opacity-50" aria-hidden="true" />
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mx-auto mt-3 flex max-w-6xl flex-wrap gap-2 px-1 text-sm font-semibold">
            {login && <a href={login} className="rounded-full border border-current/15 px-4 py-2">Log in</a>}
            {audience === "brand" && <a href={platformLinks.agency.signup} className="rounded-full border border-current/15 px-4 py-2">Agency sign up</a>}
            {onToggleTheme && (
              <button type="button" onClick={onToggleTheme} className="inline-flex items-center gap-2 rounded-full border border-current/15 px-4 py-2 sm:hidden">
                {theme === "light" ? <Moon className="size-4" aria-hidden="true" /> : <Sun className="size-4" aria-hidden="true" />}
                {theme === "light" ? "Dark theme" : "Light theme"}
              </button>
            )}
            <Link to={audience === "creator" ? "/brands" : "/creators"} className="rounded-full px-4 py-2 opacity-70">
              {audience === "creator" ? "I’m a brand instead" : "I’m a creator instead"}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}

const FOOTER = [
  { title: "Creators", links: CREATOR_NAV.map(link => ({ ...link, label: link.label === "Overview" ? "Why Dotfluence" : link.label })) },
  { title: "Brands & agencies", links: BRAND_NAV.map(link => ({ ...link, label: link.label === "Overview" ? "Why Dotfluence" : link.label })) },
];

export function SiteFooter({ audience }: { audience: Audience }) {
  return (
    <footer className="border-t border-[var(--line)]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Wordmark audience={audience} />
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-[var(--muted)]">The Instagram campaign platform. Real numbers, verified posts and payment dates fixed before anyone applies.</p>
        </div>
        {FOOTER.map(group => (
          <div key={group.title}>
            <p className="text-sm font-extrabold">{group.title}</p>
            <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
              {group.links.map(link => <li key={link.to}><Link to={link.to} className="hover:text-[var(--ink)]">{link.label}</Link></li>)}
            </ul>
          </div>
        ))}
        <div>
          <p className="text-sm font-extrabold">Get started</p>
          <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
            <li>{CREATORS_OPEN ? <a href={platformLinks.creator.signup} className="hover:text-[var(--ink)]">Creator sign up</a> : "Creators: coming soon"}</li>
            <li><a href={platformLinks.brand.signup} className="hover:text-[var(--ink)]">Brand sign up</a></li>
            <li><a href={platformLinks.agency.signup} className="hover:text-[var(--ink)]">Agency sign up</a></li>
            {CREATORS_OPEN && <li><a href={platformLinks.creator.freeScore()} className="hover:text-[var(--ink)]">Free Instagram score</a></li>}
            <li><a href={platformLinks.contact} className="hover:text-[var(--ink)]">Talk to us</a></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl flex-col gap-3 border-t border-[var(--line)] px-4 py-6 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>© {new Date().getFullYear()} Dotfluence. Made in India for Instagram creators and brands.</p>
        <ul className="flex flex-wrap gap-x-4 gap-y-2">
          {legalLinks.map(link => <li key={link.href}><a className="hover:text-[var(--ink)]" href={link.href}>{link.label}</a></li>)}
        </ul>
      </div>
    </footer>
  );
}

/** Every marketing page: theme, sticky nav, content and footer. */
export function PageShell({ audience, children }: { audience: Audience; children: ReactNode }) {
  const { pathname } = useLocation();
  useReveal(pathname);
  const [theme, setTheme] = useState<BrandTheme>(() => {
    try { return localStorage.getItem("df-brand-theme") === "light" ? "light" : "dark"; } catch { return "dark"; }
  });
  const toggleTheme = () => setTheme(current => {
    const next = current === "light" ? "dark" : "light";
    try { localStorage.setItem("df-brand-theme", next); } catch { /* private mode */ }
    return next;
  });
  return (
    <div className={cn(THEME[audience], "relative flex min-h-screen flex-col")} data-theme={audience === "brand" ? theme : undefined}>
      {audience !== "brand" && <Bubbles className="!fixed" />}
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-white focus:px-4 focus:py-2 focus:text-black">Skip to content</a>
      {audience === "creator" && !CREATORS_OPEN && <CreatorSoonBanner />}
      <SiteNav audience={audience} theme={theme} onToggleTheme={audience === "brand" ? toggleTheme : undefined} />
      <main id="main" className="relative z-[1] flex-1">{children}</main>
      <SiteFooter audience={audience} />
    </div>
  );
}

export function Reveal({ as: Tag = "div", className, children, delay = 0 }: { as?: ElementType; className?: string; children: ReactNode; delay?: number }) {
  return <Tag data-reveal="" className={className} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>{children}</Tag>;
}

export function SectionTitle({ eyebrow, title, body, className, center }: { eyebrow?: string; title: ReactNode; body?: ReactNode; className?: string; center?: boolean }) {
  return (
    <Reveal className={cn("max-w-3xl", center && "mx-auto text-center", className)}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-4 text-[clamp(1.9rem,4.6vw,3.2rem)] font-extrabold leading-[1.05]"><Words>{title}</Words></h2>
      {body && <p className="mt-5 text-base leading-relaxed text-[var(--muted)] sm:text-lg">{body}</p>}
    </Reveal>
  );
}

export type Feature = { Icon: ElementType; title: string; body: string };

/** One feature, as a big card: used as the picture in a feature scroll story. */
function FeatureCard({ feature, index, total, audience }: { feature: Feature; index: number; total: number; audience: Audience }) {
  const { Icon, title, body } = feature;
  const brand = audience === "brand";
  return (
    <Tilt max={6} className={cn("relative mx-auto w-full max-w-[520px] overflow-hidden p-7 sm:p-10", brand ? "pro-card !rounded-[28px]" : "fun-card !rounded-[32px]")}>
      <div aria-hidden="true" className={cn("absolute -right-24 -top-24 size-72 rounded-full blur-3xl", brand ? "bg-[#3b82f6]/25" : "bg-[linear-gradient(45deg,#f9a03f,#ee2a7b,#8134af)] opacity-30")} />
      <div aria-hidden="true" className={cn("absolute -bottom-28 -left-20 size-64 rounded-full blur-3xl", brand ? "bg-[#6366f1]/15" : "bg-[#515bd4]/20")} />
      <div className="relative flex items-start justify-between">
        <span className={cn(brand ? "pro-icon !size-20 !rounded-3xl" : "sticker-icon !size-20 !rounded-[26px]")}><Icon className="size-9" aria-hidden="true" /></span>
        <span className={cn("font-display text-7xl font-extrabold leading-none tracking-tighter sm:text-8xl", brand ? "text-[var(--accent-ink)] opacity-25" : "creator-gradient-text opacity-40")} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <h3 className="relative mt-8 text-2xl font-extrabold leading-tight sm:text-3xl [transform:translateZ(30px)]">{title}</h3>
      <p className="relative mt-3 text-base leading-relaxed text-[var(--muted)] sm:text-lg [transform:translateZ(18px)]">{body}</p>
      <div className="relative mt-8 flex items-center gap-1.5" aria-hidden="true">
        {Array.from({ length: total }, (_, dot) => (
          <span key={dot} className={cn("h-1.5 rounded-full transition-all", dot === index ? "w-8" : "w-1.5 opacity-25", brand ? "bg-[#3b82f6]" : "creator-fill")} />
        ))}
      </div>
    </Tilt>
  );
}

/** A feature list, shown as a pinned scroll story: titles light up on the left while big cards swap in 3D on the right. */
export function FeatureGrid({ items, audience }: { items: Feature[]; audience: Audience; columns?: 2 | 3 | 4 }) {
  return (
    <ScrollStory compact tone={audience === "brand" ? "brand" : "creator"}
      steps={items.map((feature, index) => ({
        eyebrow: String(index + 1).padStart(2, "0"),
        title: feature.title,
        body: feature.body,
        visual: <FeatureCard feature={feature} index={index} total={items.length} audience={audience} />,
      }))} />
  );
}

/** A compact grid of small feature cards, for longer lists that shouldn't each take a scroll step. */
export function FeatureList({ items, audience }: { items: Feature[]; audience: Audience }) {
  const brand = audience === "brand";
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
      {items.map(({ Icon, title, body }, index) => (
        <Reveal as="li" key={title} delay={(index % 3) * 60} className={cn("flex gap-4 p-5 sm:p-6", brand ? "brand-card" : "creator-card")}>
          <span className={cn("grid size-10 shrink-0 place-items-center rounded-xl", brand ? "bg-[#3b82f6]/15 text-[var(--accent-ink)]" : "bg-[#ee2a7b]/10 text-[#c1176a]")}><Icon className="size-5" aria-hidden="true" /></span>
          <div className="min-w-0">
            <h3 className="font-bold leading-snug">{title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">{body}</p>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}

/** "Next: …" link at the end of each page, so the site reads as a guided tour. */
export function NextPage({ to, label, body, audience }: { to: string; label: string; body: string; audience: Audience }) {
  return (
    <Reveal className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:pb-24">
      <Link to={to} className={cn("group flex items-center justify-between gap-4 p-6 sm:p-8", audience === "brand" ? "brand-card hover:border-[#3b82f6]/50" : "creator-card")}>
        <div className="min-w-0">
          <p className="eyebrow">Next</p>
          <p className="mt-2 text-xl font-extrabold sm:text-2xl">{label}</p>
          <p className="mt-1 text-[var(--muted)]">{body}</p>
        </div>
        <span className={cn("grid size-12 shrink-0 place-items-center rounded-full text-white transition-transform group-hover:translate-x-1", audience === "brand" ? "bg-[#3b82f6]" : "creator-fill")}>
          <ArrowRight className="size-5" aria-hidden="true" />
        </span>
      </Link>
    </Reveal>
  );
}

export function CtaBand({ audience, title, body }: { audience: "creator" | "brand"; title: ReactNode; body: string }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
      <Reveal className={cn("relative overflow-hidden rounded-[32px] px-6 py-12 text-center sm:p-16 lg:p-20",
        audience === "creator" ? "bg-[#1c1424] text-white" : "brand-rings border border-[#3b82f6]/25 bg-[radial-gradient(700px_380px_at_50%_-20%,#3b82f640,transparent),var(--surface)]")}>
        <Bubbles tone={audience} />
        {audience === "creator" && <div aria-hidden="true" className="absolute -top-24 left-1/2 h-48 w-[80%] -translate-x-1/2 rounded-full bg-[linear-gradient(90deg,#f9a03f,#ee2a7b,#8134af,#515bd4)] opacity-40 blur-3xl" />}
        <h2 className="relative mx-auto max-w-2xl text-[clamp(1.9rem,4.6vw,3rem)] font-extrabold leading-tight">{title}</h2>
        <p className={cn("relative mx-auto mt-4 max-w-xl", audience === "creator" ? "text-white/70" : "text-[var(--muted)]")}>{body}</p>
        <div className="relative mt-8 flex flex-wrap justify-center gap-3">
          {audience === "creator" ? (
            <>
              <CreatorSignup>Join free <ArrowRight className="size-4" aria-hidden="true" /></CreatorSignup>
              {CREATORS_OPEN && <a href={platformLinks.creator.freeScore()} className="inline-flex min-h-12 items-center rounded-2xl border border-white/20 px-5 font-bold hover:bg-white/5">Get my free score</a>}
            </>
          ) : (
            <>
              <a href={platformLinks.brand.signup} className="brand-button">Start as a brand <ArrowRight className="size-4" aria-hidden="true" /></a>
              <a href={platformLinks.agency.signup} className="brand-ghost !min-h-12">Start as an agency</a>
            </>
          )}
        </div>
      </Reveal>
    </section>
  );
}

/** Top of every sub-page: words on the left, a product picture on the right (stacked on phones). */
export function Hero({ eyebrow, title, body, actions, visual, stickers, className }: { eyebrow: string; title: ReactNode; body: ReactNode; actions?: ReactNode; visual?: ReactNode; stickers?: ReactNode; className?: string }) {
  const mouse = useMouse();
  return (
    <section {...mouse.handlers} className={cn("mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-10 sm:px-6 sm:pt-16 lg:pb-24 lg:grid-cols-[1.05fr_1fr] lg:gap-14", className)}>
      <Reveal>
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 text-[clamp(2.3rem,6.4vw,4.4rem)] font-extrabold leading-[1.02]"><Words inView={false} delay={0.1}>{title}</Words></h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">{body}</p>
        {actions && <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap">{actions}</div>}
      </Reveal>
      {visual && (
        <div className="relative min-w-0"><HeroStage mouse={mouse} stickers={stickers}>{visual}</HeroStage></div>
      )}
    </section>
  );
}

/** Words beside a picture, alternating sides down the page. */
export function Split({ eyebrow, title, body, points, visual, flip }: { eyebrow: string; title: ReactNode; body: ReactNode; points?: string[]; visual: ReactNode; flip?: boolean }) {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 lg:py-20 lg:grid-cols-2 lg:gap-20">
      <div className={cn("min-w-0", flip && "lg:order-2")}>
        <SectionTitle eyebrow={eyebrow} title={title} body={body} />
        {points && (
          <Reveal as="ul" className="mt-7 space-y-4">
            {points.map(point => (
              <li key={point} className="flex gap-3 text-[15px] leading-relaxed">
                <span aria-hidden="true" className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-current/10 text-[11px] font-black">✓</span>
                <span>{point}</span>
              </li>
            ))}
          </Reveal>
        )}
      </div>
      <ScrollSwing flip={flip} className={cn("relative min-w-0", flip && "lg:order-1")}>{visual}</ScrollSwing>
    </section>
  );
}
