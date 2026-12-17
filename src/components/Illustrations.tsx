// Custom illustrations. The brief asks for respectful, non-identifying visuals
// and forbids implying stock imagery shows real ROWI beneficiaries, so we use
// symbolic artwork (hands, home, books, lanterns) rather than photos of people.

const G = { 900: "#0f3a2b", 800: "#14513b", 700: "#1a6449", 100: "#e4efe9", 50: "#f3f8f5" };
const GOLD = { 500: "#c9a24a", 600: "#a67c1e", 100: "#f6edd6" };

// Tiled eight-point star (khatam) lattice, faded towards the bottom.
export function Pattern({ id, color = GOLD[500], opacity = 0.14 }: { id: string; color?: string; opacity?: number }) {
  return (
    <svg
      aria-hidden="true"
      className="anim-drift pointer-events-none absolute -top-14 -left-14 h-[calc(100%+56px)] w-[calc(100%+56px)]"
      style={{ maskImage: "linear-gradient(to bottom, black, transparent 90%)" }}
    >
      <defs>
        <pattern id={id} width="56" height="56" patternUnits="userSpaceOnUse">
          <g fill="none" stroke={color} strokeWidth="1">
            <path d="M14 14H42V42H14Z" />
            <path d="M28 8.2L47.8 28L28 47.8L8.2 28Z" />
            <path d="M28 0V8.2M28 47.8V56M0 28H8.2M47.8 28H56" />
            <circle cx="28" cy="28" r="4" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} opacity={opacity} />
    </svg>
  );
}

function Sparkle({ x, y, r = 6, fill = "#fff", d }: { x: number; y: number; r?: number; fill?: string; d?: number }) {
  const k = r * 0.25;
  return (
    <path
      d={`M${x} ${y - r}Q${x + k} ${y - k} ${x + r} ${y}Q${x + k} ${y + k} ${x} ${y + r}Q${x - k} ${y + k} ${x - r} ${y}Q${x - k} ${y - k} ${x} ${y - r}Z`}
      fill={fill}
      className={d === undefined ? undefined : "anim-twinkle"}
      style={d === undefined ? undefined : ({ "--d": d } as React.CSSProperties)}
    />
  );
}

// Home hero: cupped hands holding a home beneath a mihrab-shaped night sky.
export function HeroArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" className={className} role="img" aria-label="Illustration of cupped hands holding a home under a crescent moon">
      <circle cx="200" cy="210" r="185" fill={GOLD[500]} opacity="0.08" />
      {/* Arch */}
      <path d="M95 350V185a105 105 0 0 1 210 0V350Z" fill={G[700]} />
      <path d="M95 350V185a105 105 0 0 1 210 0V350" fill="none" stroke={GOLD[500]} strokeWidth="3" opacity="0.6" />
      {/* Crescent */}
      <circle cx="255" cy="150" r="24" fill={GOLD[500]} />
      <circle cx="266" cy="142" r="21" fill={G[700]} />
      <Sparkle x={140} y={140} r={7} d={0} />
      <Sparkle x={170} y={110} r={4} fill={GOLD[100]} d={1} />
      <Sparkle x={275} y={210} r={5} d={2} />
      <Sparkle x={125} y={200} r={4} fill={GOLD[100]} d={3} />
      {/* Lantern, swaying from the top of the arch */}
      <g className="anim-sway">
        <path d="M200 80V112" stroke={GOLD[500]} strokeWidth="2" />
        <path d="M190 112h20l-4 8h-12Z" fill={GOLD[500]} />
        <rect x="186" y="120" width="28" height="36" rx="6" fill={GOLD[500]} />
        <rect x="193" y="126" width="14" height="24" rx="4" fill={GOLD[100]} />
        <path d="M190 156h20l-10 12Z" fill={GOLD[500]} />
        {/* Glow under lantern */}
        <circle cx="200" cy="140" r="42" fill={GOLD[100]} opacity="0.08" className="anim-glow" />
      </g>
      {/* Home held in cupped hands, gently floating */}
      <g className="anim-float">
        <path d="M142 262L200 214L258 262Z" fill="#fff" />
        <rect x="152" y="258" width="96" height="70" fill="#fff" />
        <path d="M200 236c-5-4-11-8-11-13a5.5 5.5 0 0 1 11-2.5a5.5 5.5 0 0 1 11 2.5c0 5-6 9-11 13Z" fill={GOLD[500]} />
        <rect x="187" y="290" width="26" height="38" rx="13" fill={GOLD[500]} />
        <rect x="161" y="274" width="18" height="18" rx="3" fill={GOLD[100]} />
        <rect x="221" y="274" width="18" height="18" rx="3" fill={GOLD[100]} />
        {/* Cupped hands */}
        <path d="M80 300c10 20 30 55 120 58c90-3 110-38 120-58c4-8 16-6 14 4c-8 40-50 76-134 76S74 344 66 304c-2-10 10-12 14-4Z" fill={GOLD[500]} />
        <path d="M118 340c20 14 46 20 82 20s62-6 82-20" fill="none" stroke={GOLD[600]} strokeWidth="2" strokeLinecap="round" opacity="0.6" />
        <path d="M200 358v20" stroke={GOLD[600]} strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      </g>
    </svg>
  );
}

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 120 120" role="img" aria-label={label} className="h-full w-full">
      <circle cx="60" cy="60" r="56" fill={GOLD[100]} />
      {children}
    </svg>
  );
}

