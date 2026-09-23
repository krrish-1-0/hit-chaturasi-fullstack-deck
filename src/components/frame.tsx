import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { CornerLotus } from "./ornament";

export function SlideShell({
  children,
  className,
  innerClassName,
}: {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
}) {
  return (
    <article
      className={cn(
        "slide-print relative flex h-full min-h-0 w-full flex-col overflow-hidden bg-parchment text-ink",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 ornament-border" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 10%, #c4a35a 0%, transparent 40%), radial-gradient(circle at 90% 80%, #6b1d2a 0%, transparent 45%)",
        }}
      />
      <CornerLotus className="pointer-events-none absolute top-1.5 left-1.5 size-10 text-gold/55 md:size-12" />
      <CornerLotus className="pointer-events-none absolute top-1.5 right-1.5 size-10 rotate-90 text-gold/55 md:size-12" />
      <CornerLotus className="pointer-events-none absolute bottom-1.5 left-1.5 size-10 -rotate-90 text-gold/55 md:size-12" />
      <CornerLotus className="pointer-events-none absolute right-1.5 bottom-1.5 size-10 rotate-180 text-gold/55 md:size-12" />
      <div
        className={cn(
          "relative z-[1] flex min-h-0 flex-1 flex-col overflow-y-auto px-6 pt-12 pb-8 sm:px-12 sm:pt-14 sm:pb-10 md:px-16",
          innerClassName,
        )}
      >
        {children}
      </div>
    </article>
  );
}
