import { ArrowRight, Filter, Lock, MapPin, Search, ShieldAlert, Sparkles, TrendingUp, UsersRound } from "lucide-react";
import { CtaBand, FeatureList, Hero, PageShell, Reveal, SectionTitle, Split, usePageMeta } from "@/components/site/Layout";
import { Sticker } from "@/components/site/Motion";
import { DiscoveryShot, RosterShot } from "@/components/site/BrandMockups";
import { platformLinks } from "@/lib/platformLinks";

const FILTERS = [
  { Icon: Search, title: "Search by name or niche", body: "" },
  { Icon: Sparkles, title: "Filter by niche", body: "" },
  { Icon: MapPin, title: "Filter by city", body: "" },
  { Icon: UsersRound, title: "Minimum followers", body: "" },
  { Icon: TrendingUp, title: "Minimum engagement", body: "" },
  { Icon: ShieldAlert, title: "Hide red flags", body: "" },
];

/** Influencer Discovery and the private creator roster. */
const BrandDiscovery = () => {
  usePageMeta("Influencer Discovery & creator roster | Dotfluence for brands", "Browse registered Instagram creators by niche, city, followers and engagement, see their business contacts, and keep your own creator roster instead of a Google Sheet.");
  return (
    <PageShell audience="brand">
      <Hero
        eyebrow="Influencer Discovery & roster"
        title={<>Find creators. <em className="brand-gradient-text">Keep them in one place.</em></>}
        body="Browse every creator on Dotfluence by niche, city and engagement. Bring your own list too."
        actions={<a href={platformLinks.brand.signup} className="brand-button">Start discovering <ArrowRight className="size-4" aria-hidden="true" /></a>}
        stickers={<><Sticker dark className="-top-4 right-4" rotate={5} delay={0}>3%+ engagement only</Sticker><Sticker dark className="-bottom-4 left-4" rotate={-4} delay={1.4}>No more Google Sheets</Sticker></>}
        visual={<DiscoveryShot />}
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <SectionTitle eyebrow="Influencer Discovery" title={<>Every registered creator, <em className="brand-gradient-text">filtered your way.</em></>}
          body="Every creator here has official Instagram numbers." />
        <div className="mt-10"><FeatureList audience="brand" items={FILTERS} /></div>
      </section>

      <Split flip
        eyebrow="Business contacts"
        title={<>Reach creators <em className="brand-gradient-text">directly.</em></>}
        body="See the business email and phone creators choose to share."
        points={["₹799 a month for every contact", "Or unlock one creator from ₹99", "One plan for all agency clients"]}
        visual={
          <Reveal className="force-dark brand-card w-full max-w-sm space-y-3 p-5">
            <p className="flex items-center gap-2 text-sm font-bold"><Lock className="size-4 text-[#93c5fd]" aria-hidden="true" />Business contacts</p>
            <div className="rounded-xl bg-white/[.04] p-3 text-xs"><p className="text-[var(--muted)]">Business email</p><p className="mt-0.5 font-bold">collabs@aanyacreates.in</p></div>
            <div className="rounded-xl bg-white/[.04] p-3 text-xs"><p className="text-[var(--muted)]">Business phone</p><p className="mt-0.5 font-bold">+91 98••• ••210</p></div>
            <p className="text-[11px] text-[var(--muted)]">Shown only to verified brands.</p>
          </Reveal>
        }
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24" id="roster">
        <SectionTitle eyebrow="Creator roster" title={<>Your own creator list, <em className="brand-gradient-text">minus the spreadsheet.</em></>}
          body="A private list of the creators you already know." />
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
          <Reveal><RosterShot url="/company/roster" /></Reveal>
          <ul className="space-y-3">
            {["Import a CSV in a minute", "Find anyone in seconds", "Move them into campaigns"].map(point => (
              <li key={point} className="flex gap-3 text-[var(--muted)]"><Filter className="mt-1 size-4 shrink-0 text-[var(--accent-ink)]" aria-hidden="true" />{point}</li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand audience="brand" title={<>Stop searching in <em className="brand-gradient-text">DMs and sheets.</em></>} body="Included in every workspace." />
      <div className="h-10" />
    </PageShell>
  );
};

export default BrandDiscovery;
