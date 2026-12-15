import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { CtaBand, NextPage, PageShell, Reveal, SectionTitle, usePageMeta } from "@/components/site/Layout";
import { platformLinks } from "@/lib/platformLinks";
import { cn } from "@/lib/utils";

const PLANS = {
  brand: [
    { name: "First campaign", price: "Free", unit: "", note: "Your first self-managed campaign", fee: "0% Dotfluence fee", points: ["Campaign board and CRM", "Creator lookup", "Influencer Discovery and creator roster", "Post verification", "Payments and ledger"], highlight: false },
    { name: "Campaign pass", price: "₹999", unit: "one time", note: "Publish one more campaign", fee: "+ 7% on creator payouts", points: ["Everything in the free campaign", "Paid or barter campaigns", "Content approvals and negotiation", "Reports of verified posts"], highlight: false },
    { name: "Monthly", price: "₹2,999", unit: "per month", note: "For brands running campaigns all the time", fee: "+ 7% on creator payouts", points: ["Everything in the pass", "Publish campaigns all month", "Best value from 4 campaigns a month", "Renews when you choose"], highlight: true },
  ],
  agency: [
    { name: "First campaign", price: "Free", unit: "", note: "Shared across your clients", fee: "0% Dotfluence fee", points: ["Client workspaces", "Creator roster import", "Influencer Discovery", "Campaign board and CRM", "Payments and ledger"], highlight: false },
    { name: "Agency pass", price: "₹1,499", unit: "one time", note: "One campaign, for any client", fee: "+ 7% on creator payouts", points: ["Everything in the free campaign", "Application inbox across clients", "Campaign portfolio", "Client finance view"], highlight: false },
    { name: "Agency monthly", price: "₹4,999", unit: "per month", note: "One plan covers every client workspace", fee: "+ 7% on creator payouts", points: ["Everything in the pass", "Publish for any client all month", "Shared Discovery access", "Renews when you choose"], highlight: true },
  ],
};

const EXTRAS = [
  ["Dotfluence Managed Service", "17% on creator payouts", "Our team runs the campaign: creators, negotiation and approvals. No pass or plan needed."],
  ["Managed sourcing", "Quoted per brief", "A hand-picked creator shortlist for your audience, budget and dates."],
  ["Discovery contacts", "₹799 per month", "Business emails and phones of every listed creator who shares them. Shared across an agency’s clients."],
  ["Single contact unlock", "₹99 – ₹799", "Unlock one creator’s contact, priced by follower count: ₹99 under 10K up to ₹799 for 500K+."],
];

const FAQ = [
  ["What does the 7% cover?", "Post verification, payment handling and payouts to creators. It’s charged on top of what you pay creators, never taken from their fee."],
  ["Do I pay creators up front?", "No. You set a payment deadline when you publish, and pay approved creators through Dotfluence by that date."],
  ["Are creator fees included?", "No. Creator compensation is always separate and agreed with each creator. Dotfluence prices are for the platform."],
  ["Do plans renew automatically?", "No. Monthly plans renew when you choose to renew them."],
];

/** Pricing for brands and agencies. */
const Pricing = () => {
  const [audience, setAudience] = useState<"brand" | "agency">("brand");
  usePageMeta("Pricing | Dotfluence", "Your first campaign is free. Then a ₹999 campaign pass or ₹2,999 a month for brands, ₹1,499 or ₹4,999 a month for agencies, plus 7% on creator payouts.");
  return (
    <PageShell audience="brand">
      <section className="mx-auto max-w-6xl px-4 pb-6 pt-12 text-center sm:px-6 sm:pt-16">
        <SectionTitle center eyebrow="Pricing" title={<>Start free. <em className="brand-gradient-text">Pay as you grow.</em></>}
          body="No setup fee, no contract, and your first campaign has no Dotfluence fee. Creators always join free." />
        <Reveal className="mt-8 inline-flex rounded-full border border-[var(--line)] bg-[var(--surface)] p-1" >
          {(["brand", "agency"] as const).map(option => (
            <button key={option} type="button" onClick={() => setAudience(option)} aria-pressed={audience === option}
              className={cn("min-h-10 rounded-full px-5 text-sm font-bold transition-colors", audience === option ? "bg-[#3b82f6] text-white" : "text-[var(--muted)] hover:text-[var(--ink)]")}>
              {option === "brand" ? "Brands" : "Agencies"}
            </button>
          ))}
        </Reveal>
      </section>

      <section className="mx-auto grid max-w-6xl gap-5 px-4 py-10 sm:px-6 md:grid-cols-3 lg:gap-6 lg:py-14">
        {PLANS[audience].map(plan => (
          <div key={plan.name} className={cn("relative flex flex-col rounded-2xl border p-6 sm:p-7", plan.highlight ? "border-[#3b82f6]/60 bg-[radial-gradient(400px_220px_at_50%_0,#3b82f633,transparent),var(--surface)]" : "border-[var(--line)] bg-[var(--surface)]")}>
            {plan.highlight && <span className="absolute -top-3 left-6 rounded-full bg-[#3b82f6] px-3 py-1 text-[11px] font-bold">For regular campaigns</span>}
            <p className="font-bold">{plan.name}</p>
            <p className="mt-3 flex items-baseline gap-2"><span className="font-outfit text-5xl font-semibold tracking-tight">{plan.price}</span><span className="text-sm text-[var(--muted)]">{plan.unit}</span></p>
            <p className="mt-1 text-sm text-[var(--muted)]">{plan.note}</p>
            <p className="mt-4 rounded-lg bg-[var(--soft)] px-3 py-2 text-sm font-bold text-[var(--accent-ink)]">{plan.fee}</p>
            <ul className="mt-5 flex-1 space-y-2.5 text-[15px]">
              {plan.points.map(point => <li key={point} className="flex gap-2.5"><Check className="mt-0.5 size-4 shrink-0 text-[var(--accent-ink)]" aria-hidden="true" />{point}</li>)}
            </ul>
            <a href={audience === "brand" ? platformLinks.brand.signup : platformLinks.agency.signup} className={cn("mt-7", plan.highlight ? "brand-button" : "brand-ghost !min-h-12")}>
              {plan.price === "Free" ? "Start free" : "Get started"} <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <SectionTitle eyebrow="Add when you need them" title="Services and extras" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:gap-6">
          {EXTRAS.map(([name, price, body], index) => (
            <Reveal key={name} delay={(index % 2) * 60} className="brand-card p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2"><h3 className="text-lg font-semibold">{name}</h3><p className="font-outfit text-lg font-semibold text-[var(--accent-ink)]">{price}</p></div>
              <p className="mt-2 text-[15px] leading-relaxed text-[var(--muted)]">{body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:py-20">
        <SectionTitle eyebrow="Questions" title="Pricing, plainly" />
        <div className="mt-8 divide-y divide-[var(--line)] rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
          {FAQ.map(([q, a]) => <div key={q} className="p-5 sm:p-6"><h3 className="font-semibold">{q}</h3><p className="mt-1.5 text-[15px] leading-relaxed text-[var(--muted)]">{a}</p></div>)}
        </div>
      </section>

      <CtaBand audience="brand" title={<>Your first campaign <em className="brand-gradient-text">costs nothing.</em></>} body="Sign up as a brand or agency and post your first campaign today." />
      <NextPage audience="brand" to="/brands" label="Back to the overview" body="Everything Dotfluence does for brands and agencies." />
      <div className="h-10" />
    </PageShell>
  );
};

export default Pricing;
