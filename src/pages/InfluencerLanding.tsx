import { ArrowRight, BarChart3, BriefcaseBusiness, ChevronDown, LayoutTemplate, ShieldCheck, Sparkles, Users } from "lucide-react";
import { ScoreForm } from "@/components/site/ScoreForm";
import { SiteFooter, SiteHeader, usePageMeta } from "@/components/site/SiteChrome";
import { platformLinks } from "@/lib/platformLinks";

const FEATURES = [
  { Icon: BarChart3, title: "Your Instagram score", body: "A score out of 100 from your engagement, posting rhythm, Reels and profile, and exactly where the points are hiding." },
  { Icon: Sparkles, title: "An AI coach every week", body: "Personal tips from your own numbers, plus Reel hooks, captions, hashtags and a sharper bio you can copy." },
  { Icon: Users, title: "See where you stand", body: "Compare yourself with creators your size, or with any creator you admire. Public numbers only." },
  { Icon: LayoutTemplate, title: "A media kit in one tap", body: "Your photo, bio and best posts on one link brands can open. Built from Instagram, ready to share." },
  { Icon: BriefcaseBusiness, title: "Paid brand campaigns", body: "Brands post Instagram campaigns on Dotfluence. Apply to the ones that fit, agree the fee and get paid to your UPI or bank." },
];

const STEPS = [
  { title: "Check your score", body: "Type your Instagram username. No password, nothing to install." },
  { title: "Create your free account", body: "Get your full report, weekly AI tips and your media kit." },
  { title: "Grow and get booked", body: "Share your kit, apply to campaigns and watch your score climb." },
];

const PARTS = [
  { label: "Engagement for your size", points: 40 },
  { label: "Posting consistency", points: 25 },
  { label: "Posting recently", points: 15 },
  { label: "Using Reels", points: 10 },
  { label: "Complete profile", points: 10 },
];

const FAQ = [
  { q: "Is it really free?", a: "Yes. Your score, growth report, AI tips and media kit are free for creators. Brands pay Dotfluence when they run campaigns." },
  { q: "Do you need my Instagram password?", a: "Never. We read public numbers (followers, likes, comments and recent posts) through Instagram’s official API, the same data anyone can see on your profile." },
  { q: "My account is personal. Will it work?", a: "Instagram only shares numbers for Creator or Business accounts. Switching is free, takes a minute in the Instagram app, and you can switch back any time." },
  { q: "How do I get paid for campaigns?", a: "You agree the fee before you start. After the campaign, the brand pays through Dotfluence and we pay you to the UPI or bank account in your settings." },
  { q: "Can I delete my data?", a: "Yes. You can ask us to remove your profile and data at any time from the data deletion page." },
];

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
  usePageMeta("Free Instagram score and media kit for creators | Dotfluence",
    "Get your free Instagram score, weekly AI growth tips and a media kit brands can book you from. No password needed.");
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
              Know your Instagram <em className="creator-gradient-text">score.</em> Grow it every week.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#6a6175]">
              See how your account really performs, get AI tips made from your own posts, and turn it into a media kit brands can book you from.
            </p>
            <ScoreForm className="mt-8 max-w-xl" />
          </div>
          <ExampleScore />
        </section>

        <section aria-labelledby="features-title" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 id="features-title" className="max-w-2xl text-[clamp(1.9rem,4.5vw,3rem)] font-extrabold leading-tight">Everything you need to <em>grow</em>, in one free place</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ Icon, title, body }) => (
              <li key={title} className="creator-card p-6">
                <span className="creator-fill grid size-11 place-items-center rounded-2xl"><Icon className="size-5" aria-hidden="true" /></span>
                <h3 className="mt-4 text-xl font-bold">{title}</h3>
                <p className="mt-1.5 leading-relaxed text-[#6a6175]">{body}</p>
              </li>
            ))}
            <li className="creator-card creator-fill flex flex-col justify-between gap-4 p-6 !border-0">
              <p className="font-display text-2xl font-extrabold leading-tight">Ready to see your number?</p>
              <a href={platformLinks.creator.freeScore()} className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 font-bold text-[#8134af]">Get my free score <ArrowRight className="size-4" aria-hidden="true" /></a>
            </li>
          </ul>
        </section>

        <section aria-labelledby="score-title" className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 id="score-title" className="text-[clamp(1.9rem,4.5vw,3rem)] font-extrabold leading-tight">What goes into your <em>score</em></h2>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-[#6a6175]">
              No vanity maths. Your engagement is compared with a fair rate for your follower count, so a 5K creator isn’t judged like a 500K one.
              If you hide likes, we leave engagement out instead of guessing.
            </p>
          </div>
          <ul className="creator-card space-y-4 p-6">
            {PARTS.map(part => (
              <li key={part.label}>
                <div className="flex justify-between gap-3 font-bold"><span>{part.label}</span><span className="text-[#6a6175]">{part.points} pts</span></div>
                <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-[#2a1a3a12]"><div className="creator-fill h-full rounded-full" style={{ width: `${part.points * 2.5}%` }} /></div>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="steps-title" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 id="steps-title" className="text-[clamp(1.9rem,4.5vw,3rem)] font-extrabold leading-tight">Live in <em>three minutes</em></h2>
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
            <h2 id="cta-title" className="mx-auto max-w-2xl text-[clamp(1.9rem,5vw,3.2rem)] font-extrabold leading-tight">Your next brand deal starts with a <em>number.</em></h2>
            <p className="mx-auto mt-3 max-w-lg text-white/90">Check your score in seconds. Free, no password.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a href={platformLinks.creator.freeScore()} className="inline-flex min-h-12 items-center gap-2 rounded-2xl bg-white px-6 font-extrabold text-[#8134af]">Get my free score <ArrowRight className="size-5" aria-hidden="true" /></a>
              <a href={platformLinks.creator.signup} className="inline-flex min-h-12 items-center rounded-2xl border border-white/50 px-6 font-bold text-white">Create my account</a>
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
