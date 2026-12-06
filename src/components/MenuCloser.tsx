"use client";

import { useEffect } from "react";

// The header stays mounted across client-side navigation, so the mobile menu popover
// would stay open over the new page. Close it when any link inside it is tapped.
export function MenuCloser() {
  useEffect(() => {
    const nav = document.getElementById("mobile-nav");
    const close = (e: MouseEvent) => {
      if ((e.target as Element).closest("a") && nav?.matches(":popover-open")) nav.hidePopover();
    };
    nav?.addEventListener("click", close);
    return () => nav?.removeEventListener("click", close);
  }, []);
  return null;
}
