import { ArrowRight, BadgeCheck, MessageSquareReply, Rows3, Send } from "lucide-react";
import { CtaBand, FeatureGrid, Hero, PageShell, Reveal, SectionTitle, Split, usePageMeta } from "@/components/site/Layout";
import { Sticker } from "@/components/site/Motion";
import { BoardShot, VerifyShot } from "@/components/site/BrandMockups";
import { platformLinks } from "@/lib/platformLinks";

const PAID = ["Applied", "Shortlisted", "Negotiation", "Approved", "Content Submitted", "Completed", "Funded", "Paid"];
const BARTER = ["Applied", "Shortlisted", "Preparing Delivery", "Product Sent", "Product Received", "Content Submitted", "Completed"];

const CRM = [
  { Icon: Rows3, title: "Board or list", body: "Drag creators through each stage." },
  { Icon: MessageSquareReply, title: "Negotiate in writing", body: "Counter-offers, on record." },
  { Icon: BadgeCheck, title: "Approve or reject content", body: "Or send it back with feedback." },
  { Icon: Send, title: "Invite on WhatsApp", body: "Up to 10 creators at once." },
];

/** Campaigns and the CRM in detail. */
const BrandCampaigns = () => {
  usePageMeta("Campaigns & CRM | Dotfluence for brands", "Post an Instagram campaign, review applicants on a board, negotiate, get every post verified on Instagram and approve it.");
  return (
    <PageShell audience="brand">
      <Hero
        eyebrow="Campaigns & CRM"
        title={<>Every creator, every stage, <em className="brand-gradient-text">one board.</em></>}
        body="Creators with real numbers apply. Shortlist, negotiate and approve, with no spreadsheets."
        actions={<a href={platformLinks.brand.signup} className="brand-button">Post your first campaign free <ArrowRight className="size-4" aria-hidden="true" /></a>}
        stickers={<><Sticker dark className="-top-4 right-6" rotate={5} delay={0}>31 to review</Sticker><Sticker dark className="-bottom-4 left-4" rotate={-4} delay={1.3}>✓ Post approved</Sticker></>}
        visual={<BoardShot />}
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <SectionTitle eyebrow="The pipeline" title={<>See where <em className="brand-gradient-text">every creator</em> stands.</>} />
        {[["Paid campaigns", PAID], ["Barter campaigns", BARTER]].map(([label, stages]) => (
          <Reveal key={label as string} className="mt-8">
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

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <SectionTitle eyebrow="The CRM" title="Built for managing 5 creators or 500" />
        <div className="mt-10"><FeatureGrid audience="brand" items={CRM} /></div>
      </section>

      <Split
        eyebrow="Post verification"
        title={<>We check the post <em className="brand-gradient-text">so you don’t have to.</em></>}
        body="We check every live post, tags included, and record likes and comments."
        points={["Checked on the creator’s own account", "Required tags checked", "Engagement at 24 hours and 7 days"]}
        visual={<div className="flex justify-center"><VerifyShot /></div>}
      />

      <CtaBand audience="brand" title={<>Run your next campaign <em className="brand-gradient-text">in one place.</em></>} body="Your first campaign has no Dotfluence fee." />
      <div className="h-10" />
    </PageShell>
  );
};

export default BrandCampaigns;
