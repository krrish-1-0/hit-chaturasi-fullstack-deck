export function CornerLotus({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
        <path d="M10 10 L42 10" opacity="0.55" />
        <path d="M10 10 L10 42" opacity="0.55" />
        <circle cx="10" cy="10" r="2.2" fill="currentColor" opacity="0.7" />
        <path d="M17 10 Q17 17 10 17" opacity="0.45" />
        <path d="M24 10 Q24 24 10 24" opacity="0.24" />
      </g>
    </svg>
  );
}

export function Divider({ label, className = "" }: { label?: string; className?: string }) {
  return (
    <div className={`flex items-center gap-3 text-accent ${className}`}>
      <span className="h-px flex-1 bg-line-strong/60" />
      <span className="size-1.5 rotate-45 border border-accent/80 bg-transparent" />
      {label ? (
        <span className="font-ui text-[0.68rem] font-medium tracking-[0.22em] text-accent-ink uppercase">
          {label}
        </span>
      ) : null}
      <span className="size-1.5 rotate-45 border border-accent/80 bg-transparent" />
      <span className="h-px flex-1 bg-line-strong/60" />
    </div>
  );
}

export function LotusGlyph({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
      <path d="M12 4.5c1.8 2.4 2.4 4.8 0 8.5-2.4-3.7-1.8-6.1 0-8.5Z" />
      <path d="M12 13c2.6-2.4 5.2-2.8 7.5-1.4-1.2 3.2-3.8 5.2-7.5 5.4" />
      <path d="M12 13c-2.6-2.4-5.2-2.8-7.5-1.4 1.2 3.2 3.8 5.2 7.5 5.4" />
      <path d="M7.5 18.5h9" strokeLinecap="round" />
    </svg>
  );
}
