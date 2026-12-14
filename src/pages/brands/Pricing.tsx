import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { CtaBand, PageShell, Reveal, SectionTitle, usePageMeta } from "@/components/site/Layout";
import { platformLinks } from "@/lib/platformLinks";
import { cn } from "@/lib/utils";

const PLANS = {
  brand: [
    { name: "First campaign", price: "Free", unit: "", note: "Your first self-managed campaign", fee: "0% Dotfluence fee", points: ["Campaign board and CRM", "Creator lookup and Discovery", "Post checks and payments"], highlight: false },
    { name: "Campaign pass", price: "₹999", unit: "one time", note: "Publish one more campaign", fee: "+ 7% on creator payouts", points: ["Everything in free", "Paid or barter campaigns", "Reports of verified posts"], highlight: false },
    { name: "Monthly", price: "₹2,999", unit: "per month", note: "For brands always running campaigns", fee: "+ 7% on creator payouts", points: ["Everything in the pass", "Publish campaigns all month", "Renews only when you choose"], highlight: true },
  ],
  agency: [
    { name: "First campaign", price: "Free", unit: "", note: "Shared across your clients", fee: "0% Dotfluence fee", points: ["Client workspaces", "Creator roster and Discovery", "Campaign board and payments"], highlight: false },
    { name: "Agency pass", price: "₹1,499", unit: "one time", note: "One campaign, for any client", fee: "+ 7% on creator payouts", points: ["Everything in free", "One inbox across clients", "Finance view per client"], highlight: false },
    { name: "Agency monthly", price: "₹4,999", unit: "per month", note: "One plan covers every client workspace", fee: "+ 7% on creator payouts", points: ["Everything in the pass", "Any client, all month", "Renews only when you choose"], highlight: true },
  ],
};

const EXTRAS = [
  ["Dotfluence Managed Service", "17% on creator payouts", "Our team runs the whole campaign."],
  ["Managed sourcing", "Quoted per brief", "A hand-picked creator shortlist."],
  ["Discovery contacts", "₹799 per month", "Every creator’s business contact."],
  ["Single contact unlock", "₹99 – ₹799", "One creator, priced by size."],
];

const FAQ = [
  ["What does the 7% cover?", "Post checks and paying creators. It’s added on top, never taken from their fee."],
  ["Do I pay creators up front?", "No. You pay by the deadline you set, after the posts."],
  ["Are creator fees included?", "No. You agree those with each creator."],
  ["Do plans renew automatically?", "No. Only when you choose."],
];

/** Pricing for brands and agencies. */
const Pricing = () => {
  const [audience, setAudience] = useState<"brand" | "agency">("brand");
  usePageMeta("Pricing | Dotfluence", "Your first campaign is free. Then a ₹999 campaign pass or ₹2,999 a month for brands, ₹1,499 or ₹4,999 a month for agencies, plus 7% on creator payouts.");
  return (
    <PageShell audience="brand">
      <section className="mx-auto max-w-6xl px-4 pb-6 pt-12 text-center sm:px-6 sm:pt-16">
        <SectionTitle center eyebrow="Pricing" title={<>Start free. <em className="brand-gradient-text">Pay as you grow.</em></>}
          body="No setup fee. No contract. First campaign free." />
        <Reveal className="mt-8 inline-flex rounded-full border border-[var(--line)] bg-[var(--surface)] p-1" >
          {(["brand", "agency"] as const).map(option => (
            <button key={option} type="button" onClick={() => setAudience(option)} aria-pressed={audience === option}
              className={cn("min-h-10 rounded-full px-5 text-sm font-bold transition-colors", audience === option ? "bg-[#3b82f6] text-white" : "text-[var(--muted)] hover:text-[var(--ink)]")}>
              {option === "brand" ? "Brands" : "Agencies"}
            </button>
          ))}
        </Reveal>
      </section>

      <section className="swipe-row mx-auto grid max-w-6xl gap-4 px-4 py-8 sm:px-6 md:grid-cols-3">
        {PLANS[audience].map(plan => (
          <div key={plan.name} className={cn("relative flex flex-col rounded-2xl border p-6 sm:p-7", plan.highlight ? "border-[#3b82f6]/60 bg-[radial-gradient(400px_220px_at_50%_0,#3b82f633,transparent),var(--surface)]" : "border-[var(--line)] bg-[var(--surface)]")}>
            {plan.highlight && <span className="absolute -top-3 left-6 rounded-full bg-[#3b82f6] px-3 py-1 text-[11px] font-bold">Most popular</span>}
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

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <SectionTitle eyebrow="Add when you need them" title="Services and extras" />
        <div className="swipe-row mt-8 grid gap-4 sm:grid-cols-2">
          {EXTRAS.map(([name, price, body], index) => (
            <Reveal key={name} delay={(index % 2) * 60} className="brand-card p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2"><h3 className="text-lg font-semibold">{name}</h3><p className="font-outfit text-lg font-semibold text-[var(--accent-ink)]">{price}</p></div>
              <p className="mt-2 text-[15px] leading-relaxed text-[var(--muted)]">{body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-24">
        <SectionTitle eyebrow="Questions" title="Pricing, plainly" />
        <div className="mt-8 divide-y divide-[var(--line)] rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
          {FAQ.map(([q, a]) => <div key={q} className="p-5 sm:p-6"><h3 className="font-semibold">{q}</h3><p className="mt-1.5 text-[15px] leading-relaxed text-[var(--muted)]">{a}</p></div>)}
        </div>
      </section>

      <CtaBand audience="brand" title={<>Your first campaign <em className="brand-gradient-text">costs nothing.</em></>} body="Post your first campaign today." />
      <div className="h-10" />
    </PageShell>
  );
};

export default Pricing;
