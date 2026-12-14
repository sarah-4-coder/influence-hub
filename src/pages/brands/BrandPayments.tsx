import { ArrowRight, BellRing, CalendarClock, CreditCard, Wallet } from "lucide-react";
import { CtaBand, FeatureGrid, Hero, PageShell, Reveal, SectionTitle, Split, usePageMeta } from "@/components/site/Layout";
import { Sticker } from "@/components/site/Motion";
import { DeadlineCard, PaymentsShot } from "@/components/site/BrandMockups";
import { platformLinks } from "@/lib/platformLinks";

const WHY = [
  { Icon: CalendarClock, title: "Pay after the campaign", body: "Nothing up front to publish." },
  { Icon: CreditCard, title: "One Razorpay checkout", body: "Cards, UPI or netbanking." },
  { Icon: Wallet, title: "We pay the creators", body: "No collecting 40 bank details." },
  { Icon: BellRing, title: "Reminders built in", body: "Nothing goes overdue by accident." },
];

/** Payments and the ledger in detail. */
const BrandPayments = () => {
  usePageMeta("Payments & ledger | Dotfluence for brands", "Pay Instagram creators after the campaign in one Razorpay checkout. Dotfluence pays each creator and logs every rupee in a ledger you can export.");
  return (
    <PageShell audience="brand">
      <Hero
        eyebrow="Payments & ledger"
        title={<>Pay 40 creators <em className="brand-gradient-text">in one go.</em> After they post.</>}
        body="Once posts are live and checked, pay the whole campaign in one checkout. We pay every creator."
        actions={<a href={platformLinks.brand.signup} className="brand-button">Start free <ArrowRight className="size-4" aria-hidden="true" /></a>}
        stickers={<><Sticker dark className="-top-4 left-6" rotate={-5} delay={0}>One checkout</Sticker><Sticker dark className="-bottom-4 right-4" rotate={4} delay={1.2}>Every rupee logged</Sticker></>}
        visual={<PaymentsShot />}
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <SectionTitle eyebrow="How payment works" title={<>Simpler for you. <em className="brand-gradient-text">Fairer for creators.</em></>} />
        <div className="mt-10"><FeatureGrid audience="brand" columns={4} items={WHY} /></div>
      </section>

      <Split
        eyebrow="The payment deadline"
        title={<>A promise creators can see. <em className="brand-gradient-text">That’s why the good ones apply.</em></>}
        body="Creators see your payment date before they apply. That’s why serious creators say yes."
        points={["You choose the date when you publish", "Locked after publishing, so creators trust it", "Overdue payments pause new campaigns until settled"]}
        visual={<div className="flex justify-center"><DeadlineCard /></div>}
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <Reveal className="brand-card grid gap-6 p-6 sm:p-8 md:grid-cols-3">
          {[["₹0", "on your first campaign"], ["7%", "after that, plus a pass or plan"], ["17%", "when our team runs it"]].map(([value, label]) => (
            <div key={label}><p className="font-outfit text-4xl font-semibold text-[var(--accent-ink)]">{value}</p><p className="mt-1 text-sm text-[var(--muted)]">{label}</p></div>
          ))}
        </Reveal>
      </section>

      <CtaBand audience="brand" title={<>No more <em className="brand-gradient-text">40 separate transfers.</em></>} body="One checkout. Every creator paid." />
      <div className="h-10" />
    </PageShell>
  );
};

export default BrandPayments;
