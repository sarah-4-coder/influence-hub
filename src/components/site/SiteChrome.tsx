import { useEffect, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { legalLinks } from "@/lib/platformLinks";
import { cn } from "@/lib/utils";

/** Sets the tab title and description for each page (the site is a single-page app). */
export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [title, description]);
}

export function Wordmark({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <Link to="/" className={cn("inline-flex items-center gap-2 font-display text-xl font-extrabold tracking-tight", className)} aria-label="Dotfluence home">
      <span aria-hidden="true" className={cn("grid size-8 place-items-center rounded-xl text-base text-white",
        tone === "dark" ? "bg-[linear-gradient(45deg,#f9a03f,#ee2a7b_45%,#8134af_75%,#515bd4)]" : "bg-[#3b82f6]")}>d.</span>
      Dotfluence
    </Link>
  );
}

export function SiteHeader({ children, tone = "dark" }: { children?: ReactNode; tone?: "dark" | "light" }) {
  return (
    <header className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6 sm:py-5">
      <Wordmark tone={tone} />
      <nav className="flex min-w-0 items-center gap-1.5 whitespace-nowrap sm:gap-2" aria-label="Main">{children}</nav>
    </header>
  );
}

export function SiteFooter({ className, children }: { className?: string; children?: ReactNode }) {
  return (
    <footer className={cn("mx-auto w-full max-w-6xl px-4 pb-10 pt-12 text-sm sm:px-6", className)}>
      {children}
      <div className="mt-6 flex flex-col gap-4 border-t border-current/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="opacity-70">© {new Date().getFullYear()} Dotfluence. Made in India for Instagram creators and brands.</p>
        <ul className="flex flex-wrap gap-x-4 gap-y-2">
          {legalLinks.map(link => <li key={link.href}><a className="opacity-70 underline-offset-4 hover:underline hover:opacity-100" href={link.href}>{link.label}</a></li>)}
        </ul>
      </div>
    </footer>
  );
}
