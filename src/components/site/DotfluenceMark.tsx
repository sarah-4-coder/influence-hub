import { useId } from "react";
import { cn } from "@/lib/utils";

/**
 * The Dotfluence logo mark: a white "d." on the Instagram gradient tile.
 * Use this everywhere the logo appears so every page shows the same shape.
 * Master files live outside the repo in Videos\dotfluence-brand\logo.
 */
export function DotfluenceMark({ className, title }: { className?: string; title?: string }) {
  const id = `dfg-${useId().replace(/:/g, "")}`;
  return (
    <svg
      viewBox="0 0 100 100"
      className={cn("size-8 shrink-0", className)}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#f9a03f" />
          <stop offset=".45" stopColor="#ee2a7b" />
          <stop offset=".75" stopColor="#8134af" />
          <stop offset="1" stopColor="#515bd4" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" rx="24" fill={`url(#${id})`} />
      <g fill="#fff" transform="translate(1.75 0)">
        <path fillRule="evenodd" d="M17 60a23 23 0 1 0 46 0a23 23 0 1 0-46 0zM30 60a10 10 0 1 0 20 0a10 10 0 1 0-20 0z" />
        <rect x="50" y="16" width="13" height="67" rx="6.5" />
        <circle cx="77" cy="76.5" r="6.5" />
      </g>
    </svg>
  );
}
