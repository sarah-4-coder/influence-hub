import { ArrowDown, ArrowRight, BadgeCheck, Building2, CheckCircle2, FileCheck2, Handshake, IndianRupee, Megaphone, SearchCheck, ShieldCheck, Sparkles, Wallet } from "lucide-react";
import type { ElementType } from "react";
import { Link } from "react-router-dom";
import { PageShell, Reveal, SectionTitle, usePageMeta } from "@/components/site/Layout";
import { CampaignsPhone } from "@/components/site/CreatorMockups";
import { BoardShot } from "@/components/site/BrandMockups";

/** What goes wrong today, in the words people actually use. */
const CHATS = [
  { side: "creator", text: "Hi sir, payment kab tak aayega? It’s been 70 days 🙏", meta: "Creator → brand · seen, no reply" },
  { side: "brand", text: "Bhai insights ka screenshot bhejo, and rate card bhi", meta: "Brand → creator" },
  { side: "creator", text: "Sir caption change karna hai? Post already live hai…", meta: "Creator → brand" },
  { side: "brand", text: "Post kab jayega? Launch kal hai 😬", meta: "Brand → creator · no reply" },
];

const PAINS = [
  {
    who: "If you’re a creator",
    items: [
      ["Paid in 90 days. Or never.", "You post, the brand goes quiet, and you spend weeks chasing your money on WhatsApp."],
      ["Fees haggled in DMs", "Nothing is written down, so the brief keeps changing after the price is fixed."],
      ["Talent with no shop window", "Your rate card is a screenshot, and brands can’t see what you’re really worth."],
    ],
  },
  {
    who: "If you’re a brand or agency",
    items: [
      ["Bought followers, edited screenshots", "Insights arrive as images anyone can edit. You pay for reach that isn’t there."],
      ["Posts late, wrong or missing", "Nobody checks the caption, the tags, or whether the Reel ever went live."],
      ["50 chats, 3 sheets, 0 proof", "Briefs, fees, approvals and payments scattered across tools, and nothing to show the client at the end."],
    ],
  },
];

const FLOW = [
  { Icon: Megaphone, who: "Brand", title: "Posts a campaign", body: "Brief, deliverables, budget and the date creators get paid, fixed before anyone applies." },
  { Icon: Handshake, who: "Creator", title: "Applies and agrees a fee", body: "Creators with official Instagram numbers apply. Every fee is agreed in writing, in one place." },
  { Icon: FileCheck2, who: "Dotfluence", title: "Checks the content", body: "The brand approves the draft. Then we check the live post on the creator’s Instagram, caption and tags included." },
  { Icon: Wallet, who: "Dotfluence", title: "Moves the money", body: "The brand pays through Dotfluence by the deadline. The creator gets 100% of the agreed fee to UPI or bank." },
];

const PROMISES = [
  { value: "₹0", label: "for creators, always. They keep 100% of the agreed fee." },
  { value: "1st", label: "campaign free for every brand and agency." },
  { value: "0", label: "screenshots. Numbers come from Instagram’s official API." },
  { value: "1", label: "workspace for sourcing, content, payments and reports." },
];

function Perks({ items, iconClass }: { items: [ElementType, string][]; iconClass: string }) {
  return (
    <ul className="relative mt-6 grid gap-2.5 text-[15px] font-semibold sm:grid-cols-2">
      {items.map(([Icon, label]) => <li key={label} className="flex items-center gap-2"><Icon className={`size-4 shrink-0 ${iconClass}`} aria-hidden="true" />{label}</li>)}
    </ul>
  );
}

