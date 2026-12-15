import { ArrowRight, BookUser, Contact, Filter, LayoutGrid, Lock, MapPin, MessageCircle, Plus, Search, ShieldAlert, SlidersHorizontal, Sparkles, TrendingUp, UsersRound } from "lucide-react";
import { CtaBand, FeatureGrid, FeatureList, Hero, NextPage, PageShell, Reveal, SectionTitle, Split, usePageMeta } from "@/components/site/Layout";
import { Sticker } from "@/components/site/Motion";
import { DiscoveryShot, RosterShot } from "@/components/site/BrandMockups";
import { platformLinks } from "@/lib/platformLinks";

const FILTERS = [
  { Icon: Search, title: "Search by name or niche", body: "Type a name, a handle or a topic like skincare or street food." },
  { Icon: Sparkles, title: "Filter by niche", body: "Beauty, fashion, food, fitness, tech, travel and more." },
  { Icon: MapPin, title: "Filter by city", body: "Find creators where your customers are, from metros to smaller towns." },
  { Icon: UsersRound, title: "Minimum followers", body: "Skip accounts too small for the brief." },
  { Icon: TrendingUp, title: "Minimum engagement", body: "Show only creators above 1%, 2%, 3% or 5% engagement." },
  { Icon: ShieldAlert, title: "Hide red flags", body: "One switch hides creators flagged for engagement too low for their size." },
];

const ROSTER = [
  { Icon: BookUser, title: "Import your spreadsheet", body: "Upload a CSV, match your columns to name, Instagram handle and phone, check the preview, done." },
  { Icon: SlidersHorizontal, title: "Filter in seconds", body: "Search by name or handle, and filter by follower range, niche, state and gender." },
  { Icon: Contact, title: "Saved rosters", body: "Save a filtered list by name, like ‘Mumbai beauty 10K–50K’, and open it again for the next launch." },
  { Icon: Plus, title: "Invite to a campaign", body: "Select creators and invite them to any active campaign together. They choose to accept." },
  { Icon: MessageCircle, title: "WhatsApp invites", body: "For creators not on Dotfluence yet: a ready-written message with their own join link, sent from your WhatsApp." },
  { Icon: Lock, title: "Encrypted before it’s saved", body: "Saved rosters are encrypted in your browser before they reach our servers." },
];

/** Influencer Discovery and the private creator roster. */
const BrandDiscovery = () => {
  usePageMeta("Influencer Discovery & creator roster | Dotfluence for brands", "Browse registered Instagram creators by niche, city, followers and engagement, see their business contacts, and keep your own creator roster instead of a Google Sheet.");
  return (
    <PageShell audience="brand">
      <Hero
        eyebrow="Influencer Discovery & roster"
        title={<>Find creators. <em className="brand-gradient-text">Keep them in one place.</em></>}
        body="Browse every creator registered on Dotfluence, filtered by niche, city, followers and engagement. Then bring the creators you already work with too: import your spreadsheet once and stop juggling Google Sheets."
        actions={<a href={platformLinks.brand.signup} className="brand-button">Start discovering <ArrowRight className="size-4" aria-hidden="true" /></a>}
        stickers={<><Sticker dark className="-top-4 right-4" rotate={5} delay={0}>3%+ engagement only</Sticker><Sticker dark className="-bottom-4 left-4" rotate={-4} delay={1.4}>No more Google Sheets</Sticker></>}
        visual={<DiscoveryShot />}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <SectionTitle eyebrow="Influencer Discovery" title={<>Every registered creator, <em className="brand-gradient-text">filtered your way.</em></>}
          body="Each creator in Discovery has joined Dotfluence, so they can apply, agree a fee and get paid through the platform. Creator and Business accounts show official Instagram numbers; personal accounts are marked. Switch between a card grid and a list." />
        <div className="mt-10 lg:mt-14"><FeatureList audience="brand" items={FILTERS} /></div>
      </section>

      <Split
        eyebrow="From search to campaign"
        title={<>Pick creators. <em className="brand-gradient-text">Bring them to your campaign.</em></>}
        body="Open a creator to see their numbers, niche and bio. Like them? Reach out through their business contact and share your campaign link, so they can apply in a minute."
        points={["Open each creator’s details and Instagram profile", "Reach them through their business email or phone", "Share your campaign link so they can apply"]}
        visual={<DiscoveryShot />}
      />

      <Split flip
        eyebrow="Business contacts"
        title={<>Reach creators <em className="brand-gradient-text">directly.</em></>}
        body="Creators can list a business email and phone for brand work. Subscribe to Discovery contacts to see all of them, or unlock a single creator when you only need one. Creators choose what they share and can remove it any time."
        points={["₹799 a month for every listed business contact", "Or unlock one creator from ₹99, priced by follower count", "Agencies share one Discovery plan across all client workspaces"]}
        visual={
          <Reveal className="force-dark brand-card w-full max-w-sm space-y-3 p-5">
            <p className="flex items-center gap-2 text-sm font-bold"><Lock className="size-4 text-[#93c5fd]" aria-hidden="true" />Business contacts</p>
            <div className="rounded-xl bg-white/[.04] p-3 text-xs"><p className="text-[var(--muted)]">Business email</p><p className="mt-0.5 font-bold">collabs@aanyacreates.in</p></div>
            <div className="rounded-xl bg-white/[.04] p-3 text-xs"><p className="text-[var(--muted)]">Business phone</p><p className="mt-0.5 font-bold">+91 98••• ••210</p></div>
            <p className="text-[11px] text-[var(--muted)]">Shared by the creator for brand enquiries. Shown only to verified brands and agencies with Discovery access.</p>
          </Reveal>
        }
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20" id="roster">
        <SectionTitle eyebrow="Creator roster" title={<>Your own creator list, <em className="brand-gradient-text">minus the spreadsheet.</em></>}
          body="Brands and agencies both get a private creator roster. Bring the creators you already know, organise them, and invite them to campaigns without copying rows between tabs." />
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:mt-14">
          <Reveal><RosterShot url="/company/roster" /></Reveal>
          <ul className="space-y-3">
            {["CSV import with column matching and a preview", "Name, Instagram handle and phone required. Email, followers, city, niche and more optional", "Find anyone in a list of hundreds in seconds"].map(point => (
              <li key={point} className="flex gap-3 text-[var(--muted)]"><Filter className="mt-1 size-4 shrink-0 text-[var(--accent-ink)]" aria-hidden="true" />{point}</li>
            ))}
          </ul>
        </div>
        <div className="mt-10 lg:mt-14"><FeatureGrid audience="brand" items={ROSTER} /></div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
        <Reveal className="brand-card flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:p-8">
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#3b82f6]/15"><LayoutGrid className="size-6 text-[var(--accent-ink)]" aria-hidden="true" /></span>
          <div className="min-w-0">
            <h2 className="text-xl font-semibold sm:text-2xl">Found someone who isn’t on Dotfluence?</h2>
            <p className="mt-1 text-[var(--muted)]">Check their real numbers with Creator lookup, then send them a ready-made invite to make a free portfolio.</p>
          </div>
        </Reveal>
      </section>

      <CtaBand audience="brand" title={<>Stop searching in <em className="brand-gradient-text">DMs and sheets.</em></>} body="Discovery and the creator roster are part of every brand and agency workspace." />
      <NextPage audience="brand" to="/brands/sourcing" label="Managed sourcing" body="No time to search? Our team builds the shortlist for you." />
      <div className="h-10" />
    </PageShell>
  );
};

export default BrandDiscovery;
