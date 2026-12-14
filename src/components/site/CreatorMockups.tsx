import { BadgeCheck, CalendarCheck, Heart, Instagram, MapPin, MessageCircle, Play, Share2, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { DotfluenceMark } from "./DotfluenceMark";

/** Pairs of gradient stops for fake Instagram post tiles. */
export const TILES = [
  ["#f9a03f", "#ee2a7b"], ["#8134af", "#515bd4"], ["#ee2a7b", "#8134af"], ["#515bd4", "#22d3ee"],
  ["#f59e0b", "#ef4444"], ["#10b981", "#3b82f6"], ["#ec4899", "#f97316"], ["#6366f1", "#a855f7"], ["#14b8a6", "#84cc16"],
];

export function Tile({ index, className, reel, children }: { index: number; className?: string; reel?: boolean; children?: ReactNode }) {
  const [a, b] = TILES[index % TILES.length];
  return (
    <div className={cn("ig-tile relative aspect-[4/5] overflow-hidden", className)} style={{ ["--a" as string]: a, ["--b" as string]: b }}>
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,#ffffff55,transparent_45%)]" />
      {reel && <Play className="absolute right-1.5 top-1.5 size-3.5 fill-white text-white" aria-hidden="true" />}
      {children}
    </div>
  );
}

export function Avatar({ initials, size = "size-10", ring = true }: { initials: string; size?: string; ring?: boolean }) {
  return (
    <span className={cn("grid shrink-0 place-items-center rounded-full p-[2px]", size, ring && "bg-[linear-gradient(45deg,#f9a03f,#ee2a7b_45%,#8134af_75%,#515bd4)]")}>
      <span className="grid size-full place-items-center rounded-full border-2 border-[#0d0a12] bg-[linear-gradient(135deg,#3a2a4a,#1c1424)] text-[11px] font-extrabold text-white">{initials}</span>
    </span>
  );
}

export function Phone({ children, className, label }: { children: ReactNode; className?: string; label: string }) {
  return (
    <figure className={cn("phone mx-auto", className)} aria-label={label}>
      <div className="phone-screen relative">
        <div aria-hidden="true" className="mx-auto mt-2 h-5 w-24 rounded-full bg-black" />
        {children}
      </div>
    </figure>
  );
}

function Ring({ value, size = 92 }: { value: number; size?: number }) {
  return (
    <div className="grid shrink-0 place-items-center rounded-full p-[6px]" style={{ width: size, height: size, background: `conic-gradient(#f9a03f, #ee2a7b ${value * 0.4}%, #8134af ${value * 0.7}%, #515bd4 ${value}%, #ffffff14 0)` }}>
      <span className="grid size-full place-items-center rounded-full bg-[#0d0a12] text-center font-display text-2xl font-extrabold leading-none">
        {value}<small className="block text-[9px] font-bold uppercase tracking-wider text-[#aaa0b9]">/100</small>
      </span>
    </div>
  );
}

/** The Growth page on a phone: score, breakdown and this week's coach tip. */
export function GrowthPhone({ className }: { className?: string }) {
  return (
    <Phone className={className} label="Creator Studio growth screen">
      <div className="space-y-3 p-4">
        <div className="flex items-center justify-between">
          <p className="font-display text-lg font-extrabold">Your growth</p>
          <span className="rounded-full bg-white/10 px-2 py-1 text-[10px] font-bold">This week</span>
        </div>
        <div className="flex items-center gap-3 rounded-2xl bg-[#18121f] p-3">
          <Ring value={82} />
          <div className="min-w-0">
            <p className="font-display text-lg font-extrabold">Excellent</p>
            <p className="text-[11px] text-[#aaa0b9]">vs creators with 10K–50K</p>
            <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-emerald-300"><TrendingUp className="size-3" aria-hidden="true" />+6 since last week</p>
          </div>
        </div>
        <div className="space-y-2 rounded-2xl bg-[#18121f] p-3">
          {[["Engagement for your size", 34, 40], ["Posting consistency", 19, 25], ["Posting recently", 15, 15], ["Reels", 9, 10]].map(([label, value, max]) => (
            <div key={label as string}>
              <div className="flex justify-between text-[11px]"><span className="font-bold">{label}</span><span className="text-[#aaa0b9]">{value}/{max}</span></div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="creator-fill h-full rounded-full" style={{ width: `${((value as number) / (max as number)) * 100}%` }} /></div>
            </div>
          ))}
        </div>
        <div className="rounded-2xl border border-[#ee2a7b]/30 bg-[linear-gradient(135deg,#ee2a7b1f,#515bd41a)] p-3">
          <p className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#f9a8d4]"><Sparkles className="size-3.5" aria-hidden="true" /> AI coach</p>
          <p className="mt-1 text-[13px] font-semibold leading-snug">Your Reels get 2.4× the likes of photos. Post 2 Reels this week, before 8 pm.</p>
          <p className="mt-2 rounded-xl bg-black/30 p-2 text-[11px] text-[#d9cfe6]">Hook idea: “3 things nobody tells you about skincare in humid weather…”</p>
        </div>
      </div>
    </Phone>
  );
}

/** A creator's public media kit on a phone. */
export function MediaKitPhone({ className }: { className?: string }) {
  return (
    <Phone className={className} label="Public media kit on a phone">
      <div className="flex items-center justify-between px-4 pt-2">
        <DotfluenceMark className="size-7" />
        <div className="flex gap-1.5">
          <span className="grid size-7 place-items-center rounded-full bg-white/10"><Instagram className="size-3.5" aria-hidden="true" /></span>
          <span className="grid size-7 place-items-center rounded-full bg-white/10"><Share2 className="size-3.5" aria-hidden="true" /></span>
          <span className="rounded-full bg-[linear-gradient(45deg,#c71c64,#8134af_62%,#515bd4)] px-3 py-1.5 text-[10px] font-extrabold">Hire me</span>
        </div>
      </div>
      <div className="p-4 text-center">
        <div className="flex justify-center"><Avatar initials="AK" size="size-20" /></div>
        <p className="mt-2 font-display text-xl font-extrabold">Aanya Kapoor</p>
        <p className="text-[11px] text-[#aaa0b9]">@aanya.creates · Beauty & lifestyle</p>
        <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-[#aaa0b9]"><MapPin className="size-3" aria-hidden="true" /> Mumbai</p>
        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {[["48.2K", "Followers"], ["5.8%", "Engagement"], ["3.1/wk", "Posts"]].map(([value, label]) => (
            <div key={label} className="rounded-xl bg-[#18121f] p-2"><p className="font-display text-base font-extrabold">{value}</p><p className="text-[9px] uppercase tracking-wider text-[#aaa0b9]">{label}</p></div>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-xl bg-[#18121f] p-2 text-left">
          <Ring value={88} size={46} />
          <div><p className="text-[12px] font-extrabold">Growth score 88 · Excellent</p><p className="text-[10px] text-[#aaa0b9]">Reels work best for this creator</p></div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-1">
          {[0, 1, 2, 3, 4, 5].map(index => <Tile key={index} index={index} reel={index % 2 === 0} className="!rounded-md" />)}
        </div>
      </div>
    </Phone>
  );
}

/** Campaign feed on a phone: fee and payment date shown before applying. */
export function CampaignsPhone({ className }: { className?: string }) {
  const items = [
    { brand: "Glow Theory", title: "Monsoon skincare Reel", fee: "₹12,000", date: "Paid by 30 Jan", tag: "Beauty", index: 0 },
    { brand: "Brew Lane", title: "New cold brew launch", fee: "₹8,500", date: "Paid by 4 Feb", tag: "Food", index: 3 },
    { brand: "StrideFit", title: "30-day run challenge", fee: "₹15,000", date: "Paid by 12 Feb", tag: "Fitness", index: 5 },
  ];
  return (
    <Phone className={className} label="Campaigns screen on a phone">
      <div className="space-y-3 p-4">
        <div className="flex items-center justify-between"><p className="font-display text-lg font-extrabold">Campaigns</p><span className="rounded-full bg-emerald-400/15 px-2 py-1 text-[10px] font-bold text-emerald-300">12 open for you</span></div>
        {items.map(item => (
          <div key={item.title} className="rounded-2xl bg-[#18121f] p-3">
            <div className="flex items-center gap-2.5">
              <Tile index={item.index} className="!aspect-square w-11 !rounded-xl" />
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#aaa0b9]">{item.brand} · {item.tag}</p>
                <p className="truncate text-[13px] font-extrabold">{item.title}</p>
              </div>
            </div>
            <div className="mt-2.5 flex items-center justify-between">
              <span className="font-display text-lg font-extrabold">{item.fee}</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-1 text-[10px] font-bold"><CalendarCheck className="size-3" aria-hidden="true" />{item.date}</span>
            </div>
          </div>
        ))}
        <p className="flex items-center justify-center gap-1.5 text-[10px] text-[#aaa0b9]"><ShieldCheck className="size-3" aria-hidden="true" /> Every payment goes through Dotfluence</p>
      </div>
    </Phone>
  );
}

/** One campaign from agreed fee to money in the bank. */
export function PaymentTrack({ className }: { className?: string }) {
  const steps: [string, string, boolean][] = [
    ["Fee agreed in writing", "₹12,000 · 1 Reel + 2 Stories", true],
    ["Post checked live on Instagram", "Caption and tags match the brief", true],
    ["Content approved by the brand", "Fix asked once, approved 14 Jan", true],
    ["Paid to your UPI", "Due 30 Jan · reference saved", false],
  ];
  return (
    <div className={cn("creator-card w-full max-w-sm p-5", className)} aria-label="Example campaign payment">
      <div className="flex items-center justify-between">
        <span className="creator-chip !text-[11px]">Glow Theory</span>
        <span className="text-xs font-bold text-[var(--muted)]">Paid by 30 Jan</span>
      </div>
      <p className="mt-3 font-display text-xl font-extrabold">Monsoon skincare Reel</p>
      {/* Light box on a card that may be dark: set its own text colours so they never inherit white. */}
      <div className="mt-3 flex items-end justify-between rounded-2xl bg-[#faf6f2] p-4 text-[#1c1530]">
        <div><p className="text-xs font-bold uppercase tracking-wider text-[#6b6478]">You get</p><p className="font-display text-3xl font-extrabold text-[#1c1530]">₹12,000</p></div>
        <p className="text-right text-xs font-bold text-emerald-700">100% of<br />your fee</p>
      </div>
      <ol className="mt-4 space-y-3">
        {steps.map(([title, note, done]) => (
          <li key={title} className="flex gap-3">
            <span className={cn("mt-0.5 grid size-6 shrink-0 place-items-center rounded-full text-xs font-bold", done ? "creator-fill" : "border-2 border-dashed border-[#8134af66] text-[#8134af]")}>{done ? "✓" : "₹"}</span>
            <span><span className="block text-sm font-bold">{title}</span><span className="block text-xs text-[var(--muted)]">{note}</span></span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** A brand enquiry landing in the creator's Leads inbox. */
export function LeadCard({ className }: { className?: string }) {
  return (
    <div className={cn("creator-card w-full max-w-sm p-4", className)} aria-label="Example brand enquiry">
      <div className="flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-xl bg-[#1c1424] text-xs font-extrabold text-white">BL</span>
        <div className="min-w-0 flex-1"><p className="text-sm font-extrabold">Brew Lane wants to work with you</p><p className="text-xs text-[var(--muted)]">Found you through your media kit · 2h ago</p></div>
        <MessageCircle className="size-5 text-[#8134af]" aria-hidden="true" />
      </div>
    </div>
  );
}

/** A post card with real-looking numbers, used on the creator growth page. */
export function PostStat({ index, likes, comments, label }: { index: number; likes: string; comments: string; label: string }) {
  return (
    <div className="creator-card overflow-hidden p-2">
      <Tile index={index} reel className="!rounded-2xl">
        <span className="absolute bottom-2 left-2 rounded-full bg-black/40 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur">{label}</span>
      </Tile>
      <div className="flex justify-between px-1.5 pb-1 pt-2 text-xs font-bold">
        <span className="inline-flex items-center gap-1"><Heart className="size-3.5 fill-[#ee2a7b] text-[#ee2a7b]" aria-hidden="true" />{likes}</span>
        <span className="inline-flex items-center gap-1 text-[var(--muted)]"><MessageCircle className="size-3.5" aria-hidden="true" />{comments}</span>
      </div>
    </div>
  );
}

export function VerifiedBadge() {
  return <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-bold text-emerald-600"><BadgeCheck className="size-3.5" aria-hidden="true" /> Verified on Instagram</span>;
}
