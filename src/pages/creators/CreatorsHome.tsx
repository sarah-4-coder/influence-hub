import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { CtaBand, Hero, PageShell, Reveal, SectionTitle, usePageMeta } from "@/components/site/Layout";
import { ScrollStory, Sticker } from "@/components/site/Motion";
import { CampaignsPhone, GrowthPhone, MediaKitPhone, PaymentTrack } from "@/components/site/CreatorMockups";
import { platformLinks } from "@/lib/platformLinks";

const BEFORE_AFTER = [
  ["Chasing brands for months", "Payday fixed before you apply"],
  ["Brands vanish after you post", "Late brands get paused"],
  ["Deals changing in DMs", "One signed agreement"],
  ["Rate card as a screenshot", "A live media kit"],
];

/** Creators overview: the pain, what changes, and where to read more. */
const CreatorsHome = () => {
  usePageMeta("For creators | Dotfluence", "Paid Instagram campaigns with the payment date fixed before you apply. Keep 100% of your fee, plus a free Instagram score, AI coach and media kit.");
  return (
    <PageShell audience="creator">
      <Hero
        eyebrow="For Instagram creators"
        title={<>Get brand deals. <em className="creator-gradient-text">Get paid on time.</em></>}
        body="Paid campaigns from real brands. See your fee and your payday before you say yes."
        actions={<>
          <a href={platformLinks.creator.signup} className="creator-button">Join free <ArrowRight className="size-4" aria-hidden="true" /></a>
          <Link to="/creators/campaigns" className="creator-ghost !min-h-12">How payments work</Link>
        </>}
        stickers={<><Sticker className="left-0 top-10" rotate={-8} delay={0}>💸 Paid on time</Sticker><Sticker className="right-0 top-1/3" rotate={7} delay={1.2}>✨ 100% your fee</Sticker><Sticker className="bottom-16 left-2" rotate={-4} delay={2.4}>🔥 12 new campaigns</Sticker></>}
        visual={
          <div className="relative flex items-end justify-center gap-4">
            <div aria-hidden="true" className="absolute inset-10 rounded-full bg-[linear-gradient(45deg,#f9a03f,#ee2a7b,#8134af,#515bd4)] opacity-30 blur-3xl" />
            <CampaignsPhone className="relative" />
            <PaymentTrack className="absolute -bottom-6 -right-2 hidden !max-w-[250px] scale-90 xl:block" />
          </div>
        }
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <SectionTitle eyebrow="What changes" title={<>Creator life, <em className="creator-gradient-text">before and after</em> Dotfluence.</>} />
        <Reveal className="creator-card mt-8 overflow-hidden">
          <div className="hidden grid-cols-2 border-b border-[var(--line)] text-xs font-extrabold uppercase tracking-[.14em] text-[var(--muted)] sm:grid">
            <p className="px-6 py-4">Before</p><p className="border-l border-[var(--line)] px-6 py-4">With Dotfluence</p>
          </div>
          <ul>
            {BEFORE_AFTER.map(([before, after]) => (
              <li key={before} className="grid border-b border-[var(--line)] last:border-0 sm:grid-cols-2">
                <p className="flex gap-3 px-5 pt-4 text-[var(--muted)] line-through decoration-[#ee2a7b66] sm:px-6 sm:py-4"><span aria-hidden="true" className="no-underline">✕</span>{before}</p>
                <p className="flex gap-3 px-5 pb-4 pt-2 font-bold sm:border-l sm:border-[var(--line)] sm:px-6 sm:py-4"><span aria-hidden="true" className="creator-gradient-text">✓</span>{after}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <SectionTitle eyebrow="And while you wait for the next deal" title={<>Free tools to <em className="creator-gradient-text">grow</em> and get noticed.</>} />
        <div className="swipe-row mt-10 grid items-start gap-10 md:grid-cols-2">
          <Reveal className="text-center"><GrowthPhone /><p className="mt-4 font-bold">Score, breakdown and a daily AI coach</p></Reveal>
          <Reveal className="text-center" delay={100}><MediaKitPhone /><p className="mt-4 font-bold">A media kit that updates itself</p></Reveal>
        </div>
      </section>

      <ScrollStory tone="creator"
        heading={<SectionTitle eyebrow="How it works" title={<>From sign up to <em className="creator-gradient-text">paid.</em></>} />}
        steps={[
          { eyebrow: "Step 1", title: "Join with your Instagram", body: "Add your username. We fill in the rest.", visual: <GrowthPhone /> },
          { eyebrow: "Step 2", title: "Apply to campaigns", body: "See the fee and payday. Agree, post, share the link.", visual: <CampaignsPhone /> },
          { eyebrow: "Step 3", title: "Get paid on the date", body: "We check the post, then pay your UPI or bank.", visual: <div className="flex justify-center"><PaymentTrack /></div> },
          { eyebrow: "Bonus", title: "Get found by brands", body: "Brands send deals straight from your media kit.", visual: <MediaKitPhone /> },
        ]} />

      <CtaBand audience="creator" title={<>Your next brand deal should <em className="creator-gradient-text">pay on time.</em></>} body="Free. Two minutes with your Instagram username." />
      <div className="h-10" />
    </PageShell>
  );
};

export default CreatorsHome;

