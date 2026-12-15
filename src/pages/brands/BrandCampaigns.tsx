import { ArrowRight, BadgeCheck, Bell, ShieldCheck, SunMoon, Columns3, FileDown, FilePen, FileSignature, Filter, Gift, Handshake, Hash, LayoutList, Link2, MessageSquareReply, Rows3, Send, ShieldAlert, UserRoundCheck } from "lucide-react";
import { CtaBand, FeatureGrid, FeatureList, Hero, NextPage, PageShell, Reveal, SectionTitle, Split, usePageMeta } from "@/components/site/Layout";
import { Sticker } from "@/components/site/Motion";
import { BoardShot, VerifyShot } from "@/components/site/BrandMockups";
import { platformLinks } from "@/lib/platformLinks";

const PAID = ["Applied", "Shortlisted", "Negotiation", "Approved", "Content Submitted", "Completed", "Funded", "Paid"];
const BARTER = ["Applied", "Shortlisted", "Preparing Delivery", "Product Sent", "Product Received", "Content Submitted", "Completed"];

const SETUP = [
  { Icon: LayoutList, title: "A brief creators understand", body: "Name, description, niches, deliverables, timeline and a fixed payout per creator." },
  { Icon: Filter, title: "Only the right applicants", body: "Set minimum and maximum followers and locations, so you don’t wade through mismatches." },
  { Icon: Gift, title: "Paid or barter", body: "Pay a fee, or send product in exchange for content. Barter has its own delivery stages." },
  { Icon: UserRoundCheck, title: "Self-managed or managed", body: "Run it yourself, or let the Dotfluence team handle creators, negotiation and approvals." },
];

const MORE = [
  { Icon: FileSignature, title: "A signed agreement", body: "Every collaboration gets a partnership agreement built from your brief, fee and timeline. The creator signs it digitally, and you can open it from the board any time." },
  { Icon: Hash, title: "Caption rules", body: "List the @mentions and #hashtags each post must have. Creators copy them in one tap, and we flag any that are missing." },
  { Icon: ShieldAlert, title: "Red flags on applicants", body: "Applicants with engagement too low for their follower count are flagged before you shortlist them." },
  { Icon: FileDown, title: "Export to CSV", body: "Download your applicants, and a report of verified posts with likes and comments, for your client or boss." },
  { Icon: Columns3, title: "Your board, your columns", body: "Show or hide stages to focus on what matters, and switch to a list for big campaigns." },
  { Icon: Bell, title: "Notifications", body: "New applications, signed agreements, rate requests and submitted posts appear in your notifications, so nothing waits on you unseen." },
  { Icon: FilePen, title: "Change a live campaign", body: "Need to change the name, deliverables, timeline or caption tags after publishing? Send a request with a reason and our team reviews it." },
  { Icon: ShieldCheck, title: "A verified workspace", body: "We check your company details, usually within 24 hours, so creators know the brand behind the brief is real." },
  { Icon: SunMoon, title: "Light or dark", body: "Work in a light or dark workspace, whichever is easier on your eyes. Your choice is remembered." },
];

const CRM = [
  { Icon: Rows3, title: "Board or list", body: "Drag creators through each stage, or switch to a list. Move many at once with bulk actions." },
  { Icon: Filter, title: "Filter the crowd", body: "Search by name or handle, and filter by follower range, gender, niche, city or state." },
  { Icon: MessageSquareReply, title: "Negotiate in writing", body: "Creators can ask for more. Send a counter-offer from the creator’s panel, on record." },
  { Icon: BadgeCheck, title: "Approve or reject content", body: "Review each post once it’s live. Approve it, or send it back with feedback for the creator to fix." },
  { Icon: Send, title: "Invite your creators", body: "Invite creators from your roster. Those on Dotfluence can accept in the app. For others, you get a ready-written WhatsApp message with a join link to send." },
  { Icon: Link2, title: "A public campaign page", body: "Share a link to your campaign. Creators verify their phone and apply in a minute." },
];

