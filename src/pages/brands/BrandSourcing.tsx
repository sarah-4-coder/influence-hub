import { ArrowRight, CalendarDays, ClipboardList, FileText, IndianRupee, ListPlus, MapPin, Receipt, Target, Users } from "lucide-react";
import { CtaBand, FeatureGrid, Hero, NextPage, PageShell, Reveal, SectionTitle, Split, usePageMeta } from "@/components/site/Layout";
import { Sticker } from "@/components/site/Motion";
import { SourcingShot } from "@/components/site/BrandMockups";
import { platformLinks } from "@/lib/platformLinks";

const STEPS = [
  { title: "Send your brief", body: "Campaign name, niche, location or language, creator budget, how many creators (up to 50), when you need them and what they’ll make." },
  { title: "Get a quote", body: "We reply with a sourcing fee, the shortlist size and a delivery date. Creator fees stay separate and are agreed with each creator." },
  { title: "Pay and relax", body: "Pay the sourcing fee online. You can watch the request move from ‘Brief received’ to ‘Shortlist delivered’." },
  { title: "Add them in one click", body: "Your shortlist arrives with a fit note for every creator. Add the whole list to your campaign at once." },
];

const BRIEF = [
  { Icon: Target, title: "Niche or category", body: "Beauty, food, fitness, finance, tech, parenting: whatever your audience follows." },
  { Icon: MapPin, title: "Location or language", body: "One city? One language? Smaller towns? Tell us and we filter for it." },
  { Icon: IndianRupee, title: "Creator budget", body: "What you plan to pay each creator, so we only pick people who fit it." },
  { Icon: Users, title: "Number of creators", body: "From 1 to 50 creators in a single request." },
  { Icon: CalendarDays, title: "Needed by", body: "The date you need the shortlist, so it lines up with your launch." },
  { Icon: FileText, title: "Brief and deliverables", body: "Reels, Stories, posts, do’s and don’ts: up to 2,500 characters." },
];

/** Managed sourcing in detail. */
const BrandSourcing = () => {
  usePageMeta("Managed sourcing | Dotfluence for brands", "Send a brief and the Dotfluence team hand-picks a shortlist of Instagram creators that fit your audience, budget and dates.");
  return (
    <PageShell audience="brand">
      <Hero
        eyebrow="Managed sourcing"
        title={<>Tell us who you need. <em className="brand-gradient-text">We’ll find them.</em></>}
        body="Skip weeks of scrolling and DMs. Share your audience, budget and timeline, and the Dotfluence team hand-picks a shortlist of registered creators who fit, with a note on why each one works for you."
        actions={<a href={platformLinks.brand.signup} className="brand-button">Request a shortlist <ArrowRight className="size-4" aria-hidden="true" /></a>}
        stickers={<><Sticker dark className="-top-4 left-6" rotate={-5} delay={0}>Hand-picked for you</Sticker><Sticker dark className="-bottom-4 right-4" rotate={4} delay={1.2}>1 click to add all</Sticker></>}
        visual={<SourcingShot />}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <SectionTitle eyebrow="How it works" title={<>Brief in. <em className="brand-gradient-text">Shortlist out.</em></>} />
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:mt-14 lg:gap-6">
          {STEPS.map(({ title, body }, index) => (
            <Reveal as="li" key={title} delay={index * 70} className="brand-card p-6">
              <span className="grid size-10 place-items-center rounded-full bg-[#3b82f6] font-outfit text-lg font-semibold">{index + 1}</span>
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--muted)]">{body}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <SectionTitle eyebrow="Your brief" title="Six answers. That’s all we need." />
        <div className="mt-10 lg:mt-14"><FeatureGrid audience="brand" items={BRIEF} /></div>
      </section>

      <Split
        eyebrow="What you get"
        title={<>Not a list of handles. <em className="brand-gradient-text">A reasoned shortlist.</em></>}
        body="Every creator on your shortlist is registered on Dotfluence, with official Instagram numbers and a note on fit and availability from our team. One click adds them all to your campaign, ready to brief."
        points={["Registered creators only, so they can apply, sign off and get paid through Dotfluence", "A ‘fit and availability’ note for every creator", "Delivered by the date in your quote", "Add the whole shortlist to an active campaign at once"]}
        visual={
          <Reveal className="brand-card space-y-4 p-6">
            {[[ClipboardList, "Brief received", "We read your brief and audience."], [Receipt, "Quote ready", "Sourcing fee, shortlist size and delivery date."], [IndianRupee, "Payment verified", "Your request moves to our sourcing team."], [ListPlus, "Shortlist delivered", "Creators with notes, ready to add."]].map(([Icon, title, body], index) => {
              const I = Icon as typeof ClipboardList;
              return (
                <div key={title as string} className="flex gap-4">
                  <div className="flex flex-col items-center"><span className="grid size-10 place-items-center rounded-xl bg-[#3b82f6]/15"><I className="size-5 text-[var(--accent-ink)]" aria-hidden="true" /></span>{index < 3 && <span className="mt-1 w-px flex-1 bg-[#3b82f6]/30" />}</div>
                  <div className="pb-2"><p className="font-semibold">{title as string}</p><p className="text-sm text-[var(--muted)]">{body as string}</p></div>
                </div>
              );
            })}
          </Reveal>
        }
      />

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
        <Reveal className="brand-card p-6 sm:p-8">
          <h2 className="text-xl font-semibold sm:text-2xl">For agencies too</h2>
          <p className="mt-2 max-w-3xl leading-relaxed text-[var(--muted)]">Send Dotfluence a client brief from your agency dashboard and get a tailored shortlist for that client’s workspace. Sourcing on demand, without growing your team.</p>
        </Reveal>
      </section>

      <CtaBand audience="brand" title={<>Your next shortlist, <em className="brand-gradient-text">done for you.</em></>} body="Sign up, send a brief and get a quote from our team." />
      <NextPage audience="brand" to="/brands/campaigns" label="Campaigns & CRM" body="From applications to verified posts, on one board." />
      <div className="h-10" />
    </PageShell>
  );
};

export default BrandSourcing;
