import { ArrowRight, BadgeCheck, Building2, ClipboardList, Compass, Contact, FileSpreadsheet, IndianRupee, KanbanSquare, SearchCheck, ShieldAlert, UserRoundSearch, Wallet } from "lucide-react";
import { Link } from "react-router-dom";
import { CtaBand, Hero, NextPage, PageShell, Reveal, SectionTitle, usePageMeta } from "@/components/site/Layout";
import { ScrollStory, Sticker } from "@/components/site/Motion";
import { BoardShot, LookupShot, PaymentsShot, VerifyShot } from "@/components/site/BrandMockups";
import { platformLinks } from "@/lib/platformLinks";

const PROBLEMS = [
  ["You can’t trust the numbers", "Insights arrive as screenshots. Bought followers look the same as real ones until the campaign flops."],
  ["Finding creators eats weeks", "Scrolling hashtags, DMing hundreds, and tracking it all in a Google Sheet nobody updates."],
  ["Nobody checks the post", "Wrong caption, missing #ad, deleted after a day. You find out when the client does."],
  ["Payments are a mess", "Paying 40 creators one by one, no ledger, no proof, and a finance team asking questions."],
];

const PRODUCT = [
  { to: "/brands/creator-lookup", Icon: UserRoundSearch, title: "Creator lookup", body: "Check any Instagram creator’s real followers, engagement and recent posts before you pay them, even if they’re not on Dotfluence." },
  { to: "/brands/discovery", Icon: Compass, title: "Influencer Discovery", body: "Browse registered creators by niche, city, followers and engagement, then contact the right ones and share your campaign link." },
  { to: "/brands/discovery", Icon: Contact, title: "Creator roster", body: "Your own creator list, imported from a spreadsheet once. Filter it, save lists and invite creators to campaigns." },
  { to: "/brands/sourcing", Icon: ClipboardList, title: "Managed sourcing", body: "Send a brief. Our team hand-picks a shortlist of creators that fit your audience, budget and dates." },
  { to: "/brands/campaigns", Icon: KanbanSquare, title: "Campaigns & CRM", body: "Post a campaign, review applicants on a board, negotiate, and approve each post once it’s live." },
  { to: "/brands/payments", Icon: Wallet, title: "Payments & ledger", body: "Pay every creator in one checkout after the campaign. Every rupee logged, exportable to CSV." },
  { to: "/agencies", Icon: Building2, title: "Built for agencies", body: "A workspace for every client, one login, one plan and one inbox for every application." },
  { to: "/pricing", Icon: IndianRupee, title: "Simple pricing", body: "Your first campaign is free. Then a ₹999 pass or a monthly plan, plus a small fee on creator payouts." },
];

const PROOF = [
  { Icon: SearchCheck, value: "Official", label: "Instagram API numbers, never screenshots" },
  { Icon: BadgeCheck, value: "Live posts", label: "checked on the creator’s own account" },
  { Icon: ShieldAlert, value: "Red flag", label: "warning for engagement too low for the follower count" },
  { Icon: FileSpreadsheet, value: "1 ledger", label: "for every campaign payment and fee, with CSV export" },
];

