import { ArrowRight, BadgeCheck, Building2, ClipboardList, FileSpreadsheet, IndianRupee, KanbanSquare, SearchCheck, ShieldAlert, UserRoundSearch, Wallet } from "lucide-react";
import { Link } from "react-router-dom";
import { CtaBand, Hero, NextPage, PageShell, Reveal, SectionTitle, usePageMeta } from "@/components/site/Layout";
import { BoardShot, LookupShot, VerifyShot } from "@/components/site/BrandMockups";
import { platformLinks } from "@/lib/platformLinks";

const PROBLEMS = [
  ["You can’t trust the numbers", "Insights arrive as screenshots. Bought followers look the same as real ones until the campaign flops."],
  ["Finding creators eats weeks", "Scrolling hashtags, DMing hundreds, waiting for rate cards that never come."],
  ["Nobody checks the post", "Wrong caption, missing #ad, deleted after a day. You find out when the client does."],
  ["Payments are a mess", "UPI to 40 creators, no ledger, no proof, and a finance team asking questions."],
];

const PRODUCT = [
  { to: "/brands/creator-lookup", Icon: UserRoundSearch, title: "Creator lookup", body: "Check any Instagram creator’s real followers, engagement and recent posts before you pay them, even if they’re not on Dotfluence." },
  { to: "/brands/sourcing", Icon: ClipboardList, title: "Managed sourcing", body: "Send a brief. Our team hand-picks a shortlist of creators that fit your audience, budget and dates." },
  { to: "/brands/campaigns", Icon: KanbanSquare, title: "Campaigns & CRM", body: "Post a campaign, review applicants on a board, negotiate, approve drafts and get every post verified." },
  { to: "/brands/payments", Icon: Wallet, title: "Payments & ledger", body: "Pay every creator in one checkout after the campaign. Every rupee logged, exportable to CSV." },
  { to: "/agencies", Icon: Building2, title: "Built for agencies", body: "A workspace for every client, one login, one plan, and a creator roster you can import from a spreadsheet." },
  { to: "/pricing", Icon: IndianRupee, title: "Simple pricing", body: "Your first campaign is free. Then a ₹999 pass or a monthly plan, plus a small fee on creator payouts." },
];

const PROOF = [
  { Icon: SearchCheck, value: "Official", label: "Instagram API numbers, never screenshots" },
  { Icon: BadgeCheck, value: "Every post", label: "checked on the creator’s own account" },
  { Icon: ShieldAlert, value: "Red flag", label: "warning for engagement too low for the follower count" },
  { Icon: FileSpreadsheet, value: "1 ledger", label: "for every campaign payment and fee, with CSV export" },
];

