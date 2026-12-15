import { ArrowRight, BarChart3, BriefcaseBusiness, CalendarCheck, IndianRupee, LayoutTemplate, MessageSquareText, ShieldCheck, Wallet } from "lucide-react";
import { Link } from "react-router-dom";
import { CtaBand, FeatureGrid, Hero, NextPage, PageShell, Reveal, SectionTitle, usePageMeta } from "@/components/site/Layout";
import { ScrollStory, Sticker } from "@/components/site/Motion";
import { CampaignsPhone, GrowthPhone, MediaKitPhone, PaymentTrack } from "@/components/site/CreatorMockups";
import { platformLinks } from "@/lib/platformLinks";

const BEFORE_AFTER = [
  ["Asking brands for your money for months", "The payment date is on the campaign before you apply"],
  ["Brands that disappear after you post", "Brands who miss the date can’t publish new campaigns"],
  ["Fees and briefs changing in DMs", "Fee, deliverables and caption rules in an agreement you sign"],
  ["Rate card as a screenshot", "A live media kit with numbers straight from Instagram"],
  ["Guessing what to post next", "A score out of 100 and a weekly AI coach"],
];

const BENEFITS = [
  { Icon: BriefcaseBusiness, title: "Paid campaigns that fit you", body: "Brands post Instagram campaigns with the brief, deliverables and budget up front. Apply to the ones that match your niche and size." },
  { Icon: CalendarCheck, title: "Know when you’ll be paid", body: "Every paid campaign shows its payment deadline before you apply. The brand sets it when publishing and can’t move it later." },
  { Icon: ShieldCheck, title: "Brands held to the date", body: "Brands pay through Dotfluence, then we pay you. If a brand misses the date, it can’t publish new campaigns until it pays." },
  { Icon: IndianRupee, title: "No commission from you", body: "Joining is free and Dotfluence takes nothing from your fee. Brands pay our charge on top. Only tax (TDS) is deducted." },
  { Icon: MessageSquareText, title: "Negotiate in the open", body: "Ask for more if the brief deserves it. Counter-offers and approvals live in one thread, not lost in DMs." },
  { Icon: Wallet, title: "Straight to UPI or bank", body: "Add your UPI ID or bank account once. Every payout has a reference you can check." },
];

const EXPLORE = [
  { to: "/creators/campaigns", Icon: BriefcaseBusiness, title: "Campaigns & getting paid", body: "How you find campaigns, agree a fee and get paid." },
  { to: "/creators/growth", Icon: BarChart3, title: "Grow your Instagram", body: "Your score out of 100, a weekly AI coach and how you compare." },
  { to: "/creators/media-kit", Icon: LayoutTemplate, title: "Your media kit", body: "One link brands trust, built from Instagram in a tap." },
];

/** Creators overview: the pain, what changes, and where to read more. */
const CreatorsHome = () => {
  usePageMeta("For creators | Dotfluence", "Paid Instagram campaigns with the payment date fixed before you apply. No commission from creators, plus a free Instagram score, AI coach and media kit.");
  return (
    <PageShell audience="creator">
      <Hero
        eyebrow="For Instagram creators"
        title={<>Get brand deals. <em className="creator-gradient-text">Know your payday.</em></>}
        body="Find paid campaigns from real brands. See how much you’ll earn and when you’ll be paid, before you say yes. Free to join."
        actions={<>
          <a href={platformLinks.creator.signup} className="creator-button">Join free <ArrowRight className="size-4" aria-hidden="true" /></a>
          <Link to="/creators/campaigns" className="creator-ghost !min-h-12">How payments work</Link>
        </>}
        stickers={<><Sticker className="left-0 top-10" rotate={-8} delay={0}>💸 Payday shown first</Sticker><Sticker className="right-0 top-1/3" rotate={7} delay={1.2}>✨ No commission</Sticker><Sticker className="bottom-16 left-2" rotate={-4} delay={2.4}>🔥 New campaigns</Sticker></>}
        visual={
          <div className="relative flex items-end justify-center gap-4">
            <div aria-hidden="true" className="absolute inset-10 rounded-full bg-[linear-gradient(45deg,#f9a03f,#ee2a7b,#8134af,#515bd4)] opacity-30 blur-3xl" />
            <CampaignsPhone className="relative" />
            <PaymentTrack className="absolute -bottom-6 -right-2 hidden !max-w-[250px] scale-90 xl:block" />
          </div>
        }
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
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

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <SectionTitle eyebrow="What you get" title={<>Everything a working creator needs. <em className="creator-gradient-text">Free.</em></>}
          body="Dotfluence charges brands, never creators. Here’s what that gets you." />
        <div className="mt-10 lg:mt-14"><FeatureGrid audience="creator" items={BENEFITS} /></div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <SectionTitle eyebrow="And while you wait for the next deal" title={<>Free tools to <em className="creator-gradient-text">grow</em> and get noticed.</>} />
        <div className="mt-10 grid items-start gap-10 md:grid-cols-2 lg:mt-14">
          <Reveal className="text-center"><GrowthPhone /><p className="mt-4 font-bold">Score, breakdown and a weekly AI coach</p></Reveal>
          <Reveal className="text-center" delay={100}><MediaKitPhone /><p className="mt-4 font-bold">A media kit that updates itself</p></Reveal>
        </div>
      </section>

      <ScrollStory tone="creator"
        heading={<SectionTitle eyebrow="How it works" title={<>From sign up to <em className="creator-gradient-text">paid.</em></>} />}
        steps={[
          { eyebrow: "Step 1", title: "Join with your Instagram", body: "Add your username. We fill in your photo, bio and numbers. Add your niche, city and payout details and you’re done.", visual: <GrowthPhone /> },
          { eyebrow: "Step 2", title: "Apply to campaigns", body: "See the fee, the work and the payment date. Apply, agree the fee, then post and share the link.", visual: <CampaignsPhone /> },
          { eyebrow: "Step 3", title: "Get approved and paid", body: "We check your post is live with the right tags and the brand approves it. The brand pays by the date you saw, and we pay your UPI or bank.", visual: <div className="flex justify-center"><PaymentTrack /></div> },
          { eyebrow: "Bonus", title: "Get found by brands", body: "Your media kit updates itself, and brands can send you deals straight from it.", visual: <MediaKitPhone /> },
        ]} />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <SectionTitle eyebrow="Explore" title="See every detail" />
        <div className="mt-10 grid gap-5 md:grid-cols-3 lg:mt-14 lg:gap-6">
          {EXPLORE.map(({ to, Icon, title, body }, index) => (
            <Reveal key={to} delay={index * 80}>
              <Link to={to} className="creator-card group flex h-full flex-col p-6 transition-transform hover:-translate-y-1">
                <Icon className="size-6 text-[#8134af]" aria-hidden="true" />
                <h3 className="mt-4 text-xl font-bold">{title}</h3>
                <p className="mt-1.5 flex-1 leading-relaxed text-[var(--muted)]">{body}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 font-bold text-[#8134af]">Read more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand audience="creator" title={<>Your next brand deal should <em className="creator-gradient-text">pay on time.</em></>} body="Free to join. Takes two minutes with your Instagram username. No password needed." />
      <NextPage audience="creator" to="/creators/campaigns" label="Campaigns & getting paid" body="How payments work, step by step." />
      <div className="h-10" />
    </PageShell>
  );
};

export default CreatorsHome;

