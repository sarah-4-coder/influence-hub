import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { CtaBand, Hero, PageShell, Reveal, SectionTitle, usePageMeta } from "@/components/site/Layout";
import { ScrollStory, Sticker } from "@/components/site/Motion";
import { BoardShot, LookupShot, PaymentsShot, VerifyShot } from "@/components/site/BrandMockups";
import { platformLinks } from "@/lib/platformLinks";

const PROBLEMS = [
  ["You can’t trust the numbers", "Screenshots hide fake followers."],
  ["Finding creators eats weeks", "Hashtags, DMs and messy sheets."],
  ["Nobody checks the post", "Wrong caption, missing #ad, deleted."],
  ["Payments are a mess", "40 creators, no ledger, no proof."],
];

/** Brands and agencies overview. */
const BrandsHome = () => {
  usePageMeta("For brands & agencies | Dotfluence", "Find real Instagram creators, run campaigns in one workspace, get every post verified and pay creators after the campaign. Your first campaign is free.");
  return (
    <PageShell audience="brand">
      <Hero
        eyebrow="For brands & agencies"
        title={<>Find real creators. <em className="brand-gradient-text">Pay for real results.</em></>}
        body="Check real numbers, run the campaign in one place, and pay only after posts are live. First campaign free."
        actions={<>
          <a href={platformLinks.brand.signup} className="brand-button">Start free <ArrowRight className="size-4" aria-hidden="true" /></a>
          <Link to="/agencies" className="brand-ghost !min-h-12">I run an agency</Link>
        </>}
        stickers={<><Sticker dark className="-top-4 left-4" rotate={-5} delay={0}>✓ Post verified</Sticker><Sticker dark className="-bottom-4 right-6" rotate={4} delay={1.4}>No fake followers</Sticker></>}
        visual={<BoardShot />}
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <SectionTitle eyebrow="Why it’s hard today" title={<>Influencer marketing shouldn’t feel like <em className="brand-gradient-text">a gamble.</em></>} />
        <div className="swipe-row mt-10 grid gap-4 sm:grid-cols-2">
          {PROBLEMS.map(([title, body], index) => (
            <Reveal key={title} delay={index * 60} className="brand-card flex gap-4 p-6">
              <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-red-500/15 text-sm font-black text-red-300">✕</span>
              <div><h3 className="text-lg font-semibold">{title}</h3><p className="mt-1 text-[15px] leading-relaxed text-[var(--muted)]">{body}</p></div>
            </Reveal>
          ))}
        </div>
      </section>

      <ScrollStory tone="brand"
        heading={<SectionTitle eyebrow="How it works" title={<>From first search to <em className="brand-gradient-text">final payout.</em></>} />}
        steps={[
          { eyebrow: "Before you spend anything", title: "See the real numbers, and the red flags", body: "Official Instagram numbers, with a warning on fakes.", visual: <LookupShot warning /> },
          { eyebrow: "While it runs", title: "Every creator on one board", body: "Shortlist, negotiate and approve in one place.", visual: <BoardShot /> },
          { eyebrow: "After the post goes live", title: "Pay for what was actually posted", body: "We check every post, tags included.", visual: <div className="flex justify-center"><VerifyShot /></div> },
          { eyebrow: "At the end", title: "One payment, every creator paid", body: "One checkout. We pay each creator.", visual: <PaymentsShot /> },
        ]} />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <SectionTitle eyebrow="Your way" title={<>Run it yourself, or <em className="brand-gradient-text">let us run it.</em></>} />
        <div className="swipe-row mt-10 grid gap-4 md:grid-cols-2">
          <Reveal className="brand-card p-7">
            <p className="text-xs font-bold uppercase tracking-[.16em] text-[var(--muted)]">Self-managed</p>
            <h3 className="mt-2 text-2xl font-semibold">You drive, we keep it honest</h3>
            <p className="mt-2 leading-relaxed text-[var(--muted)]">You run it. We check posts and handle payments. First campaign free, then 7% plus a pass or plan.</p>
          </Reveal>
          <Reveal className="rounded-2xl border border-[#3b82f6]/40 bg-[radial-gradient(500px_260px_at_100%_0,#3b82f633,transparent),var(--surface)] p-7" delay={80}>
            <p className="text-xs font-bold uppercase tracking-[.16em] text-[var(--accent-ink)]">Dotfluence Managed Service</p>
            <h3 className="mt-2 text-2xl font-semibold">Our team runs the campaign</h3>
            <p className="mt-2 leading-relaxed text-[var(--muted)]">We handle creators, content and deadlines. 17% on payouts, no pass needed.</p>
          </Reveal>
        </div>
      </section>

      <CtaBand audience="brand" title={<>Your first campaign is <em className="brand-gradient-text">on us.</em></>} body="No fee on your first self-managed campaign." />
      <div className="h-10" />
    </PageShell>
  );
};

export default BrandsHome;
