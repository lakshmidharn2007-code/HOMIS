export function HOMISLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary text-white shadow-soft">
        <svg aria-hidden="true" className="h-8 w-8" viewBox="0 0 64 64" role="img">
          <path d="M32 7 12 16v15c0 13.5 8.4 22.4 20 26 11.6-3.6 20-12.5 20-26V16L32 7Z" fill="currentColor" opacity="0.95" />
          <path d="M29 18h6v11h11v6H35v11h-6V35H18v-6h11V18Z" fill="#ffffff" />
          <path d="M16 47c4.2 5.1 9.5 8.4 16 10 6.5-1.6 11.8-4.9 16-10H16Z" fill="#99f6e4" opacity="0.9" />
        </svg>
      </div>
      {!compact ? (
        <div>
          <p className="text-lg font-bold leading-none text-ink">HOMIS</p>
          <p className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
            Hospital Management and Information System
          </p>
        </div>
      ) : null}
    </div>
  );
}

