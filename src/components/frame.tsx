import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { CornerLotus } from "./ornament";

export function SlideShell({
  children,
  className,
  innerClassName,
  maxWidth = "max-w-5xl",
  center = false,
}: {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  maxWidth?: string;
  center?: boolean;
}) {
  return (
    <article
      className={cn(
        "slide-print slide-enter folio-card relative mx-auto flex h-full min-h-0 w-full max-w-[78rem] flex-col overflow-hidden rounded-xl text-ink",
        className,
      )}
    >
      {/* Subtle parchment/umber tonal inset hairline */}
      <div className="pointer-events-none absolute inset-2.5 rounded-lg folio-inset sm:inset-3.5" />

      {/* Restrained editorial corner marks */}
      <CornerLotus className="pointer-events-none absolute top-2.5 left-2.5 size-8 text-accent/50 sm:top-3.5 sm:left-3.5 sm:size-10" />
      <CornerLotus className="pointer-events-none absolute top-2.5 right-2.5 size-8 rotate-90 text-accent/50 sm:top-3.5 sm:right-3.5 sm:size-10" />
      <CornerLotus className="pointer-events-none absolute bottom-2.5 left-2.5 size-8 -rotate-90 text-accent/50 sm:bottom-3.5 sm:left-3.5 sm:size-10" />
      <CornerLotus className="pointer-events-none absolute right-2.5 bottom-2.5 size-8 rotate-180 text-accent/50 sm:right-3.5 sm:bottom-3.5 sm:size-10" />

      <div
        className={cn(
          "folio-scroll relative z-[1] flex min-h-0 flex-1 flex-col overflow-y-auto px-7 py-9 sm:px-12 sm:py-12 md:px-16 md:py-14",
          center && "justify-center",
        )}
      >
        <div
          className={cn(
            "mx-auto flex w-full flex-col",
            maxWidth,
            center ? "my-auto" : "min-h-0 flex-1",
            innerClassName,
          )}
        >
          {children}
        </div>
      </div>
    </article>
  );
}
