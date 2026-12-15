import { ArrowRight, BellRing, CalendarCheck, CircleDollarSign, FileCheck2, FileDown, FileSignature, Gift, Hash, Inbox, Link2, ListChecks, LogOut, MessageSquareText, Receipt, Search, ShieldCheck, Smartphone, Wallet, Zap } from "lucide-react";
import { CtaBand, FeatureGrid, FeatureList, Hero, NextPage, PageShell, Reveal, SectionTitle, Split, usePageMeta } from "@/components/site/Layout";
import { Sticker } from "@/components/site/Motion";
import { CampaignsPhone, PaymentTrack, Tile } from "@/components/site/CreatorMockups";
import { platformLinks } from "@/lib/platformLinks";

const PROTECTION = [
  { Icon: CalendarCheck, title: "The date is fixed first", body: "A brand can’t publish a paid campaign without a payment deadline, and can’t change it once it’s live. You see it before you apply." },
  { Icon: BellRing, title: "Reminders before it’s due", body: "The brand is reminded 3 days before the deadline and again on the day. You don’t have to send a single ‘gentle reminder’." },
  { Icon: ShieldCheck, title: "Overdue brands are paused", body: "If a brand misses the date, it can’t publish new campaigns until it pays, and our team follows up." },
  { Icon: Receipt, title: "Every rupee on record", body: "Each payout is logged with a bank reference (UTR). After the deadline you can tell us if the money didn’t arrive." },
];

const JOURNEY = [
  { Icon: ListChecks, title: "Pick a campaign", body: "See the ones that match your niches. Each one shows the brand, brief, deliverables, fee and payment date." },
  { Icon: MessageSquareText, title: "Agree the fee", body: "Take the standard rate or ask for more. Counter-offers happen in the open, in writing." },
  { Icon: FileCheck2, title: "Post and share the link", body: "Post on Instagram and paste the link. We check posts and Reels on your account, tags included. Stories are checked by hand." },
  { Icon: CircleDollarSign, title: "Get approved and paid", body: "The brand approves the post or asks for a fix. The brand pays by the deadline, and we pay you by UPI or bank transfer." },
];

const MORE = [
  { Icon: Gift, title: "Barter campaigns too", body: "Product-for-content deals are tracked step by step: product sent, product received, content submitted." },
  { Icon: Link2, title: "Apply from a link", body: "Brands can send you an invite link on WhatsApp. Tap it, verify your number and apply." },
  { Icon: Inbox, title: "Leads come to you", body: "Brands who find your media kit send enquiries to your Leads inbox with their brief and budget." },
  { Icon: Wallet, title: "Your payout, your way", body: "UPI or bank transfer. Save both and UPI is used first. Change it any time in settings." },
  { Icon: Zap, title: "Fast track to shortlisting", body: "Happy with the standard rate? Say so when you apply and your application is fast-tracked." },
  { Icon: FileSignature, title: "A signed agreement", body: "Fee, deliverables and timeline go into a partnership agreement you sign digitally and can download any time." },
  { Icon: Hash, title: "Caption tags, ready to copy", body: "The exact @mentions and #hashtags the brand needs, copied in one tap so nothing is missed." },
  { Icon: FileDown, title: "Receipts and invoices", body: "Download a payout receipt and invoice for every paid campaign, and see any tax deduction on the campaign page." },
  { Icon: Search, title: "Search campaigns", body: "Find campaigns by name, brand or niche, and see only the ones that match your niches." },
  { Icon: Smartphone, title: "On your phone, like an app", body: "Add Dotfluence to your home screen and turn on alerts for new campaigns, invitations and updates." },
  { Icon: LogOut, title: "Change of plans? Leave", body: "If a campaign no longer works for you, leave it from the campaign page." },
  { Icon: Receipt, title: "Confirm your payment", body: "When a payout is sent, tap ‘Yes, received’ or ‘No, not yet’. If it hasn’t arrived, our team follows up." },
];

