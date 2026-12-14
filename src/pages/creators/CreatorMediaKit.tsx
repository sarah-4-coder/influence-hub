import { ArrowRight, BadgeCheck, MousePointerClick, RefreshCw, Sparkles } from "lucide-react";
import { CtaBand, FeatureGrid, Hero, PageShell, SectionTitle, Split, usePageMeta } from "@/components/site/Layout";
import { Sticker } from "@/components/site/Motion";
import { LeadCard, MediaKitPhone } from "@/components/site/CreatorMockups";
import { platformLinks } from "@/lib/platformLinks";

const FEATURES = [
  { Icon: Sparkles, title: "Built in one tap", body: "Straight from Instagram. Nothing to design." },
  { Icon: RefreshCw, title: "Updates itself", body: "Never shows last year’s numbers." },
  { Icon: BadgeCheck, title: "Numbers brands believe", body: "From Instagram’s official API." },
  { Icon: MousePointerClick, title: "A ‘Hire me’ button", body: "Brands send their brief and budget." },
];

/** Creator media kit. */
const CreatorMediaKit = () => {
  usePageMeta("Media kit | Dotfluence for creators", "A free media kit built from your Instagram in one tap: live numbers, your growth score, best posts and a Hire me button for brands.");
  return (
    <PageShell audience="creator">
      <Hero
        eyebrow="Your media kit"
        title={<>One link to show brands <em className="creator-gradient-text">your best work.</em></>}
        body="Your numbers, score and best posts, filled in from Instagram. Brands can hire you from it."
        actions={<a href={platformLinks.creator.signup} className="creator-button">Make my media kit <ArrowRight className="size-4" aria-hidden="true" /></a>}
        stickers={<><Sticker className="left-0 top-20" rotate={-8} delay={0}>🔗 One link</Sticker><Sticker className="right-0 top-1/2" rotate={7} delay={1.3}>👋 Hire me</Sticker></>}
        visual={<MediaKitPhone />}
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <SectionTitle eyebrow="What’s inside" title={<>A rate card that <em className="creator-gradient-text">sells you.</em></>} />
        <div className="mt-10"><FeatureGrid audience="creator" items={FEATURES} /></div>
      </section>

      <Split
        eyebrow="Leads inbox"
        title={<>Brands come <em className="creator-gradient-text">to you.</em></>}
        body="Every ‘Hire me’ lands in one inbox, with the brief and budget."
        points={["Brief and budget before you reply", "Nothing slips through", "Your number stays private"]}
        visual={<div className="flex flex-col items-center gap-3"><LeadCard /><LeadCard className="opacity-70" /></div>}
      />

      <CtaBand audience="creator" title={<>Your media kit is <em className="creator-gradient-text">one tap away.</em></>} body="Join free and your kit is ready to share." />
      <div className="h-10" />
    </PageShell>
  );
};

export default CreatorMediaKit;
