import { Activity, ArrowRight, BookUser, Building2, ClipboardList, Compass, FileDown, Inbox, KanbanSquare, LayoutGrid, Lock, MessageCircle, Repeat2, Search, SlidersHorizontal, UsersRound, Wallet } from "lucide-react";
import { CtaBand, FeatureGrid, FeatureList, Hero, NextPage, PageShell, Reveal, SectionTitle, Split, usePageMeta } from "@/components/site/Layout";
import { ScrollStory, Sticker } from "@/components/site/Motion";
import { BoardShot, PaymentsShot, RosterShot, WorkspacesShot } from "@/components/site/BrandMockups";
import { platformLinks } from "@/lib/platformLinks";

const WORKSPACES = [
  { Icon: Building2, title: "A workspace per client", body: "Each client brand gets its own workspace: campaigns, creators, approvals and money kept apart." },
  { Icon: Repeat2, title: "Switch in one tap", body: "Jump between clients from the navbar. One login covers all of them." },
  { Icon: Inbox, title: "One inbox for every application", body: "Review creator applications across all your clients’ campaigns from one Activity feed." },
  { Icon: Activity, title: "Live activity feed", body: "Recent status changes across every client in one feed: who applied, who was approved, who posted." },
  { Icon: FileDown, title: "Export the CRM", body: "Download applications across all clients as a CSV for reports and client calls." },
  { Icon: KanbanSquare, title: "Campaign portfolio", body: "Every campaign across every client, searchable by campaign or client, with an ‘Open workspace’ shortcut." },
];

const ROSTER = [
  { Icon: BookUser, title: "Import your spreadsheet", body: "Upload a CSV, map your columns to name, Instagram handle and phone, preview, and you’re done." },
  { Icon: SlidersHorizontal, title: "Filter in seconds", body: "Search by name or handle, and filter by followers, niche, state and gender." },
  { Icon: UsersRound, title: "Saved rosters", body: "Save filtered lists by name, like ‘Mumbai beauty 10K–50K’, and reuse them for the next client." },
  { Icon: MessageCircle, title: "WhatsApp invites", body: "For creators not on Dotfluence yet: a ready-written message with their own join link, sent from your WhatsApp." },
];

const MORE = [
  { Icon: Compass, title: "Influencer Discovery", body: "Browse registered creators by niche, city, followers and engagement, then share a client’s campaign link with the right ones." },
  { Icon: Lock, title: "Encrypted rosters", body: "Saved rosters are encrypted in your browser before they reach our servers." },
  { Icon: Search, title: "Creator lookup for every client", body: "Vet any creator’s real numbers before you pitch them to a client." },
  { Icon: ClipboardList, title: "Sourcing on demand", body: "Send Dotfluence a client brief and get a tailored shortlist, without hiring." },
  { Icon: Wallet, title: "Client finance, separated", body: "A finance view per client: funding, payouts and fees, ready for your invoice to them." },
  { Icon: LayoutGrid, title: "One plan, all clients", body: "Your agency pass or monthly plan covers every client workspace. Discovery access is shared too." },
];