function MyCampaigns() {
  const groups: [string, string, [string, string, number][]][] = [
    ["Needs your action", "bg-[#ee2a7b]", [["Brew Lane · Cold brew launch", "Submit your post link by 22 Jan", 3], ["StrideFit · Run challenge", "Brand offered ₹13,500. Accept or counter", 5]]],
    ["Waiting on brand", "bg-amber-400", [["Glow Theory · Monsoon Reel", "Post verified · paid by 30 Jan", 0]]],
    ["Completed", "bg-emerald-500", [["Nuvo Home · Diwali edit", "₹9,000 paid · UTR saved", 7]]],
  ];
  return (
    <div className="creator-card mx-auto w-full max-w-md space-y-4 p-5" aria-label="My campaigns screen">
      <p className="font-display text-xl font-extrabold">My campaigns</p>
      {groups.map(([title, dot, items]) => (
        <div key={title}>
          <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[var(--muted)]"><span className={`size-2 rounded-full ${dot}`} aria-hidden="true" />{title}</p>
          <ul className="mt-2 space-y-2">
            {items.map(([name, note, tile]) => (
              <li key={name} className="flex items-center gap-3 rounded-2xl bg-[#faf6f2] p-2.5 text-[#1c1530]">
                <Tile index={tile} className="!aspect-square w-10 shrink-0 !rounded-xl" />
                <span className="min-w-0"><span className="block truncate text-sm font-bold">{name}</span><span className="block text-xs text-[#6b6478]">{note}</span></span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** Creator campaigns and protected payments, in detail. */
const CreatorCampaigns = () => {
  usePageMeta("Campaigns & getting paid | Dotfluence for creators", "How creators find Instagram campaigns on Dotfluence, agree a fee in writing and see the payment deadline before they apply.");
  return (
    <PageShell audience="creator">
      <Hero
        eyebrow="Campaigns & getting paid"
        title={<>See your pay and your payday <em className="creator-gradient-text">before you say yes.</em></>}
        body="On Dotfluence every paid campaign shows what you’ll earn and the brand’s payment deadline, before you apply. The brand pays us, and we pay you. Simple."
        actions={<a href={platformLinks.creator.signup} className="creator-button">Find campaigns <ArrowRight className="size-4" aria-hidden="true" /></a>}
        stickers={<><Sticker className="left-0 top-16" rotate={-7} delay={0}>📅 Paid by 30 Jan</Sticker><Sticker className="bottom-20 right-0" rotate={6} delay={1.5}>✅ Post verified</Sticker></>}
        visual={<CampaignsPhone />}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <SectionTitle eyebrow="How a campaign works" title={<>Four steps. <em className="creator-gradient-text">All in one place.</em></>} />
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:mt-14 lg:gap-6">
          {JOURNEY.map(({ Icon, title, body }, index) => (
            <Reveal as="li" key={title} delay={index * 70} className="creator-card p-6">
              <div className="flex items-center justify-between"><span className="creator-gradient-text font-display text-4xl font-extrabold">0{index + 1}</span><Icon className="size-6 text-[#8134af]" aria-hidden="true" /></div>
              <h3 className="mt-3 text-lg font-bold">{title}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--muted)]">{body}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <Split
        eyebrow="Payment rules"
        title={<>We hold brands to the date. <em className="creator-gradient-text">So you don’t have to.</em></>}
        body="Getting paid shouldn’t depend on how politely you follow up. Here’s how Dotfluence keeps brands to the date they set."
        points={["Payment deadline set by the brand before publishing, and locked after", "Brand pays Dotfluence; Dotfluence pays you", "No commission from creators. Only tax (TDS) is deducted from your fee", "Payout reference saved so you can match it in your bank app"]}
        visual={<div className="flex justify-center"><PaymentTrack /></div>}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="mt-2"><FeatureGrid audience="creator" columns={4} items={PROTECTION} /></div>
      </section>

      <Split flip
        eyebrow="Your campaigns, sorted"
        title={<>Always know <em className="creator-gradient-text">what’s next.</em></>}
        body="My campaigns groups everything by what needs doing: what needs your action, what’s waiting on the brand, what’s done and what closed. No more scrolling through chats to find the brief."
        points={["Needs your action: post links to submit, offers to answer", "Waiting on brand: approvals and payments in progress", "Completed: posts verified and payments made"]}
        visual={<MyCampaigns />}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <SectionTitle eyebrow="Also included" title="More ways to land work" />
        <div className="mt-10 lg:mt-14"><FeatureList audience="creator" items={MORE} /></div>
      </section>

      <CtaBand audience="creator" title={<>Stop chasing. <em className="creator-gradient-text">Start getting paid.</em></>} body="Join free with your Instagram username and see the campaigns open for you." />
      <NextPage audience="creator" to="/creators/growth" label="Grow your Instagram" body="Your score out of 100, a weekly AI coach and how you compare." />
      <div className="h-10" />
    </PageShell>
  );
};

export default CreatorCampaigns;
