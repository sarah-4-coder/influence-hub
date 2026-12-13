import { ArrowRight, BadgeCheck, Building2, CheckCircle2, FileCheck2, Handshake, Megaphone, SearchCheck, ShieldCheck, Sparkles, Wallet } from "lucide-react";
import type { ElementType } from "react";
import { Link } from "react-router-dom";
import { PageShell, Reveal, SectionTitle, usePageMeta } from "@/components/site/Layout";
import { CampaignsPhone } from "@/components/site/CreatorMockups";
import { BoardShot } from "@/components/site/BrandMockups";

const PAINS = [
  {
    who: "For creators, today",
    items: [
      ["Late payments, or none at all", "You post, the brand goes quiet, and you spend weeks asking for your money."],
      ["Deals that keep changing", "Nothing is written down, so the brief changes after the price is agreed."],
      ["No way to show your worth", "Your rate card is a screenshot, and brands can’t see your real numbers."],
    ],
  },
  {
    who: "For brands and agencies, today",
    items: [
      ["Numbers you can’t trust", "Stats arrive as screenshots anyone can edit. Fake followers look real."],
      ["Posts late, wrong or missing", "Nobody checks the caption, the tags, or if the post ever went live."],
      ["Too many chats and sheets", "Briefs, fees, approvals and payments spread everywhere, and no proof at the end."],
    ],
  },
];

const FLOW = [
  { Icon: Megaphone, who: "Brand", title: "Posts a campaign", body: "The brief, the budget and the date creators get paid, all set before anyone applies." },
  { Icon: Handshake, who: "Creator", title: "Applies and agrees a fee", body: "Creators with real Instagram numbers apply. The fee is agreed in writing." },
  { Icon: FileCheck2, who: "Dotfluence", title: "Checks the post", body: "The brand approves the content. Then we check the live post on Instagram." },
  { Icon: Wallet, who: "Dotfluence", title: "Handles the payment", body: "The brand pays through Dotfluence. The creator gets the full fee, on time." },
];

const PROMISES = [
  { value: "Free", label: "for creators. They keep 100% of their fee." },
  { value: "1st", label: "campaign free for every brand and agency." },
  { value: "Real", label: "numbers from Instagram’s official API. No screenshots." },
  { value: "One", label: "place for creators, campaigns, content and payments." },
];

function Perks({ items, iconClass }: { items: [ElementType, string][]; iconClass: string }) {
  return (
    <ul className="relative mt-5 hidden gap-2 text-[15px] font-semibold sm:grid">
      {items.map(([Icon, label]) => <li key={label} className="flex items-center gap-2"><Icon className={`size-4 shrink-0 ${iconClass}`} aria-hidden="true" />{label}</li>)}
    </ul>
  );
}

/** The two doors: creator or brand/agency. */
function Choice({ compact }: { compact?: boolean }) {
  return (
    <div className="grid gap-4 text-left md:grid-cols-2">
      <Link to="/creators" className="group relative flex flex-col overflow-hidden rounded-[28px] bg-[#faf6f2] p-6 text-[#1c1424] shadow-[0_30px_80px_-30px_#ee2a7b80] transition-transform hover:-translate-y-1 sm:p-8">
        <div aria-hidden="true" className="absolute -right-16 -top-16 size-56 rounded-full bg-[linear-gradient(45deg,#f9a03f,#ee2a7b,#8134af)] opacity-25 blur-3xl" />
        <p className="relative flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.16em] text-[#8134af]"><Sparkles className="size-4" aria-hidden="true" /> I’m a creator</p>
        <h2 className="relative mt-3 font-display text-[clamp(1.7rem,3.6vw,2.4rem)] font-extrabold leading-[1.05]">Get brand deals. <span className="creator-gradient-text">Get paid on time.</span></h2>
        {!compact && <Perks iconClass="text-[#8134af]" items={[[Wallet, "Free to join. Keep your full fee"], [ShieldCheck, "See your payday before you say yes"], [BadgeCheck, "Free Instagram score and media kit"]]} />}
        <span className="creator-button relative mt-5 w-full sm:mt-6 sm:w-fit">I’m a creator <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
      </Link>

      <Link to="/brands" className="group relative flex flex-col overflow-hidden rounded-[28px] border border-[#3b82f6]/30 bg-[radial-gradient(520px_300px_at_100%_0,#3b82f645,transparent),#05070b] p-6 text-[#f5f7fb] shadow-[0_30px_80px_-30px_#3b82f680] transition-transform hover:-translate-y-1 sm:p-8">
        <p className="relative flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.16em] text-[#93c5fd]"><Building2 className="size-4" aria-hidden="true" /> I’m a brand or agency</p>
        <h2 className="relative mt-3 font-outfit text-[clamp(1.7rem,3.6vw,2.4rem)] font-semibold leading-[1.05] tracking-[-0.04em]">Find real creators. <span className="brand-gradient-text">Pay for real results.</span></h2>
        {!compact && <Perks iconClass="text-[#60a5fa]" items={[[SearchCheck, "Check any creator’s real numbers"], [CheckCircle2, "Every post checked before you pay"], [Building2, "One login for all your clients"]]} />}
        <span className="brand-button relative mt-5 w-full sm:mt-6 sm:w-fit">I’m a brand or agency <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
      </Link>
    </div>
  );
}

