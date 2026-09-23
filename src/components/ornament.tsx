export function CornerLotus({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.2">
        <circle cx="16" cy="16" r="4" />
        <path d="M16 4 C20 10 20 14 16 16 C12 14 12 10 16 4Z" />
        <path d="M28 16 C22 12 18 12 16 16 C18 20 22 20 28 16Z" />
        <path d="M16 28 C12 22 12 18 16 16 C20 18 20 22 16 28Z" />
        <path d="M4 16 C10 20 14 20 16 16 C14 12 10 12 4 16Z" />
        <path d="M16 16 L48 16" opacity="0.7" />
        <path d="M16 16 L16 48" opacity="0.7" />
        <path d="M48 16 Q56 8 64 16" opacity="0.5" />
        <path d="M16 48 Q8 56 16 64" opacity="0.5" />
      </g>
    </svg>
  );
}

export function Divider({ label }: { label?: string }) {
  return (
    <div className="flex items-center gap-3 text-gold">
      <span className="h-px flex-1 bg-gold/40" />
      <span className="size-1.5 rotate-45 bg-gold/80" />
      {label ? (
        <span className="font-display text-[0.7rem] tracking-[0.28em] uppercase text-gold">
          {label}
        </span>
      ) : null}
      <span className="size-1.5 rotate-45 bg-gold/80" />
      <span className="h-px flex-1 bg-gold/40" />
    </div>
  );
}
