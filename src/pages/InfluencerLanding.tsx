import { ArrowRight, BadgeCheck, BarChart3, BriefcaseBusiness, CalendarCheck, ChevronDown, IndianRupee, LayoutTemplate, ShieldCheck, Sparkles, Users, Wallet } from "lucide-react";
import { ScoreForm } from "@/components/site/ScoreForm";
import { SiteFooter, SiteHeader, usePageMeta } from "@/components/site/SiteChrome";
import { platformLinks } from "@/lib/platformLinks";

/** What makes working through Dotfluence different from a DM deal. */
const BENEFITS = [
  { Icon: BriefcaseBusiness, title: "Paid campaigns that fit you", body: "Brands post Instagram campaigns with the brief, deliverables and budget up front. Apply to the ones that match your niche." },
  { Icon: CalendarCheck, title: "Know when you’ll be paid", body: "Every campaign shows its payment date before you apply. No chasing brands on WhatsApp for months." },
  { Icon: ShieldCheck, title: "Payments that are protected", body: "Brands pay through Dotfluence, and we pay you. A brand that misses the date can’t post new campaigns until you’re paid." },
  { Icon: IndianRupee, title: "Keep 100% of your fee", body: "Joining is free and we never take a cut of what you agreed. Dotfluence charges the brand, not you." },
  { Icon: BadgeCheck, title: "Fair, written agreements", body: "The fee, deliverables and caption rules are agreed in one thread, so there are no surprises after you post." },
  { Icon: Wallet, title: "Straight to UPI or bank", body: "Add your UPI ID or bank account once. Every payout is recorded with a reference you can check." },
];

const GROWTH = [
  { Icon: BarChart3, title: "Instagram score", body: "Out of 100, and where the points are hiding." },
  { Icon: Sparkles, title: "Weekly AI coach", body: "Tips, Reel hooks, captions and hashtags from your own posts." },
  { Icon: Users, title: "Compare", body: "See how you stack up against creators your size." },
  { Icon: LayoutTemplate, title: "Media kit", body: "One link with your photo, numbers and best posts." },
];

const STEPS = [
  { title: "Create your free account", body: "Add your Instagram username. We fill in your photo, bio and numbers for you." },
  { title: "Apply to campaigns", body: "Pick campaigns that fit, agree the fee, and post the approved content." },
  { title: "Get paid on the date", body: "Dotfluence checks the post is live and pays you to UPI or bank." },
];

const FAQ = [
  { q: "Is it really free?", a: "Yes. Joining, campaigns, your score, AI tips and media kit are free for creators, and you keep your full agreed fee. Brands pay Dotfluence when they run campaigns." },
  { q: "What if a brand doesn’t pay?", a: "Brands pay through Dotfluence by the payment date shown on the campaign. If they miss it, they get reminders, our team steps in, and they can’t publish new campaigns until they’ve paid." },
  { q: "Do you need my Instagram password?", a: "Never. We read public numbers (followers, likes, comments and recent posts) through Instagram’s official API, the same data anyone can see on your profile." },
  { q: "My account is personal. Will it work?", a: "Instagram only shares numbers for Creator or Business accounts. Switching is free, takes a minute in the Instagram app, and you can switch back any time." },
  { q: "How do I get paid for campaigns?", a: "You agree the fee before you start. After the campaign, the brand pays through Dotfluence and we pay you to the UPI or bank account in your settings." },
  { q: "Can I delete my data?", a: "Yes. You can ask us to remove your profile and data at any time from the data deletion page." },
];

