import { ArrowRight, CalendarClock, Heart, ImageIcon, MessageCircle, TrendingUp, Users } from "lucide-react";
import { CtaBand, FeatureGrid, Hero, PageShell, SectionTitle, Split, usePageMeta } from "@/components/site/Layout";
import { Sticker } from "@/components/site/Motion";
import { LookupShot } from "@/components/site/BrandMockups";
import { platformLinks } from "@/lib/platformLinks";

const STATS = [
  { Icon: Users, title: "Followers", body: "Today’s real count." },
  { Icon: TrendingUp, title: "Engagement rate", body: "Judged at a glance." },
  { Icon: Heart, title: "Average likes", body: "What a typical post gets." },
  { Icon: MessageCircle, title: "Average comments", body: "A sign of a real audience." },
  { Icon: CalendarClock, title: "How often they post", body: "Active or gone quiet?" },
  { Icon: ImageIcon, title: "Recent posts", body: "Does the style fit?" },
];

/** Creator lookup in detail. */
const BrandLookup = () => {
  usePageMeta("Creator lookup | Dotfluence for brands", "Check any Instagram creator before you hire them: real followers, engagement, average likes and comments, posting rhythm and a fake-follower warning.");
  return (
    <PageShell audience="brand">
      <Hero
        eyebrow="Creator lookup"
        title={<>Check any creator <em className="brand-gradient-text">before you pay them.</em></>}
        body="Type a handle. Get real followers, engagement and posts in seconds. Works even if they’re not on Dotfluence."
        actions={<a href={platformLinks.brand.signup} className="brand-button">Try creator lookup <ArrowRight className="size-4" aria-hidden="true" /></a>}
        stickers={<><Sticker dark className="-top-4 right-4" rotate={5} delay={0}>⚠ Red flag spotted</Sticker><Sticker dark className="-bottom-4 left-4" rotate={-4} delay={1.4}>Official Instagram data</Sticker></>}
        visual={<LookupShot />}
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <SectionTitle eyebrow="What you see" title={<>Six numbers that tell you <em className="brand-gradient-text">if they’re worth it.</em></>} />
        <div className="mt-10"><FeatureGrid audience="brand" items={STATS} /></div>
      </section>

      <Split
        eyebrow="Spot the fakes"
        title={<>212K followers. <em className="brand-gradient-text">640 likes.</em> We’ll point that out.</>}
        body="Bought followers don’t like or comment. We warn you before you spend."
        points={["Engagement compared with the follower count", "Activity check: posts per week and last post", "Recent posts so you can see the real content"]}
        visual={<LookupShot warning />}
      />

      <CtaBand audience="brand" title={<>Hire on <em className="brand-gradient-text">facts, not follower counts.</em></>} body="Included in every workspace." />
      <div className="h-10" />
    </PageShell>
  );
};

export default BrandLookup;