/** Campaigns and the CRM in detail. */
const BrandCampaigns = () => {
  usePageMeta("Campaigns & CRM | Dotfluence for brands", "Post an Instagram campaign, review applicants on a board, negotiate, get posts verified on Instagram and approve them.");
  return (
    <PageShell audience="brand">
      <Hero
        eyebrow="Campaigns & CRM"
        title={<>Every creator, every stage, <em className="brand-gradient-text">one board.</em></>}
        body="Post a campaign and creators apply, with Instagram numbers you can check. Shortlist, negotiate, see posts verified and approve them, without a single spreadsheet or WhatsApp group."
        actions={<a href={platformLinks.brand.signup} className="brand-button">Post your first campaign free <ArrowRight className="size-4" aria-hidden="true" /></a>}
        stickers={<><Sticker dark className="-top-4 right-6" rotate={5} delay={0}>31 to review</Sticker><Sticker dark className="-bottom-4 left-4" rotate={-4} delay={1.3}>✓ Post approved</Sticker></>}
        visual={<BoardShot />}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <SectionTitle eyebrow="Set it up in minutes" title="A campaign brief that does the filtering for you" />
        <div className="mt-10 lg:mt-14"><FeatureGrid audience="brand" columns={4} items={SETUP} /></div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <SectionTitle eyebrow="The pipeline" title={<>See where <em className="brand-gradient-text">every creator</em> stands.</>} body="Paid and barter campaigns each have their own stages, from first application to final payment." />
        {[["Paid campaigns", PAID], ["Barter campaigns", BARTER]].map(([label, stages]) => (
          <Reveal key={label as string} className="mt-10 lg:mt-14">
            <p className="text-sm font-bold text-[var(--muted)]">{label as string}</p>
            <ol className="mt-3 flex flex-wrap gap-2">
              {(stages as string[]).map((stage, index) => (
                <li key={stage} className="flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] py-1.5 pl-1.5 pr-3.5 text-sm font-semibold">
                  <span className="grid size-6 place-items-center rounded-full bg-[#3b82f6]/20 text-[11px] font-bold text-[var(--accent-ink)]">{index + 1}</span>{stage}
                </li>
              ))}
            </ol>
          </Reveal>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <SectionTitle eyebrow="The CRM" title="Built for managing 5 creators or 500" />
        <div className="mt-10 lg:mt-14"><FeatureGrid audience="brand" items={CRM} /></div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <SectionTitle eyebrow="Also in every campaign" title={<>The details that <em className="brand-gradient-text">save the argument later.</em></>} />
        <div className="mt-10 lg:mt-14"><FeatureList audience="brand" items={MORE} /></div>
      </section>

      <Split
        eyebrow="Post verification"
        title={<>We check the post <em className="brand-gradient-text">before you approve it.</em></>}
        body="When a creator says it’s live, Dotfluence checks the post on their own Instagram account, including the caption tags you required like @yourbrand and #ad. Likes and comments are recorded at 24 hours and 7 days. Instagram doesn’t let us read Stories or personal accounts, so you review those yourself."
        points={["Verified on the creator’s own account", "Required tags checked in the caption", "Engagement captured at 24 hours and 7 days", "A report of verified posts and engagement for your client or boss"]}
        visual={<div className="flex justify-center"><VerifyShot /></div>}
      />

      <Split flip
        eyebrow="Need a hand?"
        title={<>Hand it to our team, <em className="brand-gradient-text">mid-campaign.</em></>}
        body="Campaign growing faster than your team? Request a handover from the campaign page and Dotfluence Managed Service takes over creator communication, negotiation and approvals. The managed fee applies to new payouts from then on."
        visual={
          <Reveal className="brand-card mx-auto max-w-sm p-6">
            <Handshake className="size-7 text-[var(--accent-ink)]" aria-hidden="true" />
            <p className="mt-3 text-xl font-semibold">Request handover</p>
            <p className="mt-1 text-sm text-[var(--muted)]">Our team reviews and takes over. Your board, content and history stay where they are.</p>
            <span className="mt-5 block rounded-xl bg-[#3b82f6] py-2.5 text-center text-sm font-bold">Hand over to Dotfluence</span>
          </Reveal>
        }
      />

      <CtaBand audience="brand" title={<>Run your next campaign <em className="brand-gradient-text">in one place.</em></>} body="Your first self-managed campaign has no Dotfluence fee." />
      <NextPage audience="brand" to="/brands/payments" label="Payments & ledger" body="Pay every creator after the campaign, in one checkout." />
      <div className="h-10" />
    </PageShell>
  );
};

export default BrandCampaigns;