/** Home: choose your side first, then learn what Dotfluence is and why it exists. */
const Welcome = () => {
  usePageMeta("Dotfluence | Brand deals, made simple",
    "Dotfluence connects Instagram creators with brands and agencies. Real numbers, checked posts and payments on time.");
  return (
    <PageShell audience="home">
      {/* 1. Hero: the choice comes first */}
      <section className="relative mx-auto max-w-6xl px-4 pb-16 pt-6 text-center sm:px-6 sm:pt-14">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-bold text-white/80 sm:text-sm">
            <span className="size-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" aria-hidden="true" /> The Instagram campaign platform
          </span>
          <h1 className="mx-auto mt-5 max-w-4xl text-[clamp(2.4rem,7vw,5rem)] font-extrabold leading-[1]">
            Brand deals, <em className="creator-gradient-text">made simple.</em>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            Dotfluence connects Instagram creators with brands and agencies. Fair deals, real numbers and payments on time.
          </p>
          <p className="mt-6 text-sm font-extrabold uppercase tracking-[.18em] text-white/60">Who are you?</p>
        </Reveal>
        <Reveal className="mt-4" delay={100}><Choice /></Reveal>
      </section>

      {/* 2. What it looks like */}
      <section className="relative mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <SectionTitle center eyebrow="What is Dotfluence?" title={<>One place where creators and brands <em className="creator-gradient-text">work together.</em></>}
          body="Brands post campaigns. Creators apply. Dotfluence checks the numbers, checks the posts and makes sure everyone gets paid." />
        <Reveal className="relative mx-auto mt-12 grid max-w-5xl items-end gap-6 text-left md:grid-cols-[1fr_300px]" delay={120}>
          <div aria-hidden="true" className="absolute inset-x-10 -top-6 h-40 rounded-full bg-[linear-gradient(90deg,#f9a03f,#ee2a7b,#8134af,#3b82f6)] opacity-25 blur-3xl" />
          <BoardShot className="relative hidden md:block" />
          <CampaignsPhone className="relative" />
        </Reveal>
      </section>

      {/* 3. The problem */}
      <section id="problem" className="scroll-mt-20 border-y border-white/5 bg-white/[.02] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionTitle center eyebrow="Why we built it" title={<>Influencer marketing is <em className="creator-gradient-text">broken.</em> For everyone.</>}
            body="Most brand deals still happen in DMs and screenshots. Creators wait months to get paid. Brands can’t tell real followers from fake ones. Nobody checks the post." />
        </div>
        <div className="mx-auto mt-12 grid max-w-6xl gap-4 px-4 sm:px-6 md:grid-cols-2">
          {PAINS.map((group, groupIndex) => (
            <Reveal key={group.who} className="pain-card" delay={groupIndex * 80}>
              <p className="eyebrow">{group.who}</p>
              <ul className="mt-4 divide-y divide-white/5">
                {group.items.map(([title, body]) => (
                  <li key={title} className="flex gap-3 py-4 first:pt-1 last:pb-0">
                    <span aria-hidden="true" className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-[#ef4444]/15 text-xs font-black text-[#fca5a5]">✕</span>
                    <span><span className="block font-bold">{title}</span><span className="block text-[15px] leading-relaxed text-[var(--muted)]">{body}</span></span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 4. How it works */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionTitle eyebrow="How it works" title={<>We stand in the middle, so <em className="creator-gradient-text">both sides keep their word.</em></>} />
        <ol className="relative mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FLOW.map(({ Icon, who, title, body }, index) => (
            <Reveal as="li" key={title} delay={index * 80} className="pain-card relative">
              <div className="flex items-center justify-between">
                <span className="creator-gradient-text font-display text-4xl font-extrabold">0{index + 1}</span>
                <span className="grid size-10 place-items-center rounded-xl bg-white/5"><Icon className="size-5 text-white/80" aria-hidden="true" /></span>
              </div>
              <p className="mt-4 text-[11px] font-extrabold uppercase tracking-[.16em] text-[var(--muted)]">{who}</p>
              <h3 className="mt-1 text-xl font-bold">{title}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--muted)]">{body}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {PROMISES.map(promise => (
            <div key={promise.label} className="bg-[#0d0b12] p-6">
              <p className="creator-gradient-text font-display text-5xl font-extrabold">{promise.value}</p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{promise.label}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* 5. Choose again at the end */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <SectionTitle center title={<>Ready? <em className="creator-gradient-text">Pick your side.</em></>} />
        <Reveal className="mt-8"><Choice compact /></Reveal>
      </section>
    </PageShell>
  );
};

export default Welcome;
