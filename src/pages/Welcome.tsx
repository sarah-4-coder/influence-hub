import { ArrowRight, BadgeCheck, Building2, FileCheck2, Handshake, Megaphone, ShieldCheck, Sparkles, Wallet } from "lucide-react";
import { Link } from "react-router-dom";
import { SiteFooter, SiteHeader, usePageMeta } from "@/components/site/SiteChrome";
import { platformLinks } from "@/lib/platformLinks";

const FLOW = [
  { Icon: Megaphone, who: "Brand", title: "Posts a campaign", body: "Brief, deliverables, budget, dates and the date creators will be paid, all set before anyone applies." },
  { Icon: Handshake, who: "Creator", title: "Applies and agrees a fee", body: "Creators with real Instagram numbers apply. Each fee is agreed in writing, in one thread." },
  { Icon: FileCheck2, who: "Dotfluence", title: "Checks the content", body: "The brand approves the draft, and we check the post is live on Instagram with the agreed caption and tags." },
  { Icon: Wallet, who: "Dotfluence", title: "Handles the money", body: "The brand pays through Dotfluence after the campaign and we pay the creator to UPI or bank. Invoices for both." },
];

const APART = [
  { Icon: ShieldCheck, title: "Protected payments", body: "The payment date is fixed before a creator applies. Every rupee moves through Dotfluence, and brands who miss a deadline can’t post new campaigns until they pay." },
  { Icon: BadgeCheck, title: "Real Instagram numbers", body: "Followers, engagement and recent posts come from Instagram’s official API. No screenshots, no guessed reach." },
  { Icon: FileCheck2, title: "Posts verified, not trusted", body: "Content is approved before it goes live, then checked on Instagram after, so brands pay for what was promised." },
  { Icon: Building2, title: "One workspace, end to end", body: "Sourcing, briefs, applications, content, payments and invoices, instead of WhatsApp threads and spreadsheets." },
];

/** Home: tells people what Dotfluence is, then lets them choose their side. */
const Welcome = () => {
  usePageMeta("Dotfluence | Instagram campaigns with protected payments",
    "Dotfluence connects Instagram creators with brands and agencies in India: real Instagram numbers, verified posts and payments that move through one platform.");
  return (
    <div className="site-creator flex min-h-screen flex-col">
      <SiteHeader>
        <a className="creator-ghost hidden sm:inline-flex" href={platformLinks.brand.login}>Brand log in</a>
        <a className="creator-ghost" href={platformLinks.creator.login}>Creator log in</a>
      </SiteHeader>

      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-4 pb-10 pt-4 text-center sm:px-6 sm:pt-10">
          <span className="creator-chip"><Sparkles className="size-4" aria-hidden="true" /> India’s Instagram campaign platform</span>
          <h1 className="mx-auto mt-5 max-w-4xl text-[clamp(2.3rem,6.6vw,4.6rem)] font-extrabold leading-[1.03]">
            Instagram campaigns where everyone gets what was <em className="creator-gradient-text">promised.</em>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-[#6a6175]">
            Brands find creators with real numbers. Creators get paid on a date fixed up front. Dotfluence checks the posts and moves the money in between.
          </p>
          <p className="mt-8 font-bold">Who are you here as?</p>
        </section>

        <section aria-label="Choose your side" className="mx-auto grid max-w-6xl gap-4 px-4 sm:px-6 md:grid-cols-2">
          <Link to="/influencer" className="creator-card group flex flex-col p-6 transition-transform hover:-translate-y-1 sm:p-8">
            <span className="creator-fill grid size-12 place-items-center rounded-2xl"><Sparkles className="size-6" aria-hidden="true" /></span>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight">I’m a <em>creator</em></h2>
            <p className="mt-2 text-[#6a6175]">Paid brand campaigns, payments you can count on, a media kit and free tools to grow your Instagram.</p>
            <ul className="mt-5 space-y-2 text-sm font-semibold">
              <li>✓ Free to join, you keep 100% of your agreed fee</li>
              <li>✓ Payment date known before you apply</li>
              <li>✓ Free Instagram score and AI growth coach</li>
            </ul>
            <span className="creator-button mt-auto w-fit !mt-7">For creators <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
          </Link>

          <Link to="/agency" className="group flex flex-col rounded-[28px] p-6 text-[#f5f7fb] transition-transform hover:-translate-y-1 sm:p-8"
            style={{ background: "radial-gradient(520px 320px at 100% 0, #3b82f640, transparent), #050505" }}>
            <span className="grid size-12 place-items-center rounded-2xl bg-[#3b82f6]"><Building2 className="size-6" aria-hidden="true" /></span>
            <h2 className="mt-5 font-outfit text-3xl font-semibold leading-tight tracking-[-0.04em]">I’m a brand or agency</h2>
            <p className="mt-2 text-[#c7cede]">Find the right creators, run every campaign in one workspace, and pay only after the content is live.</p>
            <ul className="mt-5 space-y-2 text-sm font-semibold text-[#e2e8f0]">
              <li>✓ Your first campaign is free</li>
              <li>✓ Creator sourcing and official Instagram data</li>
              <li>✓ Posts verified before you pay</li>
            </ul>
            <span className="brand-button mt-auto w-fit !mt-7">For brands and agencies <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
          </Link>
        </section>

        <section aria-labelledby="flow-title" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 id="flow-title" className="max-w-2xl text-[clamp(1.9rem,4.5vw,3rem)] font-extrabold leading-tight">How a campaign runs on <em>Dotfluence</em></h2>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FLOW.map(({ Icon, who, title, body }, index) => (
              <li key={title} className="creator-card p-6">
                <div className="flex items-center justify-between">
                  <span className="creator-gradient-text font-display text-4xl font-extrabold">0{index + 1}</span>
                  <Icon className="size-6 text-[#8134af]" aria-hidden="true" />
                </div>
                <p className="mt-3 text-xs font-bold uppercase tracking-[.14em] text-[#6a6175]">{who}</p>
                <h3 className="mt-1 text-xl font-bold">{title}</h3>
                <p className="mt-1.5 leading-relaxed text-[#6a6175]">{body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="apart-title" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
          <div className="rounded-[32px] bg-[#1c1424] p-6 text-white sm:p-10">
            <h2 id="apart-title" className="max-w-2xl text-[clamp(1.9rem,4.5vw,3rem)] font-extrabold leading-tight">Why not just DM creators? <em className="creator-gradient-text">Here’s why.</em></h2>
            <ul className="mt-8 grid gap-4 md:grid-cols-2">
              {APART.map(({ Icon, title, body }) => (
                <li key={title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                  <span className="creator-fill grid size-11 place-items-center rounded-2xl"><Icon className="size-5" aria-hidden="true" /></span>
                  <h3 className="mt-4 text-xl font-bold">{title}</h3>
                  <p className="mt-1.5 leading-relaxed text-white/70">{body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="choose-title" className="mx-auto max-w-6xl px-4 pb-6 text-center sm:px-6">
          <h2 id="choose-title" className="text-[clamp(1.7rem,4vw,2.6rem)] font-extrabold leading-tight">Pick your side to <em>get started</em></h2>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/influencer" className="creator-button">I’m a creator <ArrowRight className="size-4" aria-hidden="true" /></Link>
            <Link to="/agency" className="inline-flex min-h-12 items-center gap-2 rounded-2xl bg-[#050505] px-6 font-bold text-white">I’m a brand or agency <ArrowRight className="size-4" aria-hidden="true" /></Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
};

export default Welcome;
