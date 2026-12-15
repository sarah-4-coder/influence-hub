import { BarChart3, Clapperboard, Hash, ImagePlus, LineChart, Share2, Sparkles, Type, Users } from "lucide-react";
import { ScoreForm } from "@/components/site/ScoreForm";
import { CtaBand, FeatureGrid, Hero, NextPage, PageShell, Reveal, SectionTitle, Split, usePageMeta } from "@/components/site/Layout";
import { Sticker } from "@/components/site/Motion";
import { GrowthPhone, PostStat } from "@/components/site/CreatorMockups";

const PARTS = [
  ["Engagement for your size", 40, "Likes and comments compared with creators who have a similar following."],
  ["Posting consistency", 25, "How steadily you post week to week."],
  ["Posting recently", 15, "Whether your audience has seen something new lately."],
  ["Using Reels", 10, "Reels reach new people, so the score rewards using them."],
  ["Complete profile", 10, "Bio, photo and link: what a brand sees first."],
] as const;

const LABELS = [["80+", "Excellent"], ["65+", "Strong"], ["50+", "Growing"], ["35+", "Needs work"], ["0+", "Getting started"]];
const TIERS = ["Under 1K", "1K–10K", "10K–50K", "50K–500K", "500K–1M", "1M+"];

const COACH = [
  { Icon: Clapperboard, title: "Reel hooks", body: "Opening lines written for your niche, so people stop scrolling in the first second." },
  { Icon: Type, title: "Captions", body: "Captions in your voice that ask for the comment, the save or the share." },
  { Icon: Hash, title: "Hashtags", body: "A focused set for your niche, not 30 random tags." },
  { Icon: Sparkles, title: "Suggested bio", body: "A sharper bio that tells brands and followers what you do." },
];

const TOOLS = [
  { Icon: Users, title: "Compare with any creator", body: "Put your numbers next to another public creator’s. Up to 10 comparisons a day." },
  { Icon: BarChart3, title: "What content works", body: "Reels, carousels or photos: see which format gets you the most likes and comments." },
  { Icon: LineChart, title: "Followers over time", body: "Your follower count is checked twice a day, so you see the real trend." },
  { Icon: Share2, title: "Share your score", body: "A ready-made 1080×1920 story image of your score, to post in one tap." },
  { Icon: ImagePlus, title: "Score to media kit", body: "Turn your score and best posts into a media kit with one tap." },
];

/** Creator growth tools: score, AI coach, compare. */
const CreatorGrowth = () => {
  usePageMeta("Grow your Instagram | Dotfluence for creators", "A free Instagram score out of 100, a daily AI coach with Reel hooks and captions, and comparisons with creators your size.");
  return (
    <PageShell audience="creator">
      <Hero
        eyebrow="Grow your Instagram"
        title={<>Know your Instagram score. <em className="creator-gradient-text">Grow faster.</em></>}
        body="Get a free score out of 100 and simple tips on what to post next. No password needed."
        actions={<ScoreForm className="max-w-xl" id="growth-handle" />}
        stickers={<><Sticker className="left-0 top-24" rotate={-8} delay={0}>🚀 +6 this week</Sticker><Sticker className="right-0 top-8" rotate={8} delay={1}>🏆 Excellent</Sticker><Sticker className="bottom-14 left-4" rotate={-5} delay={2}>🎬 Reels win</Sticker></>}
        visual={<GrowthPhone />}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <SectionTitle eyebrow="How the score works" title={<>Five parts. <em className="creator-gradient-text">No mystery.</em></>}
          body="Your score adds up five things brands and Instagram both care about. Each part shows what you scored and how to improve it." />
        <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:mt-14">
          <Reveal className="creator-card p-6 sm:p-8">
            <ul className="space-y-5">
              {PARTS.map(([label, max, note]) => (
                <li key={label}>
                  <div className="flex items-baseline justify-between gap-3"><span className="font-bold">{label}</span><span className="font-display text-xl font-extrabold">{max}<small className="text-sm text-[var(--muted)]"> pts</small></span></div>
                  <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[#2a1a3a12]"><div className="creator-fill h-full rounded-full" style={{ width: `${(max / 40) * 100}%` }} /></div>
                  <p className="mt-1.5 text-sm text-[var(--muted)]">{note}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <div className="space-y-6">
            <Reveal className="creator-card p-6" delay={80}>
              <p className="eyebrow">Your label</p>
              <ul className="mt-4 space-y-2">
                {LABELS.map(([range, label], index) => (
                  <li key={label} className="flex items-center justify-between rounded-2xl px-4 py-2.5" style={{ background: `rgba(129,52,175,${0.16 - index * 0.03})` }}>
                    <span className="font-bold">{label}</span><span className="text-sm font-bold text-[var(--muted)]">{range}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal className="creator-card p-6" delay={140}>
              <p className="eyebrow">Fair comparison</p>
              <p className="mt-3 text-[15px] leading-relaxed">You’re compared only with creators your size, so a 5K account isn’t judged against a celebrity.</p>
              <div className="mt-4 flex flex-wrap gap-2">{TIERS.map(tier => <span key={tier} className="creator-chip">{tier}</span>)}</div>
            </Reveal>
          </div>
        </div>
      </section>

      <Split flip
        eyebrow="AI coach"
        title={<>Ideas for your next post, <em className="creator-gradient-text">from your own posts.</em></>}
        body="The coach reads what has worked on your account and gives you fresh ideas every day. Not generic tips: hooks, captions and hashtags made for your niche."
        visual={<div className="grid grid-cols-2 gap-3"><PostStat index={0} likes="6.2K" comments="211" label="Best Reel" /><PostStat index={2} likes="4.8K" comments="164" label="2nd best" /><PostStat index={5} likes="1.1K" comments="38" label="Photo" /><PostStat index={7} likes="3.9K" comments="122" label="Carousel" /></div>}
      />

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:pb-24">
        <FeatureGrid audience="creator" columns={4} items={COACH} />
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <SectionTitle eyebrow="More growth tools" title={<>Know your numbers <em className="creator-gradient-text">better than anyone.</em></>} />
        <div className="mt-10 lg:mt-14"><FeatureGrid audience="creator" items={TOOLS} /></div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <Reveal className="creator-card p-6 sm:p-10">
          <h2 className="text-[clamp(1.6rem,4vw,2.4rem)] font-extrabold leading-tight">Using a personal account?</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-[var(--muted)]">Instagram only shares numbers for Creator and Business accounts. Switching is free, takes a minute in the Instagram app, and you can switch back any time. We walk you through it.</p>
        </Reveal>
      </section>

      <CtaBand audience="creator" title={<>See your score <em className="creator-gradient-text">in 10 seconds.</em></>} body="Just your Instagram username. No sign up needed for the score." />
      <NextPage audience="creator" to="/creators/media-kit" label="Your media kit" body="One link brands trust, built from Instagram in a tap." />
      <div className="h-10" />
    </PageShell>
  );
};

export default CreatorGrowth;