/** Brands and agencies overview. */
const BrandsHome = () => {
  usePageMeta("For brands & agencies | Dotfluence", "Find real Instagram creators, run campaigns in one workspace, get every post verified and pay creators after the campaign. Your first campaign is free.");
  return (
    <PageShell audience="brand">
      <Hero
        eyebrow="For brands & agencies"
        title={<>Instagram campaigns you can <em className="brand-gradient-text">prove</em> worked.</>}
        body="Dotfluence finds creators with real numbers, runs every step of the campaign in one workspace, checks each post on Instagram and pays the creators for you. You pay after the campaign, by a date you choose."
        actions={<>
          <a href={platformLinks.brand.signup} className="brand-button">Start free <ArrowRight className="size-4" aria-hidden="true" /></a>
          <Link to="/agencies" className="brand-ghost !min-h-12">I run an agency</Link>
        </>}
        visual={<BoardShot />}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <SectionTitle eyebrow="Why it’s hard today" title={<>Influencer marketing shouldn’t feel like <em className="brand-gradient-text">a gamble.</em></>} />
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {PROBLEMS.map(([title, body], index) => (
            <Reveal key={title} delay={index * 60} className="brand-card flex gap-4 p-6">
              <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-red-500/15 text-sm font-black text-red-300">✕</span>
              <div><h3 className="text-lg font-semibold">{title}</h3><p className="mt-1 text-[15px] leading-relaxed text-[var(--muted)]">{body}</p></div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <Reveal className="grid gap-px overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
          {PROOF.map(({ Icon, value, label }) => (
            <div key={label} className="bg-[#0a0d14] p-6">
              <Icon className="size-5 text-[#60a5fa]" aria-hidden="true" />
              <p className="mt-3 font-outfit text-2xl font-semibold">{value}</p>
              <p className="mt-1 text-sm text-[var(--muted)]">{label}</p>
            </div>
          ))}
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2 [&>*]:min-w-0">
          <SectionTitle eyebrow="Before you spend a rupee" title={<>See the real numbers, <em className="brand-gradient-text">and the red flags.</em></>}
            body="Type any Instagram handle and get followers, engagement, average likes and comments, posting rhythm and recent posts from Instagram’s official API. If engagement is suspiciously low for the follower count, we tell you." />
          <Reveal delay={100}><LookupShot warning /></Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2 [&>*]:min-w-0">
          <Reveal className="flex justify-center lg:order-1"><VerifyShot /></Reveal>
          <SectionTitle className="lg:order-2" eyebrow="After the post goes live" title={<>Pay for what was <em className="brand-gradient-text">actually posted.</em></>}
            body="Every post is checked on the creator’s own account, including the tags you asked for. Likes and comments are recorded after 24 hours and 7 days, so your report writes itself." />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <SectionTitle eyebrow="The platform" title="Everything from first search to final payout" body="Explore each part in detail." />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCT.map(({ to, Icon, title, body }, index) => (
            <Reveal key={to} delay={(index % 3) * 70}>
              <Link to={to} className="brand-card group flex h-full flex-col p-6 transition-colors hover:border-[#3b82f6]/50">
                <span className="grid size-11 place-items-center rounded-xl bg-[#3b82f6]/15"><Icon className="size-5 text-[#93c5fd]" aria-hidden="true" /></span>
                <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                <p className="mt-1.5 flex-1 text-[15px] leading-relaxed text-[var(--muted)]">{body}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#93c5fd]">Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <SectionTitle eyebrow="Your way" title={<>Run it yourself, or <em className="brand-gradient-text">let us run it.</em></>} />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <Reveal className="brand-card p-7">
            <p className="text-xs font-bold uppercase tracking-[.16em] text-[var(--muted)]">Self-managed</p>
            <h3 className="mt-2 text-2xl font-semibold">You drive, we keep it honest</h3>
            <p className="mt-2 leading-relaxed text-[var(--muted)]">You handle communication, negotiation and draft approvals in the workspace. Dotfluence verifies posts and handles payments. First campaign free, then 7% on creator payouts plus a pass or plan.</p>
          </Reveal>
          <Reveal className="rounded-2xl border border-[#3b82f6]/40 bg-[radial-gradient(500px_260px_at_100%_0,#3b82f633,transparent),#0c0f16] p-7" delay={80}>
            <p className="text-xs font-bold uppercase tracking-[.16em] text-[#93c5fd]">Dotfluence Managed Service</p>
            <h3 className="mt-2 text-2xl font-semibold">Our team runs the campaign</h3>
            <p className="mt-2 leading-relaxed text-[var(--muted)]">We talk to creators, negotiate, approve drafts and chase deliverables for you. 17% on creator payouts, no pass needed. You can also hand a running campaign over to us.</p>
          </Reveal>
        </div>
      </section>

      <CtaBand audience="brand" title={<>Your first campaign is <em className="brand-gradient-text">on us.</em></>} body="No Dotfluence fee on your first self-managed campaign. Sign up, post a brief and see who applies." />
      <NextPage audience="brand" to="/brands/creator-lookup" label="Creator lookup" body="Check any Instagram creator before you hire them." />
      <div className="h-10" />
    </PageShell>
  );
};

export default BrandsHome;
