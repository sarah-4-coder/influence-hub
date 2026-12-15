import { ChevronDown } from "lucide-react";
import { CtaBand, NextPage, PageShell, Reveal, SectionTitle, usePageMeta } from "@/components/site/Layout";

const FAQ: [string, [string, string][]][] = [
  ["Money", [
    ["Is Dotfluence really free for creators?", "Yes. Joining, campaigns, your score, the AI coach and your media kit are free. Dotfluence takes no commission from creators. Brands pay our fee on top of the fee they agreed with you."],
    ["When do I get paid?", "Every paid campaign shows its payment deadline before you apply. The brand has to pay through Dotfluence by that date. Once it has paid, we send your money to your UPI or bank account."],
    ["What if a brand doesn’t pay?", "Brands get reminders 3 days before the deadline and on the day. If they miss it, they can’t publish new campaigns until they pay, and our team follows up. After the deadline you can tell us if your money didn’t arrive."],
    ["Is any tax deducted?", "Yes. Campaign fees are shown before tax. TDS, currently 10%, is deducted from your payout, and you can see the amount on the campaign page. Dotfluence takes no commission."],
    ["Can I negotiate the fee?", "Yes. When you apply you can take the standard rate or ask for more. The brand can accept or send a counter-offer, all in writing."],
    ["Do I get a receipt?", "Yes. Every paid campaign has a payout receipt and an invoice you can download from the campaign page."],
  ]],
  ["Instagram", [
    ["Do you need my Instagram password?", "Never. We read public numbers (followers, likes, comments and recent posts) through Instagram’s official API, the same data anyone can see on your profile."],
    ["My account is personal. Will it work?", "Instagram only shares numbers for Creator or Business accounts. Switching is free, takes a minute in the Instagram app, and you can switch back any time."],
    ["How are posts checked?", "After you post, Dotfluence checks the content on your own account, including the caption tags the brand asked for, like @brand or #ad. Instagram doesn’t let us read Stories or personal accounts, so those are checked by hand."],
  ]],
  ["Account and data", [
    ["Is there an app?", "Add Dotfluence to your phone’s home screen and it opens like an app. Turn on alerts to hear about new campaigns, invitations and updates."],
    ["Who can see my phone number?", "It’s never on your public media kit. When you apply to or join a campaign, that campaign’s brand or agency can see a contact for you: your business email and phone if you’ve added them, otherwise the ones you signed up with. Verified brands and agencies with Discovery access can also see business contacts, only if you choose to add them."],
    ["Can I delete my data?", "Yes. You can ask us to remove your profile and data at any time from the data deletion page."],
    ["I have a question that isn’t here.", "Write to us from the contact page. A real person replies."],
  ]],
];

/** Creator FAQ. */
const CreatorFaq = () => {
  usePageMeta("Creator FAQ | Dotfluence", "Answers for creators: fees, payment dates, what happens if a brand doesn’t pay, Instagram access and your data.");
  return (
    <PageShell audience="creator">
      <section className="mx-auto max-w-3xl px-4 pb-6 pt-12 sm:px-6 sm:pt-16">
        <SectionTitle eyebrow="FAQ" title={<>Questions creators <em className="creator-gradient-text">ask us.</em></>} body="Straight answers about money, Instagram and your data." />
      </section>
      <section className="mx-auto max-w-3xl space-y-10 px-4 pb-16 sm:px-6 lg:pb-24">
        {FAQ.map(([group, items]) => (
          <Reveal key={group}>
            <h2 className="text-sm font-extrabold uppercase tracking-[.16em] text-[var(--muted)]">{group}</h2>
            <div className="mt-3 space-y-3">
              {items.map(([q, a]) => (
                <details key={q} className="creator-card group p-5 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold sm:text-lg">
                    {q}<ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="mt-3 leading-relaxed text-[var(--muted)]">{a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        ))}
      </section>
      <CtaBand audience="creator" title={<>Ready when <em className="creator-gradient-text">you are.</em></>} body="Free to join. See the campaigns open for you today." />
      <NextPage audience="creator" to="/creators" label="Back to the overview" body="Everything Dotfluence does for creators, on one page." />
      <div className="h-10" />
    </PageShell>
  );
};

export default CreatorFaq;
