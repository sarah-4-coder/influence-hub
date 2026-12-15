import { ArrowRight, BellRing, CalendarClock, CreditCard, Download, ListFilter, Lock, ReceiptText, Wallet } from "lucide-react";
import { CtaBand, FeatureGrid, Hero, NextPage, PageShell, Reveal, SectionTitle, Split, usePageMeta } from "@/components/site/Layout";
import { Sticker } from "@/components/site/Motion";
import { DeadlineCard, PaymentsShot } from "@/components/site/BrandMockups";
import { platformLinks } from "@/lib/platformLinks";

const WHY = [
  { Icon: CalendarClock, title: "Pay after the campaign", body: "No money up front to publish. Pay approved creators through Dotfluence by the deadline you set." },
  { Icon: CreditCard, title: "One Razorpay checkout", body: "Cards, UPI and netbanking through Razorpay. Fund every creator on a campaign in one payment." },
  { Icon: Wallet, title: "We pay the creators", body: "No collecting 40 sets of bank details. Dotfluence pays each creator and records the bank reference." },
  { Icon: BellRing, title: "Reminders built in", body: "We remind you 3 days before the deadline and on the day, so nothing goes overdue by accident." },
];

const LEDGER = [
  { Icon: ReceiptText, title: "Every entry typed", body: "Campaign collections, creator payouts, platform fees, agency fees and checkout funding, each labelled." },
  { Icon: ListFilter, title: "Search and filter", body: "Find any payment by campaign or reference, and filter by category and status." },
  { Icon: Download, title: "Export to CSV", body: "Hand your finance team a clean export instead of a screenshot of a bank statement." },
  { Icon: Lock, title: "Verified accounts only", body: "Payouts switch on once your brand account is verified, usually within 24 hours." },
];

/** Payments and the ledger in detail. */
const BrandPayments = () => {
  usePageMeta("Payments & ledger | Dotfluence for brands", "Pay Instagram creators after the campaign in one Razorpay checkout. Dotfluence pays each creator and logs every rupee in a ledger you can export.");
  return (
    <PageShell audience="brand">
      <Hero
        eyebrow="Payments & ledger"
        title={<>Pay 40 creators <em className="brand-gradient-text">in one go.</em> After they post.</>}
        body="Set a payment deadline when you publish. When the posts are live and verified, pay the whole campaign in one Razorpay checkout. Dotfluence pays every creator and logs every rupee."
        actions={<a href={platformLinks.brand.signup} className="brand-button">Start free <ArrowRight className="size-4" aria-hidden="true" /></a>}
        stickers={<><Sticker dark className="-top-4 left-6" rotate={-5} delay={0}>One checkout</Sticker><Sticker dark className="-bottom-4 right-4" rotate={4} delay={1.2}>Every rupee logged</Sticker></>}
        visual={<PaymentsShot />}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <SectionTitle eyebrow="How payment works" title={<>Simpler for you. <em className="brand-gradient-text">Fairer for creators.</em></>} />
        <div className="mt-10 lg:mt-14"><FeatureGrid audience="brand" columns={4} items={WHY} /></div>
      </section>

      <Split
        eyebrow="The payment deadline"
        title={<>A promise creators can see. <em className="brand-gradient-text">That’s why the good ones apply.</em></>}
        body="Every paid campaign has a payment deadline you choose. Creators see it before applying, which is why serious creators pick Dotfluence campaigns. It’s locked once you publish, and new campaigns pause if a payment is overdue."
        points={["You choose the date when you publish", "Locked after publishing, so creators trust it", "Overdue payments pause new campaigns until settled"]}
        visual={<div className="flex justify-center"><DeadlineCard /></div>}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <SectionTitle eyebrow="Financial hub" title="Your finance team will thank you" body="Funding received, Dotfluence fees, money awaiting payout and each creator’s payout status and due date, in one place." />
        <div className="mt-10 lg:mt-14"><FeatureGrid audience="brand" columns={4} items={LEDGER} /></div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
        <Reveal className="brand-card grid gap-6 p-6 sm:p-8 md:grid-cols-3">
          {[["₹0", "Dotfluence fee on your first self-managed campaign"], ["7%", "on creator payouts after that, plus a pass or plan"], ["17%", "for campaigns run by Dotfluence Managed Service"]].map(([value, label]) => (
            <div key={label}><p className="font-outfit text-4xl font-semibold text-[var(--accent-ink)]">{value}</p><p className="mt-1 text-sm text-[var(--muted)]">{label}</p></div>
          ))}
        </Reveal>
      </section>

      <CtaBand audience="brand" title={<>No more <em className="brand-gradient-text">40 separate transfers.</em></>} body="One checkout per campaign. Every creator paid. Every rupee on record." />
      <NextPage audience="brand" to="/agencies" label="Built for agencies" body="A workspace per client, one login and one plan." />
      <div className="h-10" />
    </PageShell>
  );
};

export default BrandPayments;