function OrphanCareArt() {
  return (
    <Frame label="Illustration of an open book and graduation cap">
      <path d="M20 50Q40 42 60 50V90Q40 82 20 90Z" fill="#fff" stroke={G[800]} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M100 50Q80 42 60 50V90Q80 82 100 90Z" fill="#fff" stroke={G[800]} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M28 60q14-4 24 0M28 68q14-4 24 0M68 60q14-4 24 0M68 68q14-4 24 0" stroke={G[100]} strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M60 18L92 30L60 42L28 30Z" fill={G[800]} />
      <path d="M44 36v8c8 6 24 6 32 0v-8" fill={G[700]} />
      <path d="M88 32v14" stroke={GOLD[500]} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="88" cy="48" r="3" fill={GOLD[500]} />
    </Frame>
  );
}

function WidowSupportArt() {
  return (
    <Frame label="Illustration of a seedling growing beside a spool of thread">
      <circle cx="78" cy="36" r="12" fill={GOLD[500]} opacity="0.7" />
      <path d="M60 80V48" stroke={G[800]} strokeWidth="3" strokeLinecap="round" />
      <path d="M60 60C44 60 38 48 38 40C52 40 60 48 60 60Z" fill={G[700]} />
      <path d="M60 52C60 40 70 32 82 32C82 44 74 52 60 52Z" fill={G[800]} />
      <path d="M42 78H78L73 98H47Z" fill={G[800]} />
      <rect x="40" y="74" width="40" height="8" rx="2" fill={G[900]} />
      <rect x="84" y="78" width="16" height="20" rx="2" fill="#fff" stroke={G[800]} strokeWidth="2" />
      <rect x="86" y="82" width="12" height="12" fill={GOLD[500]} />
      <path d="M86 86h12M86 90h12" stroke={GOLD[600]} strokeWidth="1" />
      <path d="M100 88q8 2 6 12" stroke={GOLD[500]} strokeWidth="1.5" fill="none" />
    </Frame>
  );
}

function RamadanArt() {
  return (
    <Frame label="Illustration of a crescent moon, lantern and food pack">
      <circle cx="40" cy="40" r="16" fill={GOLD[500]} />
      <circle cx="47" cy="35" r="14" fill={GOLD[100]} />
      <path d="M78 12V26" stroke={G[800]} strokeWidth="2" />
      <path d="M71 26h14l-3 6h-8Z" fill={G[800]} />
      <rect x="68" y="32" width="20" height="26" rx="5" fill={G[800]} />
      <rect x="73" y="37" width="10" height="16" rx="3" fill={GOLD[500]} />
      <path d="M71 58h14l-7 8Z" fill={G[800]} />
      <rect x="30" y="72" width="60" height="30" rx="4" fill={G[700]} />
      <path d="M30 80H90" stroke={G[900]} strokeWidth="2" />
      <path d="M60 72V102" stroke={GOLD[500]} strokeWidth="4" />
      <path d="M52 72c0-8 16-8 16 0" stroke={GOLD[500]} strokeWidth="3" fill="none" />
      <Sparkle x={24} y={66} r={4} fill={GOLD[500]} />
      <Sparkle x={98} y={60} r={3} fill={GOLD[500]} />
    </Frame>
  );
}

function EmergencyArt() {
  return (
    <Frame label="Illustration of a first-aid kit beneath a sheltering roof">
      <path d="M18 54L60 22L102 54" stroke={G[800]} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="34" y="58" width="52" height="40" rx="6" fill={G[800]} />
      <path d="M50 58v-6a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v6" stroke={G[800]} strokeWidth="4" fill="none" />
      <path d="M60 66v24M48 78h24" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
      <path d="M14 104h22l5-9 7 16 6-11h52" stroke={GOLD[500]} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </Frame>
  );
}

export const programmeArt: Record<string, () => React.ReactElement> = {
  "orphan-care": OrphanCareArt,
  "widow-support": WidowSupportArt,
  "ramadan-eid": RamadanArt,
  emergency: EmergencyArt,
};

// Line icons for the "How your gift works" steps.
const icon = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const stepIcons = {
  give: (
    <svg viewBox="0 0 24 24" className="h-7 w-7" {...icon} aria-hidden="true">
      <path d="M12 11c-2-1.5-4-3-4-5a2 2 0 0 1 4-1a2 2 0 0 1 4 1c0 2-2 3.5-4 5Z" />
      <path d="M3 14h3l4 2h4a1.5 1.5 0 0 1 0 3H9M14 19l5-3a1.5 1.5 0 0 1 2 2l-6 4H6l-3-1" />
    </svg>
  ),
  verify: (
    <svg viewBox="0 0 24 24" className="h-7 w-7" {...icon} aria-hidden="true">
      <rect x="5" y="4" width="14" height="17" rx="2" />
      <path d="M9 4V3h6v1M9 12l2 2 4-4M9 17h6" />
    </svg>
  ),
  deliver: (
    <svg viewBox="0 0 24 24" className="h-7 w-7" {...icon} aria-hidden="true">
      <path d="M3 8l9-5 9 5v8l-9 5-9-5Z" />
      <path d="M3 8l9 5 9-5M12 13v8M7.5 5.5l9 5" />
    </svg>
  ),
  report: (
    <svg viewBox="0 0 24 24" className="h-7 w-7" {...icon} aria-hidden="true">
      <path d="M4 20V4M4 20h16" />
      <path d="M8 16v-4M12 16V8M16 16v-6" />
    </svg>
  ),
};