/** An example campaign payment, showing how protected payments look to a creator. */
function PaymentCard() {
  return (
    <div className="creator-card mx-auto w-full max-w-sm p-5" aria-label="Example campaign payment">
      <span className="creator-chip mb-4 !text-[11px]">Example campaign</span>
      <p className="font-display text-xl font-extrabold">Summer skincare launch</p>
      <p className="text-sm text-[#6a6175]">1 Reel + 2 Stories · Beauty</p>
      <div className="mt-4 flex items-end justify-between rounded-2xl bg-[#faf6f2] p-4">
        <div><p className="text-xs font-bold uppercase tracking-wider text-[#6a6175]">Your agreed fee</p><p className="font-display text-3xl font-extrabold">₹12,000</p></div>
        <p className="text-right text-xs font-bold text-[#6a6175]">Paid by<br /><span className="text-sm text-[#1c1424]">30 Jan</span></p>
      </div>
      <ol className="mt-4 space-y-2.5">
        {[["Fee agreed in writing", true], ["Draft approved by the brand", true], ["Post checked live on Instagram", true], ["₹12,000 paid to your UPI", false]].map(([label, done]) => (
          <li key={label as string} className="flex items-center gap-2.5 text-sm font-semibold">
            <span className={`grid size-6 shrink-0 place-items-center rounded-full text-xs ${done ? "creator-fill" : "border-2 border-dashed border-[#8134af66] text-[#8134af]"}`}>{done ? "✓" : "₹"}</span>{label as string}
          </li>
        ))}
      </ol>
      <p className="mt-4 flex items-center gap-1.5 text-xs text-[#6a6175]"><ShieldCheck className="size-3.5 shrink-0" aria-hidden="true" /> Payment handled by Dotfluence</p>
    </div>
  );
}

function ExampleScore() {
  return (
    <div className="creator-card relative mx-auto w-full max-w-sm overflow-hidden p-5" aria-label="Example score card">
      <span className="creator-chip mb-4 !text-[11px]">Example score</span>
      <div className="flex items-center gap-4">
        <div className="grid size-24 shrink-0 place-items-center rounded-full p-[7px]" style={{ background: "conic-gradient(#f9a03f, #ee2a7b 40%, #8134af 62%, #515bd4 74%, #2a1a3a17 0)" }}>
          <span className="grid size-full place-items-center rounded-full bg-white text-center font-display text-3xl font-extrabold leading-none">74<small className="block text-[10px] font-bold uppercase tracking-wider text-[#6a6175]">/100</small></span>
        </div>
        <div className="min-w-0">
          <p className="font-display text-xl font-extrabold">Strong</p>
          <p className="text-sm text-[#6a6175]">@yourname · 18.4K followers</p>
          <p className="mt-1 text-sm font-semibold">Better than 68% of creators your size</p>
        </div>
      </div>
      <ul className="mt-5 space-y-3">
        {[["Engagement for your size", 31, 40], ["Posting consistency", 17, 25], ["Using Reels", 10, 10]].map(([label, value, max]) => (
          <li key={label as string}>
            <div className="flex justify-between text-sm"><span className="font-bold">{label}</span><span className="text-[#6a6175]">{value}/{max}</span></div>
            <div className="mt-1 h-2 overflow-hidden rounded-full bg-[#2a1a3a12]"><div className="creator-fill h-full rounded-full" style={{ width: `${((value as number) / (max as number)) * 100}%` }} /></div>
          </li>
        ))}
      </ul>
      <div className="mt-5 rounded-2xl bg-[#faf6f2] p-4">
        <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6a6175]"><Sparkles className="size-3.5" aria-hidden="true" /> AI tip of the week</p>
        <p className="mt-1 font-bold">Your Reels get 2.1× more likes</p>
        <p className="text-sm text-[#6a6175]">Turn your next two photo ideas into short Reels.</p>
      </div>
    </div>
  );
}