/** Agencies: many client workspaces under one login. */
const Agencies = () => {
  usePageMeta("For agencies | Dotfluence", "Run Instagram campaigns for every client from one login: a workspace per client, a shared creator roster, one application inbox and one plan.");
  return (
    <PageShell audience="brand">
      <Hero
        eyebrow="For agencies"
        title={<>Every client. Every campaign. <em className="brand-gradient-text">One login.</em></>}
        body="Dotfluence gives your agency a separate workspace for each client brand, a creator roster you bring once and use everywhere, and one inbox for every application. Your team stops living in WhatsApp groups and spreadsheets."
        actions={<>
          <a href={platformLinks.agency.signup} className="brand-button">Start as an agency <ArrowRight className="size-4" aria-hidden="true" /></a>
          <a href={platformLinks.agency.login} className="brand-ghost !min-h-12">Agency log in</a>
        </>}
        stickers={<><Sticker dark className="-top-4 right-6" rotate={5} delay={0}>4 clients · 1 login</Sticker><Sticker dark className="-bottom-4 left-4" rotate={-4} delay={1.3}>Switch in one tap</Sticker></>}
        visual={<WorkspacesShot />}
      />

      <ScrollStory tone="brand"
        heading={<SectionTitle eyebrow="A day at your agency" title={<>Ten clients, <em className="brand-gradient-text">one calm dashboard.</em></>} />}
        steps={[
          { eyebrow: "Clients", title: "A workspace for every client", body: "Add each client brand once. Their campaigns, creators and money stay separate, under your one login.", visual: <WorkspacesShot /> },
          { eyebrow: "Creators", title: "Bring your creator list", body: "Import your spreadsheet, match the columns and your roster is ready for any client.", visual: <RosterShot /> },
          { eyebrow: "Campaigns", title: "Run every campaign on a board", body: "Applications from all clients in one inbox. Shortlist, negotiate and approve in one place.", visual: <BoardShot /> },
          { eyebrow: "Money", title: "Pay creators, keep records per client", body: "One checkout per campaign, every payout logged, and a finance view for each client.", visual: <PaymentsShot /> },
        ]} />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <SectionTitle eyebrow="Multiple workspaces" title={<>Run ten clients <em className="brand-gradient-text">like you run one.</em></>}
          body="Your agency overview shows applications to review, client workspaces, active campaigns and totals, all at a glance." />
        <div className="mt-10 lg:mt-14"><FeatureGrid audience="brand" columns={4} items={WORKSPACES} /></div>
      </section>

      <Split
        eyebrow="Creator roster"
        title={<>Your creators are your asset. <em className="brand-gradient-text">Bring them with you.</em></>}
        body="Import the creator list you’ve built over the years from a spreadsheet. Organise it, filter it and invite creators to any client’s campaign in a few clicks."
        points={["CSV import with column mapping and a preview", "Name, Instagram handle and phone required. Email, followers, city, niche and more optional", "Invite creators to any client campaign"]}
        visual={<RosterShot />}
      />

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:pb-24">
        <FeatureGrid audience="brand" columns={4} items={ROSTER} />
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <SectionTitle eyebrow="Also for agencies" title="The rest of your toolkit" />
        <div className="mt-10 lg:mt-14"><FeatureList audience="brand" items={MORE} /></div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
        <Reveal className="grid gap-6 rounded-2xl border border-[#3b82f6]/30 bg-[radial-gradient(600px_300px_at_0_0,#3b82f633,transparent),var(--surface)] p-6 sm:p-10 md:grid-cols-[1.2fr_1fr] md:items-center">
          <div>
            <p className="eyebrow">Agency pricing</p>
            <h2 className="mt-3 text-[clamp(1.7rem,4vw,2.5rem)] font-semibold leading-tight">One plan covers <em className="brand-gradient-text">all your clients.</em></h2>
            <p className="mt-3 text-[var(--muted)]">Your first self-managed campaign is free, shared across your clients. After that, pick a pass or a monthly plan.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[["₹1,499", "Campaign pass", "One campaign, any client"], ["₹4,999", "Per month", "Publish across clients all month"]].map(([price, name, note]) => (
              <div key={name} className="rounded-xl border border-[var(--line)] bg-[var(--soft)] p-5"><p className="font-outfit text-3xl font-semibold">{price}</p><p className="mt-1 font-bold">{name}</p><p className="text-sm text-[var(--muted)]">{note}</p></div>
            ))}
          </div>
        </Reveal>
      </section>

      <CtaBand audience="brand" title={<>Give every client <em className="brand-gradient-text">a better campaign.</em></>} body="Set up your agency, add your first client workspace and import your roster in minutes." />
      <NextPage audience="brand" to="/pricing" label="Pricing" body="Everything brands and agencies pay, in one table." />
      <div className="h-10" />
    </PageShell>
  );
};

export default Agencies;
