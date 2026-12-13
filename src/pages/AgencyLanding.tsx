import { ArrowRight, BadgeCheck, Building2, CalendarClock, CheckCircle2, FileCheck2, Megaphone, Search, Users, Wallet } from "lucide-react";
import { SiteFooter, SiteHeader, usePageMeta } from "@/components/site/SiteChrome";
import { platformLinks } from "@/lib/platformLinks";

const FEATURES = [
  { Icon: Search, title: "Creator lookup with real numbers", body: "Followers, engagement rate, average likes and recent posts for any Creator or Business account, straight from Instagram’s official API." },
  { Icon: Megaphone, title: "Campaigns creators apply to", body: "Post a brief with deliverables, budget and dates. Creators apply, you shortlist, and agree each fee in one thread." },
  { Icon: FileCheck2, title: "Content review and post checks", body: "Approve drafts before they go live, ask for changes, and check that each post is published with the caption rules you set." },
  { Icon: Wallet, title: "Pay after the campaign", body: "No money up front. When the campaign ends you pay creators through Dotfluence by the deadline you choose, with invoices for your records." },
];

const AGENCY = [
  { Icon: Building2, title: "Client workspaces", body: "Keep every client’s campaigns, creators and payments apart." },
  { Icon: Users, title: "Your creator roster", body: "Bring the creators you already work with and invite them in." },
  { Icon: BadgeCheck, title: "One place to report", body: "Live status of every application, draft and post across clients." },
];

const STEPS = [
  "Create your brand or agency account",
  "Post your first campaign brief",
  "Shortlist creators and agree fees",
  "Approve content and pay after it’s live",
];

const AgencyLanding = () => {
  usePageMeta("Instagram influencer campaigns for brands and agencies | Dotfluence",
    "Find Instagram creators with real numbers, run campaigns, approve content and pay after the campaign. Your first campaign is free.");
  return (
    <div className="site-brand">
      <SiteHeader tone="light">
        <a className="brand-ghost hidden sm:inline-flex" href="/influencer">For creators</a>
        <a className="brand-ghost" href={platformLinks.brand.login}>Log in</a>
      </SiteHeader>

      <main>
        <section className="mx-auto max-w-6xl px-4 pb-14 pt-8 sm:px-6 lg:pt-16">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#3b82f64d] bg-[#3b82f61a] px-3 py-1 text-sm font-medium text-[#bfdbfe]">
            For brands and agencies in India
          </p>
          <h1 className="mt-5 max-w-4xl text-[clamp(2.4rem,7vw,5rem)] leading-[1.02]">
            Instagram creator campaigns, from brief to payout.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#9aa3b5]">
            Find creators with numbers you can trust, run every campaign in one workspace, and pay only after the content is live.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="brand-button" href={platformLinks.brand.signup}>Create a brand account <ArrowRight className="size-4" aria-hidden="true" /></a>
            <a className="brand-ghost !min-h-12" href={platformLinks.agency.signup}>I’m an agency</a>
          </div>
          <ul className="mt-10 grid gap-3 sm:grid-cols-3">
            {[
              ["Your first campaign is free", "No platform fee when you run it yourself."],
              ["Pay after the campaign", "Nothing to pay up front."],
              ["Official Instagram data", "No scraping, no guessed numbers."],
            ].map(([title, body]) => (
              <li key={title} className="brand-card flex gap-3 p-4">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[#60a5fa]" aria-hidden="true" />
                <span><b className="block">{title}</b><span className="text-sm text-[#9aa3b5]">{body}</span></span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="features-title" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 id="features-title" className="max-w-2xl text-[clamp(1.9rem,4.5vw,3.2rem)] leading-tight">Everything between “we need creators” and “they’re paid”</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {FEATURES.map(({ Icon, title, body }, index) => (
              <li key={title} className={`brand-card p-6 ${index === 0 ? "border-t-2 !border-t-[#3b82f6]" : ""}`}>
                <Icon className="size-6 text-[#60a5fa]" aria-hidden="true" />
                <h3 className="mt-4 text-2xl">{title}</h3>
                <p className="mt-2 leading-relaxed text-[#9aa3b5]">{body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="steps-title" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="brand-card brand-rings p-6 sm:p-10">
            <h2 id="steps-title" className="text-[clamp(1.9rem,4.5vw,3.2rem)] leading-tight">How a campaign runs</h2>
            <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((step, index) => (
                <li key={step} className="rounded-xl border border-[#ffffff14] bg-[#050505b3] p-5">
                  <span className="font-outfit text-3xl font-semibold text-[#60a5fa]">{index + 1}</span>
                  <p className="mt-2 font-semibold">{step}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 flex items-start gap-2 text-sm text-[#9aa3b5]"><CalendarClock className="mt-0.5 size-4 shrink-0" aria-hidden="true" /> You set the payment deadline when you create the campaign, so creators know when they’ll be paid.</p>
          </div>
        </section>

        <section aria-labelledby="agency-title" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 id="agency-title" className="text-[clamp(1.9rem,4.5vw,3.2rem)] leading-tight">Built for agencies too</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {AGENCY.map(({ Icon, title, body }) => (
              <li key={title} className="brand-card p-6">
                <Icon className="size-6 text-[#60a5fa]" aria-hidden="true" />
                <h3 className="mt-4 text-xl">{title}</h3>
                <p className="mt-1.5 text-[#9aa3b5]">{body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="managed-title" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="grid gap-6 rounded-2xl bg-[#3b82f6] p-6 text-white sm:p-10 md:grid-cols-[1.4fr_1fr] md:items-center">
            <div>
              <h2 id="managed-title" className="text-[clamp(1.8rem,4vw,2.8rem)] leading-tight">Want us to run it for you?</h2>
              <p className="mt-3 max-w-xl text-white/90">Our team can find the creators, handle briefs and content, and manage payouts for you. Tell us about your campaign.</p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <a href={platformLinks.contact} className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-white px-5 font-bold text-[#1d4ed8]">Talk to our team <ArrowRight className="size-4" aria-hidden="true" /></a>
              <a href={platformLinks.brand.signup} className="inline-flex min-h-12 items-center rounded-xl border border-white/60 px-5 font-semibold">Start on my own</a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter className="text-[#f5f7fb]">
        <p className="text-[#9aa3b5]">Are you a creator? <a href="/influencer" className="font-semibold text-[#93c5fd] underline underline-offset-4">Get your free Instagram score</a></p>
      </SiteFooter>
    </div>
  );
};

export default AgencyLanding;
