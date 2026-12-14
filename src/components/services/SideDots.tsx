"use client";

import { useEffect, useState } from "react";

export type DotSection = { id: string; label: string; dark?: boolean };

/* 왼쪽에 고정된 섹션 표시 (넓은 화면 전용) */
export default function SideDots({ sections }: { sections: DotSection[] }) {
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter((el) => el !== null);
    if (els.length === 0) return;

    const update = () => {
      const show =
        els[0].getBoundingClientRect().top < window.innerHeight * 0.65 &&
        els[els.length - 1].getBoundingClientRect().bottom > 120;
      setVisible(show);
      if (!show) return;
      const mid = window.innerHeight * 0.45;
      setActive(Math.max(0, els.findLastIndex((el) => el.getBoundingClientRect().top <= mid)));
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [sections]);

  return (
    <nav
      className={`side-dots${visible ? " is-visible" : ""}${sections[active].dark ? " is-dark" : ""}`}
      aria-label="서비스 섹션 탐색"
    >
      {sections.map(({ id, label }, i) => (
        <a
          key={id}
          href={`#${id}`}
          className={i === active ? "is-active" : undefined}
          aria-current={i === active ? "location" : undefined}
        >
          <span className="side-dots__bar" aria-hidden="true" />
          <span className="side-dots__label">{label}</span>
        </a>
      ))}
    </nav>
  );
}
