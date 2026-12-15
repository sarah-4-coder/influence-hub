import { ArrowRight, AtSign, BadgeCheck, CalendarClock, Copy, Heart, History, ImageIcon, MessageCircle, ShieldAlert, TrendingUp, Users } from "lucide-react";
import { CtaBand, FeatureGrid, Hero, NextPage, PageShell, Reveal, SectionTitle, Split, usePageMeta } from "@/components/site/Layout";
import { Sticker } from "@/components/site/Motion";
import { LookupShot } from "@/components/site/BrandMockups";
import { platformLinks } from "@/lib/platformLinks";

const STATS = [
  { Icon: Users, title: "Followers and following", body: "The real count from Instagram today, not the number in last month’s media kit." },
  { Icon: TrendingUp, title: "Engagement rate", body: "Worked out from their recent posts, with a badge so you can judge it at a glance." },
  { Icon: Heart, title: "Average likes", body: "What a typical post really gets. If likes are hidden, we say so." },
  { Icon: MessageCircle, title: "Average comments", body: "The best sign of a real, talking audience." },
  { Icon: CalendarClock, title: "Posts per week and last post", body: "Is this creator active? See their rhythm and when they last posted." },
  { Icon: ImageIcon, title: "Recent posts", body: "A grid of their latest content so you can check the style fits your brand." },
];

const EXTRAS = [
  { Icon: ShieldAlert, title: "Fake follower warning", body: "A red flag when engagement is too low for the follower count, which can mean inactive or bought followers." },
  { Icon: BadgeCheck, title: "‘On Dotfluence’ badge", body: "If the creator has joined, open their media kit or add them to a campaign straight away." },
  { Icon: Copy, title: "Invite anyone", body: "Not on Dotfluence yet? Copy a ready-made DM inviting them to a free portfolio." },
  { Icon: History, title: "Your recent lookups", body: "Saved profiles reopen without using a lookup. Profiles checked in the last 3 days open free." },
];

/** Creator lookup in detail. */
const BrandLookup = () => {
  usePageMeta("Creator lookup | Dotfluence for brands", "Check any Instagram creator before you hire them: real followers, engagement, average likes and comments, posting rhythm and a fake-follower warning.");
  return (
    <PageShell audience="brand">
      <Hero
        eyebrow="Creator lookup"
        title={<>Check any creator <em className="brand-gradient-text">before you pay them.</em></>}
        body="Type an Instagram handle and get the truth in seconds: real followers, engagement, average likes and comments, how often they post and what they posted. Works for any Creator or Business account, even if they’re not on Dotfluence yet."
        actions={<a href={platformLinks.brand.signup} className="brand-button">Try creator lookup <ArrowRight className="size-4" aria-hidden="true" /></a>}
        stickers={<><Sticker dark className="-top-4 right-4" rotate={5} delay={0}>⚠ Red flag spotted</Sticker><Sticker dark className="-bottom-4 left-4" rotate={-4} delay={1.4}>Official Instagram data</Sticker></>}
        visual={<LookupShot />}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <Reveal className="brand-card flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:p-8">
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#3b82f6]/15"><AtSign className="size-6 text-[var(--accent-ink)]" aria-hidden="true" /></span>
          <div className="min-w-0">
            <h2 className="text-xl font-semibold sm:text-2xl">Paste “@username” or an instagram.com link. Tap Analyze.</h2>
            <p className="mt-1 text-[var(--muted)]">Numbers come from Instagram’s official API: public data only, no passwords, no scraping, no screenshots.</p>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <SectionTitle eyebrow="What you see" title={<>Six numbers that tell you <em className="brand-gradient-text">if they’re worth it.</em></>} />
        <div className="mt-10 lg:mt-14"><FeatureGrid audience="brand" items={STATS} /></div>
      </section>

      <Split
        eyebrow="Spot the fakes"
        title={<>212K followers. <em className="brand-gradient-text">640 likes.</em> We’ll point that out.</>}
        body="Bought followers don’t like or comment. When a creator’s engagement is far below what accounts their size usually get, Creator lookup shows a clear warning before you commit budget."
        points={["Engagement compared with the follower count", "Activity check: posts per week and last post", "Recent posts so you can see the real content"]}
        visual={<LookupShot warning />}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <SectionTitle eyebrow="Built in" title="And a few things that save you hours" />
        <div className="mt-10 lg:mt-14"><FeatureGrid audience="brand" columns={4} items={EXTRAS} /></div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
        <Reveal className="brand-card grid gap-6 p-6 sm:p-8 md:grid-cols-3">
          {[["30", "new lookups every 24 hours on each account"], ["3 days", "a profile you checked stays free to reopen"], ["₹0", "lookups are included with your workspace"]].map(([value, label]) => (
            <div key={label}><p className="font-outfit text-4xl font-semibold text-[var(--accent-ink)]">{value}</p><p className="mt-1 text-sm text-[var(--muted)]">{label}</p></div>
          ))}
        </Reveal>
      </section>

      <CtaBand audience="brand" title={<>Hire on <em className="brand-gradient-text">facts, not follower counts.</em></>} body="Creator lookup is included in every Dotfluence workspace." />
      <NextPage audience="brand" to="/brands/sourcing" label="Managed sourcing" body="No time to search? Our team builds the shortlist for you." />
      <div className="h-10" />
    </PageShell>
  );
};

export default BrandLookup;
