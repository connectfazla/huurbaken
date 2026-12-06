"use client";

import { MotionConfig } from "motion/react";

// Motion honours the visitor's reduced-motion setting: no movement, opacity only.
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