const InfluencerLanding = () => {
  usePageMeta("Paid Instagram brand campaigns for creators | Dotfluence",
    "Apply to paid Instagram campaigns, agree your fee in writing and get paid through Dotfluence on a fixed date. Free to join, plus a free Instagram score and media kit.");
  return (
    <div className="site-creator">
      <SiteHeader>
        <a className="creator-ghost hidden sm:inline-flex" href="/agency">For brands</a>
        <a className="creator-ghost" href={platformLinks.creator.login}>Log in</a>
      </SiteHeader>

      <main>
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-6 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:pt-12">
          <div>
            <span className="creator-chip"><Sparkles className="size-4" aria-hidden="true" /> Free for Instagram creators</span>
            <h1 className="mt-5 text-[clamp(2.4rem,7vw,4.6rem)] font-extrabold leading-[1.02]">
              Brand deals that <em className="creator-gradient-text">actually pay.</em> On time.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#6a6175]">
              Apply to paid Instagram campaigns, agree your fee in writing, and get paid through Dotfluence on a date fixed before you start. Free to join.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={platformLinks.creator.signup} className="creator-button">Join free as a creator <ArrowRight className="size-4" aria-hidden="true" /></a>
              <a href="#grow" className="creator-ghost !min-h-12">Check my Instagram score</a>
            </div>
          </div>
          <PaymentCard />
        </section>

        <section aria-labelledby="benefits-title" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 id="benefits-title" className="max-w-2xl text-[clamp(1.9rem,4.5vw,3rem)] font-extrabold leading-tight">Better than a <em>DM deal</em>, every time</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map(({ Icon, title, body }) => (
              <li key={title} className="creator-card p-6">
                <span className="creator-fill grid size-11 place-items-center rounded-2xl"><Icon className="size-5" aria-hidden="true" /></span>
                <h3 className="mt-4 text-xl font-bold">{title}</h3>
                <p className="mt-1.5 leading-relaxed text-[#6a6175]">{body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="grow" aria-labelledby="grow-title" className="mx-auto max-w-6xl scroll-mt-6 px-4 py-14 sm:px-6">
          <div className="creator-card grid gap-10 p-6 sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div>
              <span className="creator-chip"><BarChart3 className="size-4" aria-hidden="true" /> Free growth tools</span>
              <h2 id="grow-title" className="mt-4 text-[clamp(1.9rem,4.5vw,3rem)] font-extrabold leading-tight">Grow your Instagram <em>while you earn</em></h2>
              <p className="mt-3 max-w-lg leading-relaxed text-[#6a6175]">
                Your score compares your engagement with a fair rate for your follower count, so a 5K creator isn’t judged like a 500K one. Check yours now, no password needed.
              </p>
              <ScoreForm className="mt-6 max-w-xl" />
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {GROWTH.map(({ Icon, title, body }) => (
                  <li key={title} className="flex gap-3">
                    <Icon className="mt-0.5 size-5 shrink-0 text-[#8134af]" aria-hidden="true" />
                    <span><b className="block">{title}</b><span className="text-sm text-[#6a6175]">{body}</span></span>
                  </li>
                ))}
              </ul>
            </div>
            <ExampleScore />
          </div>
        </section>

        <section aria-labelledby="steps-title" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 id="steps-title" className="text-[clamp(1.9rem,4.5vw,3rem)] font-extrabold leading-tight">From signup to <em>paid</em></h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {STEPS.map((step, index) => (
              <li key={step.title} className="creator-card p-6">
                <span className="creator-gradient-text font-display text-4xl font-extrabold">0{index + 1}</span>
                <h3 className="mt-2 text-xl font-bold">{step.title}</h3>
                <p className="mt-1 text-[#6a6175]">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="faq-title" className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
          <h2 id="faq-title" className="text-center text-[clamp(1.9rem,4.5vw,3rem)] font-extrabold leading-tight">Questions creators ask</h2>
          <div className="mt-8 space-y-3">
            {FAQ.map(item => (
              <details key={item.q} className="creator-card group p-5 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold">
                  {item.q}<ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="mt-3 leading-relaxed text-[#6a6175]">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section aria-labelledby="cta-title" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="creator-fill relative overflow-hidden rounded-[32px] px-6 py-12 text-center sm:px-12">
            <h2 id="cta-title" className="mx-auto max-w-2xl text-[clamp(1.9rem,5vw,3.2rem)] font-extrabold leading-tight">Your next brand deal, <em>paid on time.</em></h2>
            <p className="mx-auto mt-3 max-w-lg text-white/90">Free to join. You keep 100% of every fee you agree.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a href={platformLinks.creator.signup} className="inline-flex min-h-12 items-center gap-2 rounded-2xl bg-white px-6 font-extrabold text-[#8134af]">Join free as a creator <ArrowRight className="size-5" aria-hidden="true" /></a>
              <a href={platformLinks.creator.freeScore()} className="inline-flex min-h-12 items-center rounded-2xl border border-white/50 px-6 font-bold text-white">Get my free score</a>
            </div>
            <p className="mt-6 inline-flex items-center gap-1.5 text-sm text-white/85"><ShieldCheck className="size-4" aria-hidden="true" /> Built on Instagram’s official API</p>
          </div>
        </section>
      </main>

      <SiteFooter className="text-[#1c1424]">
        <p className="text-[#6a6175]">Are you a brand or agency? <a href="/agency" className="font-bold text-[#8134af] underline underline-offset-4">Run campaigns with Dotfluence</a></p>
      </SiteFooter>
    </div>
  );
};

export default InfluencerLanding;