/** Brands and agencies overview. */
const BrandsHome = () => {
  usePageMeta("For brands & agencies | Dotfluence", "Find real Instagram creators, run campaigns in one workspace, get posts verified and pay creators after the campaign. Your first campaign is free.");
  return (
    <PageShell audience="brand">
      <Hero
        eyebrow="For brands & agencies"
        title={<>Find real creators. <em className="brand-gradient-text">Pay for real results.</em></>}
        body="Check any creator’s real numbers, run your whole campaign in one place, and pay only after we’ve checked the posts are live. Your first campaign is free."
        actions={<>
          <a href={platformLinks.brand.signup} className="brand-button">Start free <ArrowRight className="size-4" aria-hidden="true" /></a>
          <Link to="/agencies" className="brand-ghost !min-h-12">I run an agency</Link>
        </>}
        stickers={<><Sticker dark className="-top-4 left-4" rotate={-5} delay={0}>✓ Post verified</Sticker><Sticker dark className="-bottom-4 right-6" rotate={4} delay={1.4}>⚠ Red flags shown</Sticker></>}
        visual={<BoardShot />}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <SectionTitle eyebrow="Why it’s hard today" title={<>Influencer marketing shouldn’t feel like <em className="brand-gradient-text">a gamble.</em></>} />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:gap-6">
          {PROBLEMS.map(([title, body], index) => (
            <Reveal key={title} delay={index * 60} className="brand-card flex gap-4 p-6">
              <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-red-500/15 text-sm font-black text-red-300">✕</span>
              <div><h3 className="text-lg font-semibold">{title}</h3><p className="mt-1 text-[15px] leading-relaxed text-[var(--muted)]">{body}</p></div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <Reveal className="grid gap-px overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
          {PROOF.map(({ Icon, value, label }) => (
            <div key={label} className="bg-[var(--surface)] p-6">
              <Icon className="size-5 text-[var(--accent-ink)]" aria-hidden="true" />
              <p className="mt-3 font-outfit text-2xl font-semibold">{value}</p>
              <p className="mt-1 text-sm text-[var(--muted)]">{label}</p>
            </div>
          ))}
        </Reveal>
      </section>

      <ScrollStory tone="brand"
        heading={<SectionTitle eyebrow="How it works" title={<>From first search to <em className="brand-gradient-text">final payout.</em></>} />}
        steps={[
          { eyebrow: "Before you spend anything", title: "See the real numbers, and the red flags", body: "Followers, engagement, likes, comments and recent posts from Instagram’s official API. If engagement is too low for the follower count, we warn you.", visual: <LookupShot warning /> },
          { eyebrow: "While it runs", title: "Every creator on one board", body: "Shortlist, negotiate and approve content in one place. No spreadsheets, no group chats.", visual: <BoardShot /> },
          { eyebrow: "After the post goes live", title: "Pay for what was actually posted", body: "We check posts and Reels on the creator’s own account, tags included, and record likes and comments after 24 hours and 7 days.", visual: <div className="flex justify-center"><VerifyShot /></div> },
          { eyebrow: "At the end", title: "One payment for every creator", body: "Pay the whole campaign in one checkout by your deadline. We pay each creator and log every amount.", visual: <PaymentsShot /> },
        ]} />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <SectionTitle eyebrow="The platform" title="Everything from first search to final payout" body="Explore each part in detail." />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:mt-14 lg:gap-6">
          {PRODUCT.map(({ to, Icon, title, body }, index) => (
            <Reveal key={title} delay={(index % 4) * 60}>
              <Link to={to} className="brand-card group flex h-full flex-col p-6 transition-colors hover:border-[#3b82f6]/50">
                <span className="grid size-11 place-items-center rounded-xl bg-[#3b82f6]/15"><Icon className="size-5 text-[var(--accent-ink)]" aria-hidden="true" /></span>
                <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                <p className="mt-1.5 flex-1 text-[15px] leading-relaxed text-[var(--muted)]">{body}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[var(--accent-ink)]">Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <SectionTitle eyebrow="Your way" title={<>Run it yourself, or <em className="brand-gradient-text">let us run it.</em></>} />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-14 lg:gap-6">
          <Reveal className="brand-card p-7">
            <p className="text-xs font-bold uppercase tracking-[.16em] text-[var(--muted)]">Self-managed</p>
            <h3 className="mt-2 text-2xl font-semibold">You drive, we keep it honest</h3>
            <p className="mt-2 leading-relaxed text-[var(--muted)]">You handle communication, negotiation and content approvals in the workspace. Dotfluence verifies posts and handles payments. First campaign free, then 7% on creator payouts plus a pass or plan.</p>
          </Reveal>
          <Reveal className="rounded-2xl border border-[#3b82f6]/40 bg-[radial-gradient(500px_260px_at_100%_0,#3b82f633,transparent),var(--surface)] p-7" delay={80}>
            <p className="text-xs font-bold uppercase tracking-[.16em] text-[var(--accent-ink)]">Dotfluence Managed Service</p>
            <h3 className="mt-2 text-2xl font-semibold">Our team runs the campaign</h3>
            <p className="mt-2 leading-relaxed text-[var(--muted)]">We talk to creators, negotiate, approve content and chase deliverables for you. 17% on creator payouts, no pass needed. You can also hand a running campaign over to us.</p>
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
