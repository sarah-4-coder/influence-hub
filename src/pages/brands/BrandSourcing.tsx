import { ArrowRight, ClipboardList, IndianRupee, ListPlus, Receipt } from "lucide-react";
import { CtaBand, Hero, PageShell, Reveal, SectionTitle, Split, usePageMeta } from "@/components/site/Layout";
import { Sticker } from "@/components/site/Motion";
import { SourcingShot } from "@/components/site/BrandMockups";
import { platformLinks } from "@/lib/platformLinks";

const STEPS = [
  { title: "Send your brief", body: "Who, where, budget and when." },
  { title: "Get a quote", body: "Fee, shortlist size and date." },
  { title: "Pay and relax", body: "Track it until it’s delivered." },
  { title: "Add them in one click", body: "The whole list, into your campaign." },
];

/** Managed sourcing in detail. */
const BrandSourcing = () => {
  usePageMeta("Managed sourcing | Dotfluence for brands", "Send a brief and the Dotfluence team hand-picks a shortlist of Instagram creators that fit your audience, budget and dates.");
  return (
    <PageShell audience="brand">
      <Hero
        eyebrow="Managed sourcing"
        title={<>Tell us who you need. <em className="brand-gradient-text">We’ll find them.</em></>}
        body="Share your audience, budget and dates. Our team hand-picks creators who fit, with a note on each."
        actions={<a href={platformLinks.brand.signup} className="brand-button">Request a shortlist <ArrowRight className="size-4" aria-hidden="true" /></a>}
        stickers={<><Sticker dark className="-top-4 left-6" rotate={-5} delay={0}>Hand-picked for you</Sticker><Sticker dark className="-bottom-4 right-4" rotate={4} delay={1.2}>1 click to add all</Sticker></>}
        visual={<SourcingShot />}
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <SectionTitle eyebrow="How it works" title={<>Brief in. <em className="brand-gradient-text">Shortlist out.</em></>} />
        <ol className="swipe-row mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ title, body }, index) => (
            <Reveal as="li" key={title} delay={index * 70} className="brand-card p-6">
              <span className="grid size-10 place-items-center rounded-full bg-[#3b82f6] font-outfit text-lg font-semibold">{index + 1}</span>
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--muted)]">{body}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <Split
        eyebrow="What you get"
        title={<>Not a list of handles. <em className="brand-gradient-text">A reasoned shortlist.</em></>}
        body="Registered creators with real numbers and a note from our team."
        points={["A fit note for every creator", "Delivered on the quoted date", "Add them all in one click"]}
        visual={
          <Reveal className="brand-card space-y-4 p-6">
            {[[ClipboardList, "Brief received", "We read your brief."], [Receipt, "Quote ready", "Fee, size and date."], [IndianRupee, "Payment verified", "Our team starts."], [ListPlus, "Shortlist delivered", "Ready to add."]].map(([Icon, title, body], index) => {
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

      <CtaBand audience="brand" title={<>Your next shortlist, <em className="brand-gradient-text">done for you.</em></>} body="Send a brief, get a quote." />
      <div className="h-10" />
    </PageShell>
  );
};

export default BrandSourcing;
