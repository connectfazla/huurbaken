// One stroke family: 1.8px, round caps, 24px grid.
type P = { size?: number; className?: string };
const base = (size = 20) => ({
  width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
  strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true,
});

export const Check = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M5 12.5 10 17l9-10" /></svg>
);
export const Minus = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M6 12h12" /></svg>
);
export const Shield = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6l-7-3Z" /><path d="m9 12 2 2 4-4" /></svg>
);
export const Arrow = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const Phone = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" /></svg>
);
export const Users = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18.5 20a6.5 6.5 0 0 0-2.5-5.1" /></svg>
);
export const NoFee = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><circle cx="12" cy="12" r="9" /><path d="M15 8.5a4 4 0 1 0 0 7M7.5 11h6M7.5 13.5h6M5.6 5.6l12.8 12.8" /></svg>
);
export const Wrench = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M14.5 5.5a4 4 0 0 0 4.9 4.9l-9 9a2.1 2.1 0 0 1-3-3l9-9a4 4 0 0 1-1.9-1.9Z" /><path d="M14.5 5.5 17 3l4 4-2.5 2.5" /></svg>
);
export const Stamp = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M9 3h6l-1 7h-4L9 3ZM5 14h14v3H5zM7 20h10" /></svg>
);
export const Menu = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M4 8h16M4 16h16" /></svg>
);
export const Close = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M6 6l12 12M18 6 6 18" /></svg>
);
export const Chevron = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="m6 9 6 6 6-6" /></svg>
);
