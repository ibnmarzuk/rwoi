// Interim mark following the brief's logo concept: protective hands around a
// small heart with a restrained crescent. Replace with the approved logo.
export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="23" fill="currentColor" opacity="0.08" />
      <path
        d="M24 30.5c-4.6-3.2-7.5-5.7-7.5-9a4 4 0 0 1 7.5-2 4 4 0 0 1 7.5 2c0 3.3-2.9 5.8-7.5 9Z"
        fill="#c9a24a"
      />
      <path
        d="M9 22c0 9 6.5 16 15 17M39 22c0 9-6.5 16-15 17"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M27 7.5a5 5 0 1 0 3.5 8.6A6 6 0 0 1 27 7.5Z" fill="#c9a24a" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`flex items-center gap-3 ${light ? "text-white" : "text-green-800"}`}>
      <LogoMark />
      <span className="leading-tight">
        <span className="block font-serif text-lg font-semibold">ROWI</span>
        <span className={`block text-[11px] ${light ? "text-white/70" : "text-muted"}`}>
          Rahmah Orphans &amp; Widows Initiative
        </span>
      </span>
    </span>
  );
}
