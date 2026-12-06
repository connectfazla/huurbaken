// Mark: a gable (the rented building) holding a lit bell button (the beacon, "baken").
export function LogoMark({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" className={className}>
      <path d="M20 3 37 15.6V35.5a1.5 1.5 0 0 1-1.5 1.5h-31A1.5 1.5 0 0 1 3 35.5V15.6Z" fill="#173A2E" />
      <circle cx="20" cy="24.5" r="8" fill="#E7EEE9" />
      <circle cx="20" cy="24.5" r="5" fill="#E0892B" />
    </svg>
  );
}

export function Logo({ label }: { label: string }) {
  return (
    <span className="logo" aria-label={label}>
      <LogoMark />
      <span className="logo-word" aria-hidden="true">Huurbaken</span>
    </span>
  );
}
