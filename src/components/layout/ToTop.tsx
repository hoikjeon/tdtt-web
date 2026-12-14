"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "@/components/ui/icons";
import { REDUCED_MOTION } from "@/lib/hooks";
import { getLenis } from "@/lib/lenis";

export default function ToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toTop = () => {
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0, { duration: 1.2 });
    else window.scrollTo({ top: 0, behavior: window.matchMedia(REDUCED_MOTION).matches ? "auto" : "smooth" });
  };

  return (
    <button className={`to-top${visible ? " is-visible" : ""}`} type="button" aria-label="맨 위로" onClick={toTop}>
      <ArrowUp />
    </button>
  );
}
