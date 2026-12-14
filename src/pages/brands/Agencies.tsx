import { ArrowRight } from "lucide-react";
import { CtaBand, Hero, PageShell, Reveal, SectionTitle, Split, usePageMeta } from "@/components/site/Layout";
import { ScrollStory, Sticker } from "@/components/site/Motion";
import { BoardShot, PaymentsShot, RosterShot, WorkspacesShot } from "@/components/site/BrandMockups";
import { platformLinks } from "@/lib/platformLinks";

/** Agencies: many client workspaces under one login. */
const Agencies = () => {
  usePageMeta("For agencies | Dotfluence", "Run Instagram campaigns for every client from one login: a workspace per client, a shared creator roster, one application inbox and one plan.");
  return (
    <PageShell audience="brand">
      <Hero
        eyebrow="For agencies"
        title={<>Every client. Every campaign. <em className="brand-gradient-text">One login.</em></>}
        body="A workspace per client, your creator list in one place, and one inbox for every application."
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
          { eyebrow: "Clients", title: "A workspace for every client", body: "Kept apart, under one login.", visual: <WorkspacesShot /> },
          { eyebrow: "Creators", title: "Bring your creator list", body: "Import once, use for any client.", visual: <RosterShot /> },
          { eyebrow: "Campaigns", title: "Run every campaign on a board", body: "Every application in one inbox.", visual: <BoardShot /> },
          { eyebrow: "Money", title: "Pay creators, keep records per client", body: "Every payout logged, per client.", visual: <PaymentsShot /> },
        ]} />

      <Split
        eyebrow="Creator roster"
        title={<>Your creators are your asset. <em className="brand-gradient-text">Bring them with you.</em></>}
        body="Import the list you’ve built over the years. Use it for any client."
        points={["Import a CSV in a minute", "Filter and save lists", "Add creators to any client campaign"]}
        visual={<RosterShot />}
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <Reveal className="grid gap-6 rounded-2xl border border-[#3b82f6]/30 bg-[radial-gradient(600px_300px_at_0_0,#3b82f633,transparent),var(--surface)] p-6 sm:p-10 md:grid-cols-[1.2fr_1fr] md:items-center">
          <div>
            <p className="eyebrow">Agency pricing</p>
            <h2 className="mt-3 text-[clamp(1.7rem,4vw,2.5rem)] font-semibold leading-tight">One plan covers <em className="brand-gradient-text">all your clients.</em></h2>
            <p className="mt-3 text-[var(--muted)]">First campaign free. Then a pass or a monthly plan.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[["₹1,499", "Campaign pass", "One campaign, any client"], ["₹4,999", "Per month", "Publish across clients all month"]].map(([price, name, note]) => (
              <div key={name} className="rounded-xl border border-[var(--line)] bg-[var(--soft)] p-5"><p className="font-outfit text-3xl font-semibold">{price}</p><p className="mt-1 font-bold">{name}</p><p className="text-sm text-[var(--muted)]">{note}</p></div>
            ))}
          </div>
        </Reveal>
      </section>

      <CtaBand audience="brand" title={<>Give every client <em className="brand-gradient-text">a better campaign.</em></>} body="Set up your agency in minutes." />
      <div className="h-10" />
    </PageShell>
  );
};

export default Agencies;
