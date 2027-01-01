export function SlantedDivider({ label }: { label: string }) {
  return (
    <div
      aria-hidden="true"
      className="relative flex items-center justify-center gap-2 overflow-hidden border-b border-zinc-200 bg-zinc-50 py-3.5 transition-colors dark:border-white/10 dark:bg-[#08080b]"
    >
      <div className="h-px flex-1 bg-zinc-200 dark:bg-white/10" />
      <div className="flex items-center gap-1.5 px-2.5">
        <span className="block h-3.5 w-[4px] -skew-x-[24deg] bg-orange-500" />
        <span className="block h-3.5 w-[4px] -skew-x-[24deg] bg-orange-500/70" />
        <span className="block h-3.5 w-[4px] -skew-x-[24deg] bg-orange-500/40" />
      </div>
      <span className="text-[11px] font-bold tracking-[0.24em] text-zinc-500 uppercase dark:text-zinc-400">
        {label}
      </span>
      <div className="flex items-center gap-1.5 px-2.5">
        <span className="block h-3.5 w-[4px] -skew-x-[24deg] bg-orange-500/40" />
        <span className="block h-3.5 w-[4px] -skew-x-[24deg] bg-orange-500/70" />
        <span className="block h-3.5 w-[4px] -skew-x-[24deg] bg-orange-500" />
      </div>
      <div className="h-px flex-1 bg-zinc-200 dark:bg-white/10" />
    </div>
  );
}

export function BlueprintGrid() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 mx-auto max-w-7xl border-x border-zinc-200/70 dark:border-white/[0.06]"
    >
      <div className="absolute inset-y-0 left-1/3 hidden w-px bg-zinc-200/70 dark:bg-white/[0.06] md:block" />
      <div className="absolute inset-y-0 left-2/3 hidden w-px bg-zinc-200/70 dark:bg-white/[0.06] md:block" />
    </div>
  );
}

export function CornerTicks({
  colorClassName = "border-orange-500",
}: {
  colorClassName?: string;
} = {}) {
  return (
    <span aria-hidden="true" className="pointer-events-none">
      <span
        className={`absolute -top-px -left-px h-3 w-3 border-t-2 border-l-2 ${colorClassName}`}
      />
      <span
        className={`absolute -top-px -right-px h-3 w-3 border-t-2 border-r-2 ${colorClassName}`}
      />
      <span
        className={`absolute -bottom-px -left-px h-3 w-3 border-b-2 border-l-2 ${colorClassName}`}
      />
      <span
        className={`absolute -bottom-px -right-px h-3 w-3 border-b-2 border-r-2 ${colorClassName}`}
      />
    </span>
  );
}

export function AirflowBackdrop() {
  return (
    <svg
      viewBox="0 0 1440 420"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14] dark:opacity-[0.22]"
    >
      <path
        d="M-40 310 C 310 120, 620 340, 980 150 S 1310 90, 1480 180"
        stroke="#f97316"
        strokeWidth="1.2"
      />
      <path
        d="M-40 350 C 330 160, 640 380, 1000 190 S 1330 130, 1480 220"
        stroke="#f97316"
        strokeWidth="0.85"
        opacity="0.6"
      />
      <path
        d="M-40 270 C 290 80, 600 300, 960 110 S 1290 50, 1480 140"
        stroke="currentColor"
        strokeWidth="0.8"
        opacity="0.3"
      />
    </svg>
  );
}