/** Home: what Dotfluence is and the pain it fixes, then "who are you here as?". */
const Welcome = () => {
  usePageMeta("Dotfluence | Instagram campaigns where everyone gets what was promised",
    "Dotfluence is India’s Instagram campaign platform: real creator numbers from Instagram’s API, posts checked before payment, and creators paid on the date that was promised.");
  return (
    <PageShell audience="home">
      {/* 1. What Dotfluence is */}
      <section className="relative mx-auto max-w-6xl px-4 pb-12 pt-10 text-center sm:px-6 sm:pt-20">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-bold text-white/80 sm:text-sm">
            <span className="size-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" aria-hidden="true" /> India’s Instagram campaign platform
          </span>
          <h1 className="mx-auto mt-6 max-w-5xl text-[clamp(2.5rem,7.4vw,5.6rem)] font-extrabold leading-[0.98]">
            Influencer marketing, <br className="hidden sm:block" />minus the <em className="creator-gradient-text">chasing.</em>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-xl">
            Dotfluence is where Indian brands, agencies and Instagram creators run campaigns properly. Real numbers from Instagram, every post checked, and every creator paid on the date that was promised.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="#choose" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-white px-6 font-extrabold text-[#09070d] hover:bg-white/90 sm:w-auto">Get started <ArrowRight className="size-4" aria-hidden="true" /></a>
            <a href="#problem" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl border border-white/15 px-6 font-bold hover:bg-white/5 sm:w-auto">Why we built it <ArrowDown className="size-4" aria-hidden="true" /></a>
          </div>
        </Reveal>

        <Reveal className="relative mx-auto mt-14 grid max-w-5xl items-end gap-6 text-left md:grid-cols-[1fr_300px]" delay={120}>
          <div aria-hidden="true" className="absolute inset-x-10 -top-6 h-40 rounded-full bg-[linear-gradient(90deg,#f9a03f,#ee2a7b,#8134af,#3b82f6)] opacity-25 blur-3xl" />
          <BoardShot className="relative hidden md:block" />
          <CampaignsPhone className="relative" />
        </Reveal>
      </section>

      {/* 2. The real pain */}
      <section id="problem" className="scroll-mt-20 border-y border-white/5 bg-white/[.02] py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <SectionTitle eyebrow="The problem" title={<>Today, a brand deal is a <em className="creator-gradient-text">WhatsApp thread</em> and a prayer.</>}
            body="Most influencer deals in India still run on DMs, screenshots and trust. Creators wait months to get paid. Brands can’t tell real reach from bought followers. Nobody checks the post. Everyone loses." />
          <Reveal className="space-y-3" delay={100}>
            {CHATS.map((chat, index) => (
              <div key={index} className={`flex ${chat.side === "creator" ? "justify-start" : "justify-end"}`}>
                <div className={`max-w-[88%] rounded-3xl px-4 py-3 ${chat.side === "creator" ? "rounded-bl-md bg-[#1f6f5c]/40 ring-1 ring-[#34d399]/20" : "rounded-br-md bg-white/[.07] ring-1 ring-white/10"}`}>
                  <p className="text-[15px] font-semibold leading-snug">{chat.text}</p>
                  <p className="mt-1 text-[11px] text-white/45">{chat.meta}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>

        <div className="mx-auto mt-14 grid max-w-6xl gap-4 px-4 sm:px-6 md:grid-cols-2">
          {PAINS.map((group, groupIndex) => (
            <Reveal key={group.who} className="pain-card" delay={groupIndex * 80}>
              <p className="eyebrow">{group.who}</p>
              <ul className="mt-4 divide-y divide-white/5">
                {group.items.map(([title, body]) => (
                  <li key={title} className="flex gap-3 py-4 first:pt-1 last:pb-0">
                    <span aria-hidden="true" className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-[#ef4444]/15 text-xs font-black text-[#fca5a5]">✕</span>
                    <span><span className="block font-bold">{title}</span><span className="block text-[15px] leading-relaxed text-[var(--muted)]">{body}</span></span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. How Dotfluence fixes it */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionTitle eyebrow="The fix" title={<>One platform in the middle, <em className="creator-gradient-text">holding both sides to the deal.</em></>}
          body="Dotfluence sits in every campaign. We verify the numbers before, check the content during, and move the money after." />
        <ol className="relative mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FLOW.map(({ Icon, who, title, body }, index) => (
            <Reveal as="li" key={title} delay={index * 80} className="pain-card relative">
              <div className="flex items-center justify-between">
                <span className="creator-gradient-text font-display text-4xl font-extrabold">0{index + 1}</span>
                <span className="grid size-10 place-items-center rounded-xl bg-white/5"><Icon className="size-5 text-white/80" aria-hidden="true" /></span>
              </div>
              <p className="mt-4 text-[11px] font-extrabold uppercase tracking-[.16em] text-[var(--muted)]">{who}</p>
              <h3 className="mt-1 text-xl font-bold">{title}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--muted)]">{body}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {PROMISES.map(promise => (
            <div key={promise.label} className="bg-[#0d0b12] p-6">
              <p className="creator-gradient-text font-display text-5xl font-extrabold">{promise.value}</p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{promise.label}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* 4. Who are you? */}
      <section id="choose" className="mx-auto max-w-6xl scroll-mt-20 px-4 pb-20 sm:px-6">
        <SectionTitle center eyebrow="Your turn" title={<>So, who are you <em className="creator-gradient-text">here as?</em></>}
          body="Pick your side. We’ll show you exactly what Dotfluence does for you." />
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <Reveal>
            <Link to="/creators" className="group relative flex h-full flex-col overflow-hidden rounded-[32px] bg-[#faf6f2] p-6 text-[#1c1424] transition-transform hover:-translate-y-1 sm:p-9">
              <div aria-hidden="true" className="absolute -right-20 -top-20 size-64 rounded-full bg-[linear-gradient(45deg,#f9a03f,#ee2a7b,#8134af)] opacity-25 blur-3xl" />
              <span className="creator-fill relative grid size-12 place-items-center rounded-2xl"><Sparkles className="size-6" aria-hidden="true" /></span>
              <h3 className="relative mt-6 font-display text-3xl font-extrabold sm:text-4xl">I’m a <em className="font-serif font-normal italic">creator</em></h3>
              <p className="relative mt-2 text-[#6a6175]">Paid brand campaigns, payments you can count on, and free tools to grow your Instagram.</p>
              <Perks iconClass="text-[#8134af]" items={[[IndianRupee, "Keep 100% of your fee"], [ShieldCheck, "Payment date before you apply"], [Sparkles, "Free score and AI coach"], [BadgeCheck, "A media kit brands trust"]]} />
              <span className="creator-button relative mt-8 w-full sm:w-fit">See what creators get <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
            </Link>
          </Reveal>

          <Reveal delay={100}>
            <Link to="/brands" className="group relative flex h-full flex-col overflow-hidden rounded-[32px] border border-[#3b82f6]/25 bg-[radial-gradient(600px_340px_at_100%_0,#3b82f63d,transparent),#050608] p-6 text-[#f5f7fb] transition-transform hover:-translate-y-1 sm:p-9">
              <span className="relative grid size-12 place-items-center rounded-2xl bg-[#3b82f6]"><Building2 className="size-6" aria-hidden="true" /></span>
              <h3 className="relative mt-6 font-outfit text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">I’m a brand or agency</h3>
              <p className="relative mt-2 text-[#aab3c5]">Find the right creators, run every campaign in one workspace, and pay only for posts that went live.</p>
              <Perks iconClass="text-[#60a5fa]" items={[[SearchCheck, "Creator lookup and sourcing"], [CheckCircle2, "Posts verified before you pay"], [Building2, "A workspace per client"], [Wallet, "Razorpay checkout and ledger"]]} />
              <span className="brand-button relative mt-8 w-full sm:w-fit">See what brands get <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
            </Link>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
};

export default Welcome;
