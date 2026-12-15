import { ArrowRight, BadgeCheck, Eye, Inbox, Lock, MousePointerClick, QrCode, RefreshCw, Share2, Sparkles, Star, Tags } from "lucide-react";
import { CtaBand, FeatureGrid, FeatureList, Hero, NextPage, PageShell, SectionTitle, Split, usePageMeta } from "@/components/site/Layout";
import { Sticker } from "@/components/site/Motion";
import { LeadCard, MediaKitPhone } from "@/components/site/CreatorMockups";
import { platformLinks } from "@/lib/platformLinks";

const EXTRAS = [
  { Icon: Tags, title: "Your services and prices", body: "List up to 6 services, like a Reel, a Story set, a carousel or UGC, each with your price or ‘Contact for pricing’." },
  { Icon: QrCode, title: "A card with a QR code", body: "Download a ‘Work with me’ card with a QR code that opens your media kit. Great for events and DMs." },
  { Icon: Eye, title: "Try it before you join", body: "Type your username on the free portfolio page to see your score and portfolio before you sign up." },
];

const FEATURES = [
  { Icon: Sparkles, title: "Built for you in one tap", body: "Your photo, bio, followers, engagement and best posts come straight from Instagram. Nothing to design." },
  { Icon: RefreshCw, title: "Updates itself", body: "Numbers refresh from Instagram, so your kit never shows last year’s follower count." },
  { Icon: BadgeCheck, title: "Numbers brands believe", body: "Everything comes from Instagram’s official API. No screenshots a brand has to second-guess." },
  { Icon: Star, title: "Your growth score on show", body: "Brands see your score, how you compare with creators your size and which format works best for you." },
  { Icon: MousePointerClick, title: "A ‘Hire me’ button", body: "Brands send an enquiry with their brief and budget straight from your kit." },
  { Icon: Share2, title: "One link everywhere", body: "Put it in your bio, send it in DMs, add it to emails. It looks great on any phone." },
];

/** Creator media kit. */
const CreatorMediaKit = () => {
  usePageMeta("Media kit | Dotfluence for creators", "A free media kit built from your Instagram in one tap: live numbers, your growth score, best posts and a Hire me button for brands.");
  return (
    <PageShell audience="creator">
      <Hero
        eyebrow="Your media kit"
        title={<>One link to show brands <em className="creator-gradient-text">your best work.</em></>}
        body="Your media kit fills itself from Instagram: your numbers, your score and your best posts. Share the link, and brands can hire you from it."
        actions={<a href={platformLinks.creator.signup} className="creator-button">Make my media kit <ArrowRight className="size-4" aria-hidden="true" /></a>}
        stickers={<><Sticker className="left-0 top-20" rotate={-8} delay={0}>🔗 One link</Sticker><Sticker className="right-0 top-1/2" rotate={7} delay={1.3}>👋 Hire me</Sticker></>}
        visual={<MediaKitPhone />}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <SectionTitle eyebrow="What’s inside" title={<>A rate card that <em className="creator-gradient-text">sells you.</em></>} />
        <div className="mt-10 lg:mt-14"><FeatureGrid audience="creator" items={FEATURES} /></div>
        <div className="mt-10 lg:mt-14"><FeatureList audience="creator" items={EXTRAS} /></div>
      </section>

      <Split
        eyebrow="Leads inbox"
        title={<>Brands come <em className="creator-gradient-text">to you.</em></>}
        body="When a brand taps ‘Hire me’, the enquiry lands in your Leads inbox with the campaign type, brief, budget range and their email. Respond, mark it closed or say no, all in one place."
        points={["Pending, Responded, Closed and Rejected, so nothing slips", "Their brief and budget before you reply", "Your phone number is never on your public kit"]}
        visual={<div className="flex flex-col items-center gap-3"><LeadCard /><LeadCard className="opacity-70" /></div>}
      />

      <Split flip
        eyebrow="Private by default"
        title={<>Your contact details stay <em className="creator-gradient-text">off your public kit.</em></>}
        body="Add a business email and phone for brand work if you want to. Verified brands and agencies with Discovery access can see them, and you can clear both fields any time. When you apply to a campaign, that campaign’s brand also gets a contact for you so they can reach you."
        visual={
          <div className="creator-card mx-auto max-w-sm p-6">
            <Lock className="size-6 text-[#8134af]" aria-hidden="true" />
            <p className="mt-3 font-display text-xl font-extrabold">Business contact</p>
            <p className="mt-1 text-sm text-[var(--muted)]">Never shown on your public media kit</p>
            <div className="mt-4 space-y-2">
              <p className="rounded-2xl bg-[#faf6f2] px-4 py-3 text-sm font-semibold">collabs@aanyacreates.in</p>
              <p className="rounded-2xl bg-[#faf6f2] px-4 py-3 text-sm font-semibold">+91 ••••• ••210</p>
            </div>
            <p className="mt-4 flex items-center gap-2 text-xs text-[var(--muted)]"><Inbox className="size-4" aria-hidden="true" /> Enquiries still come to your Leads inbox</p>
          </div>
        }
      />

      <CtaBand audience="creator" title={<>Your media kit is <em className="creator-gradient-text">one tap away.</em></>} body="Join free, connect your Instagram username, and your kit is ready to share." />
      <NextPage audience="creator" to="/creators/faq" label="Questions creators ask" body="Fees, payments, Instagram access and your data." />
      <div className="h-10" />
    </PageShell>
  );
};

export default CreatorMediaKit;
