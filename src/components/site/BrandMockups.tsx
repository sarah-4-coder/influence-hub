import { AlertTriangle, AtSign, BadgeCheck, Building2, Check, ChevronDown, Clock, Download, FileSpreadsheet, Filter, Heart, IndianRupee, MessageCircle, Search, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Avatar, Tile } from "./CreatorMockups";

/** A browser-window frame around a product screen. */
export function Browser({ children, className, url, label }: { children: ReactNode; className?: string; url: string; label: string }) {
  return (
    <figure className={cn("shot bg-[#07090e] text-[#e7ecf5]", className)} aria-label={label}>
      <div className="shot-bar">
        <i /><i /><i />
        <span className="ml-3 min-w-0 flex-1 truncate rounded-md bg-white/5 px-3 py-1 text-[11px] text-white/50">platform.dotfluence.in{url}</span>
      </div>
      <div className="text-[12px]">{children}</div>
    </figure>
  );
}

const pill = "rounded-full px-2 py-0.5 text-[10px] font-bold";

/** Campaign CRM: the real paid-campaign stages. */
export function BoardShot({ className }: { className?: string }) {
  const columns = [
    { name: "Applied", count: 24, people: [["RS", "@riya.styles", "18.2K"], ["KM", "@kabir.moves", "42K"]] },
    { name: "Negotiation", count: 3, people: [["AN", "@anaya.eats", "9.8K"]], note: "Counter ₹9,000" },
    { name: "Content Submitted", count: 5, people: [["DV", "@dev.vlogs", "61K"], ["SP", "@sana.paints", "27K"]], note: "Review content" },
    { name: "Completed", count: 7, people: [["MK", "@meera.kitchen", "33K"]], verified: true },
  ];
  return (
    <Browser className={className} url="/company/campaigns/monsoon/crm" label="Campaign board">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 px-4 py-3">
        <div><p className="text-[10px] uppercase tracking-wider text-white/40">Glow Theory · Paid</p><p className="font-outfit text-base font-semibold">Monsoon skincare Reels</p></div>
        <div className="flex gap-2"><span className={cn(pill, "bg-white/5 text-white/60")}>Pay by 30 Jan</span><span className={cn(pill, "bg-[#3b82f6]/20 text-[#93c5fd]")}>Self-managed</span></div>
      </div>
      <div className="flex snap-x gap-2 overflow-x-auto p-3 sm:grid sm:grid-cols-4 sm:overflow-visible">
        {columns.map(column => (
          <div key={column.name} className="w-[150px] shrink-0 snap-start rounded-xl bg-white/[.03] p-2 sm:w-auto sm:min-w-0">
            <p className="flex items-center justify-between truncate px-1 text-[10px] font-bold text-white/60">{column.name}<span className="text-white/30">{column.count}</span></p>
            <div className="mt-2 space-y-1.5">
              {column.people.map(([initials, handle, followers]) => (
                <div key={handle} className="rounded-lg border border-white/5 bg-[#0e121b] p-2">
                  <div className="flex items-center gap-1.5">
                    <Avatar initials={initials} size="size-6" />
                    <div className="min-w-0"><p className="truncate text-[10px] font-bold">{handle}</p><p className="text-[9px] text-white/40">{followers} followers</p></div>
                  </div>
                  {column.note && <p className="mt-1.5 rounded bg-amber-400/10 px-1.5 py-0.5 text-[9px] font-bold text-amber-300">{column.note}</p>}
                  {column.verified && <p className="mt-1.5 flex items-center gap-1 rounded bg-emerald-400/10 px-1.5 py-0.5 text-[9px] font-bold text-emerald-300"><BadgeCheck className="size-3" aria-hidden="true" />Post verified</p>}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Browser>
  );
}

function Stat({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="rounded-xl border border-white/5 bg-white/[.03] p-2.5">
      <p className="text-[9px] font-bold uppercase tracking-wider text-white/40">{label}</p>
      <p className="mt-0.5 font-outfit text-lg font-semibold">{value}</p>
      {note && <p className="text-[9px] text-white/40">{note}</p>}
    </div>
  );
}

/** Creator lookup: one handle in, official numbers out. */
export function LookupShot({ className, warning }: { className?: string; warning?: boolean }) {
  return (
    <Browser className={className} url="/company/creator-lookup" label="Creator lookup">
      <div className="space-y-3 p-4">
        <div className="flex gap-2">
          <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-white/10 bg-white/[.03] px-3 py-2"><AtSign className="size-3.5 text-white/40" aria-hidden="true" /><span className="truncate">{warning ? "glam.by.tanya" : "aanya.creates"}</span></div>
          <span className="rounded-lg bg-[#3b82f6] px-4 py-2 font-bold">Analyze</span>
        </div>
        <div className="flex items-center gap-3">
          <Avatar initials={warning ? "GT" : "AK"} size="size-12" />
          <div className="min-w-0 flex-1">
            <p className="flex flex-wrap items-center gap-1.5 font-outfit text-base font-semibold">{warning ? "Tanya Glam" : "Aanya Kapoor"}
              {!warning && <span className={cn(pill, "bg-emerald-400/15 text-emerald-300")}>On Dotfluence</span>}</p>
            <p className="truncate text-[10px] text-white/45">Beauty & lifestyle · Mumbai · Updated today</p>
          </div>
        </div>
        {warning && (
          <p className="flex gap-2 rounded-xl border border-red-400/25 bg-red-500/10 p-2.5 text-[11px] text-red-200">
            <AlertTriangle className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" /> <span><b>Low engagement for this follower count.</b> This can mean inactive or bought followers.</span>
          </p>
        )}
        <div className="grid grid-cols-3 gap-2">
          <Stat label="Followers" value={warning ? "212K" : "48.2K"} />
          <Stat label="Engagement" value={warning ? "0.3%" : "5.8%"} note="From 12 recent posts" />
          <Stat label="Avg likes" value={warning ? "640" : "2,690"} />
          <Stat label="Avg comments" value={warning ? "9" : "104"} />
          <Stat label="Posts / week" value={warning ? "0.8" : "3.1"} />
          <Stat label="Last post" value={warning ? "19d ago" : "Yesterday"} />
        </div>
        <div className="grid grid-cols-6 gap-1">{[0, 1, 2, 3, 4, 5].map(index => <Tile key={index} index={index + (warning ? 3 : 0)} reel={index % 2 === 0} className="!rounded-md" />)}</div>
      </div>
    </Browser>
  );
}

/** Managed sourcing: the brief, the quote and the shortlist. */
export function SourcingShot({ className }: { className?: string }) {
  const stages = ["Brief received", "Quote ready", "Payment verified", "Shortlist delivered"];
  const shortlist = [["PR", "@priya.runs", "Fitness · Pune · 22K", "Posts 4×/week, audience 70% women 18–30"], ["AJ", "@arjun.lifts", "Fitness · Bengaluru · 58K", "Available from 10 Feb, did 2 sportswear launches"], ["NK", "@neha.km", "Wellness · Delhi · 14K", "High saves on Reels, fits the yoga angle"]];
  return (
    <Browser className={className} url="/company/sourcing" label="Managed sourcing request">
      <div className="space-y-3 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div><p className="text-[10px] uppercase tracking-wider text-white/40">Request a shortlist</p><p className="font-outfit text-base font-semibold">StrideFit · Run challenge</p></div>
          <span className={cn(pill, "bg-emerald-400/15 text-emerald-300")}>Shortlist delivered</span>
        </div>
        <ol className="grid grid-cols-4 gap-1">
          {stages.map(stage => <li key={stage} className="rounded-md bg-[#3b82f6]/15 px-1.5 py-1 text-center text-[9px] font-bold text-[#93c5fd]"><Check className="mx-auto mb-0.5 size-3" aria-hidden="true" />{stage}</li>)}
        </ol>
        <div className="grid grid-cols-3 gap-2 text-[10px]">
          {[["Niche", "Fitness, wellness"], ["Creators", "3 · ₹15K each"], ["Needed by", "6 Feb"]].map(([label, value]) => <div key={label} className="rounded-lg bg-white/[.03] p-2"><p className="text-white/40">{label}</p><p className="font-bold">{value}</p></div>)}
        </div>
        <ul className="space-y-1.5">
          {shortlist.map(([initials, handle, meta, note]) => (
            <li key={handle} className="flex items-center gap-2 rounded-lg border border-white/5 bg-[#0e121b] p-2">
              <Avatar initials={initials} size="size-8" />
              <div className="min-w-0 flex-1"><p className="text-[11px] font-bold">{handle} <span className="font-normal text-white/40">· {meta}</span></p><p className="truncate text-[10px] text-white/55">{note}</p></div>
            </li>
          ))}
        </ul>
        <span className="block rounded-lg bg-[#3b82f6] py-2 text-center font-bold">Add shortlist to campaign</span>
      </div>
    </Browser>
  );
}

/** Financial hub: funding, payouts and the ledger. */
export function PaymentsShot({ className }: { className?: string }) {
  const rows = [
    ["Campaign collection", "Monsoon Reels", "+ ₹64,200", "Paid", "text-emerald-300"],
    ["Creator payout", "@meera.kitchen", "− ₹12,000", "Paid", "text-emerald-300"],
    ["Platform fee", "Monsoon Reels · 7%", "− ₹4,200", "Recorded", "text-white/60"],
    ["Creator payout", "@dev.vlogs", "− ₹15,000", "Due 30 Jan", "text-amber-300"],
  ];
  return (
    <Browser className={className} url="/company/finance" label="Financial hub">
      <div className="space-y-3 p-4">
        <p className="font-outfit text-base font-semibold">Financial hub</p>
        <div className="grid grid-cols-3 gap-2">
          <Stat label="Funding received" value="₹64,200" />
          <Stat label="Dotfluence fees" value="₹4,200" note="7% on payouts" />
          <Stat label="Awaiting payout" value="₹15,000" note="1 creator" />
        </div>
        <div className="flex items-center gap-2">
          <div className="flex flex-1 items-center gap-2 rounded-lg border border-white/10 px-2.5 py-1.5 text-white/40"><Search className="size-3.5" aria-hidden="true" />Search campaign or reference</div>
          <span className="flex items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1.5"><Filter className="size-3.5" aria-hidden="true" />Category</span>
          <span className="flex items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1.5"><Download className="size-3.5" aria-hidden="true" />Export</span>
        </div>
        <table className="w-full text-left text-[10px]">
          <thead className="text-white/40"><tr><th className="pb-1 font-semibold">Type</th><th className="pb-1 font-semibold">For</th><th className="pb-1 text-right font-semibold">Amount</th><th className="pb-1 text-right font-semibold">Status</th></tr></thead>
          <tbody>
            {rows.map(([type, target, amount, status, tone]) => (
              <tr key={type + target} className="border-t border-white/5"><td className="py-1.5 font-bold">{type}</td><td className="truncate py-1.5 text-white/60">{target}</td><td className="py-1.5 text-right font-bold">{amount}</td><td className={cn("py-1.5 text-right font-bold", tone)}>{status}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </Browser>
  );
}

/** Agency overview with the client-workspace switcher open. */
export function WorkspacesShot({ className }: { className?: string }) {
  const clients = [["GT", "Glow Theory", "3 active", "#ee2a7b"], ["BL", "Brew Lane", "1 active", "#f59e0b"], ["SF", "StrideFit", "2 active", "#10b981"], ["NV", "Nuvo Home", "Draft", "#8b5cf6"]];
  return (
    <Browser className={className} url="/agency/dashboard" label="Agency overview with client workspaces">
      <div className="grid gap-3 p-4 sm:grid-cols-[170px_1fr]">
        <div className="rounded-xl border border-white/10 bg-[#0e121b] p-2">
          <p className="flex items-center justify-between rounded-lg bg-white/5 px-2 py-1.5 font-bold"><span className="flex items-center gap-1.5"><Building2 className="size-3.5" aria-hidden="true" />Pixel & Co.</span><ChevronDown className="size-3.5" aria-hidden="true" /></p>
          <p className="mt-2 px-2 text-[9px] font-bold uppercase tracking-wider text-white/35">Client workspaces</p>
          <ul className="mt-1 space-y-0.5">
            {clients.map(([initials, name, , color], index) => (
              <li key={name} className={cn("flex items-center gap-2 rounded-lg px-2 py-1.5", index === 0 && "bg-[#3b82f6]/15")}>
                <span className="grid size-5 place-items-center rounded-md text-[8px] font-extrabold text-white" style={{ background: color }}>{initials}</span>{name}
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-2">
          <p className="font-outfit text-base font-semibold">Agency overview</p>
          <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
            <Stat label="To review" value="31" note="applications" />
            <Stat label="Workspaces" value="4" />
            <Stat label="Active" value="6" note="campaigns" />
            <Stat label="Total" value="19" note="campaigns" />
          </div>
          <ul className="space-y-1.5">
            {clients.slice(0, 3).map(([initials, name, status, color]) => (
              <li key={name} className="flex items-center gap-2 rounded-lg border border-white/5 bg-[#0e121b] p-2">
                <span className="grid size-7 place-items-center rounded-lg text-[9px] font-extrabold text-white" style={{ background: color }}>{initials}</span>
                <span className="flex-1 font-bold">{name}</span><span className="text-white/45">{status}</span><span className="rounded-md bg-white/5 px-2 py-0.5 text-[10px]">Open workspace</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Browser>
  );
}

/** Influencer Discovery: registered creators, filters and business contacts. */
export function DiscoveryShot({ className }: { className?: string }) {
  const creators = [
    ["AK", "@aanya.creates", "Beauty · Mumbai", "48.2K", "5.8%", true],
    ["PR", "@priya.runs", "Fitness · Pune", "22K", "6.4%", true],
    ["DV", "@dev.vlogs", "Travel · Jaipur", "61K", "3.9%", false],
    ["SP", "@sana.paints", "Art · Kolkata", "27K", "7.1%", true],
  ] as const;
  return (
    <Browser className={className} url="/company/influencers" label="Influencer Discovery">
      <div className="space-y-3 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-outfit text-base font-semibold">Influencer Discovery</p>
          <span className={cn(pill, "bg-emerald-400/15 text-emerald-300")}>2 selected</span>
        </div>
        <div className="flex flex-wrap gap-1.5 text-[10px]">
          <span className="flex min-w-0 flex-1 items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-1.5 text-white/40"><Search className="size-3.5 shrink-0" aria-hidden="true" />Search by name or niche</span>
          {["Beauty", "Mumbai", "10K+", "3%+ engagement"].map(chip => <span key={chip} className="rounded-lg bg-[#3b82f6]/15 px-2 py-1.5 font-bold text-[#93c5fd]">{chip}</span>)}
        </div>
        <ul className="space-y-1.5">
          {creators.map(([initials, handle, meta, followers, rate, contact], index) => (
            <li key={handle} className={cn("flex items-center gap-2 rounded-lg border p-2", index < 2 ? "border-[#3b82f6]/40 bg-[#3b82f6]/10" : "border-white/5 bg-[#0e121b]")}>
              <span className={cn("grid size-4 shrink-0 place-items-center rounded border", index < 2 ? "border-[#3b82f6] bg-[#3b82f6]" : "border-white/20")}>{index < 2 && <Check className="size-3" aria-hidden="true" />}</span>
              <Avatar initials={initials} size="size-7" />
              <div className="min-w-0 flex-1"><p className="truncate text-[11px] font-bold">{handle}</p><p className="truncate text-[9px] text-white/45">{meta}</p></div>
              <span className="text-right text-[10px]"><b>{followers}</b><span className="block text-white/40">{rate}</span></span>
              {contact && <span className="hidden rounded-md bg-white/5 px-1.5 py-0.5 text-[9px] text-white/60 sm:inline">Business contact</span>}
            </li>
          ))}
        </ul>
        <span className="block rounded-lg bg-[#3b82f6] py-2 text-center font-bold">Push 2 creators to campaign</span>
      </div>
    </Browser>
  );
}

/** Roster import: map spreadsheet columns. */
export function RosterShot({ className, url = "/agency/roster" }: { className?: string; url?: string }) {
  const map = [["Name", "Full Name"], ["IG", "Instagram Handle"], ["Mobile", "Phone Number"], ["City", "City"], ["Niche", "Niches"]];
  return (
    <Browser className={className} url={url} label="Creator roster import">
      <div className="space-y-3 p-4">
        <div className="flex items-center justify-between"><p className="font-outfit text-base font-semibold">Map columns</p><span className="flex items-center gap-1 text-white/50"><FileSpreadsheet className="size-3.5" aria-hidden="true" />roster_jan.csv · 418 rows</span></div>
        <ul className="space-y-1.5">
          {map.map(([from, to]) => (
            <li key={from} className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
              <span className="rounded-lg bg-white/[.04] px-2.5 py-1.5 font-mono text-[10px]">{from}</span><span className="text-white/30">→</span>
              <span className="flex items-center justify-between rounded-lg border border-[#3b82f6]/30 bg-[#3b82f6]/10 px-2.5 py-1.5 text-[10px] font-bold text-[#bfdbfe]">{to}<Check className="size-3" aria-hidden="true" /></span>
            </li>
          ))}
        </ul>
        <div className="flex gap-2"><span className="flex-1 rounded-lg border border-white/10 py-2 text-center font-bold">Save roster</span><span className="flex-1 rounded-lg bg-[#3b82f6] py-2 text-center font-bold">Assign to campaign</span></div>
      </div>
    </Browser>
  );
}

/** A delivered post, checked on Instagram with its numbers recorded. */
export function VerifyShot({ className }: { className?: string }) {
  return (
    <div className={cn("force-dark brand-card w-full max-w-sm p-4", className)} aria-label="A verified campaign post">
      <div className="flex items-center gap-2.5">
        <Avatar initials="MK" size="size-9" />
        <div className="min-w-0 flex-1"><p className="text-sm font-bold">@meera.kitchen</p><p className="text-xs text-[var(--muted)]">Reel · posted 12 Jan</p></div>
        <span className={cn(pill, "inline-flex items-center gap-1 bg-emerald-400/15 text-emerald-300")}><BadgeCheck className="size-3" aria-hidden="true" />Verified</span>
      </div>
      <Tile index={4} reel className="mt-3 !aspect-[16/10] !rounded-2xl">
        <span className="absolute bottom-2 left-2 right-2 rounded-lg bg-black/45 px-2 py-1 text-[11px] text-white backdrop-blur">Monsoon-proof glow ✨ <b>@glowtheory</b> <b>#ad</b></span>
      </Tile>
      <ul className="mt-3 space-y-1.5 text-xs">
        {["Posted on the creator’s own account", "Caption has @glowtheory and #ad", "Live on the agreed date"].map(item => (
          <li key={item} className="flex items-center gap-2"><Check className="size-3.5 text-emerald-400" aria-hidden="true" />{item}</li>
        ))}
      </ul>
      <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-xl bg-white/[.04] p-2.5"><p className="text-[var(--muted)]">After 24 hours</p><p className="mt-0.5 flex gap-3 font-bold"><span className="inline-flex items-center gap-1"><Heart className="size-3" aria-hidden="true" />3,412</span><span className="inline-flex items-center gap-1"><MessageCircle className="size-3" aria-hidden="true" />188</span></p></div>
        <div className="rounded-xl bg-white/[.04] p-2.5"><p className="text-[var(--muted)]">After 7 days</p><p className="mt-0.5 flex gap-3 font-bold"><span className="inline-flex items-center gap-1"><Heart className="size-3" aria-hidden="true" />5,980</span><span className="inline-flex items-center gap-1"><MessageCircle className="size-3" aria-hidden="true" />261</span></p></div>
      </div>
    </div>
  );
}

/** Payment deadline card: the brand's promise, fixed at publishing. */
export function DeadlineCard({ className }: { className?: string }) {
  return (
    <div className={cn("force-dark brand-card w-full max-w-sm space-y-3 p-4", className)} aria-label="Payment deadline">
      <p className="flex items-center gap-2 text-sm font-bold"><Clock className="size-4 text-[#93c5fd]" aria-hidden="true" />Payment deadline · 30 Jan</p>
      <p className="text-xs leading-relaxed text-[var(--muted)]">Pay approved creators through Dotfluence by this date. It can’t be changed after publishing, and new campaigns pause while a payment is overdue.</p>
      <div className="flex items-center justify-between rounded-xl bg-[#3b82f6]/10 p-3">
        <span className="text-xs font-bold">3 creators approved</span><span className="font-outfit text-lg font-semibold">₹36,000</span>
      </div>
      <span className="flex items-center justify-center gap-2 rounded-xl bg-[#3b82f6] py-2.5 text-sm font-bold"><IndianRupee className="size-4" aria-hidden="true" />Pay with Razorpay</span>
      <p className="flex items-center gap-1.5 text-[11px] text-[var(--muted)]"><ShieldCheck className="size-3.5" aria-hidden="true" />Reminders 3 days before and on the day</p>
    </div>
  );
}

export function MiniBadge({ children }: { children: ReactNode }) {
  return <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3b82f6]/30 bg-[#3b82f6]/10 px-3 py-1 text-xs font-bold text-[#bfdbfe]">{children}</span>;
}

