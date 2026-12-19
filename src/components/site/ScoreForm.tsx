import { useState, type FormEvent } from "react";
import { ArrowRight, AtSign } from "lucide-react";
import { CREATORS_OPEN, instagramUsername, platformLinks } from "@/lib/platformLinks";
import { cn } from "@/lib/utils";

/** "@username → Get my free score": opens the free score on the platform. */
export function ScoreForm({ className, id = "score-handle" }: { className?: string; id?: string }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const handle = instagramUsername(value);
    if (!handle) { setError("Enter your Instagram username, like @yourname."); return; }
    window.location.href = platformLinks.creator.freeScore(handle);
  };
  if (!CREATORS_OPEN) return (
    <div className={className}>
      <span className="creator-button creator-soon h-14 px-6 text-base">Coming soon</span>
      <p className="mt-3 text-sm text-[#6a6175]">Your free Instagram score opens when we launch.</p>
    </div>
  );
  return (
    <form onSubmit={submit} className={cn("w-full", className)} noValidate>
      <div className="flex flex-col gap-2 rounded-[22px] bg-white p-2 shadow-[0_18px_50px_#8134af2e] ring-1 ring-[#2a1a3a17] sm:flex-row">
        <label htmlFor={id} className="relative min-w-0 flex-1">
          <span className="sr-only">Your Instagram username</span>
          <AtSign className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-[#6a6175]" aria-hidden="true" />
          <input id={id} value={value} onChange={event => { setValue(event.target.value); setError(""); }}
            placeholder="yourusername" autoComplete="off" autoCapitalize="none" spellCheck={false} inputMode="text"
            aria-invalid={!!error} aria-describedby={id + "-help"}
            className="h-14 w-full rounded-2xl bg-[#faf6f2] pl-12 pr-4 text-base font-semibold text-[#1c1424] outline-none placeholder:text-[#9a90a8] focus:ring-2 focus:ring-[#8134af]" />
        </label>
        <button type="submit" className="creator-button h-14 shrink-0 px-6 text-base">
          Get my free score <ArrowRight className="size-5" aria-hidden="true" />
        </button>
      </div>
      <p id={id + "-help"} role={error ? "alert" : undefined} className={cn("mt-3 text-sm", error ? "font-semibold text-[#a11941]" : "text-[#6a6175]")}>
        {error || "Free. No password. Uses Instagram’s official API."}
      </p>
    </form>
  );
}
