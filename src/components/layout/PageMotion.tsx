"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { REDUCED_MOTION } from "@/lib/hooks";
import { getLenis, setLenis } from "@/lib/lenis";

/* 모든 페이지 공통 움직임: 부드러운 스크롤, 페이지 안 바로가기, 스크롤 등장 */
export default function PageMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia(REDUCED_MOTION).matches;
    let stopLenis = () => {};

    if (!reduce) {
      gsap.registerPlugin(ScrollTrigger);
      const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
      const tick = (t: number) => lenis.raf(t * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      setLenis(lenis);
      stopLenis = () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
        setLenis(null);
      };
    }

    // 페이지 안 바로가기(#id): 헤더 높이만큼 띄워서 이동. 본문 바로가기는 기본 동작(포커스 이동) 유지
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      const hash = a?.getAttribute("href") ?? "";
      if (!a || hash.length < 2 || a.classList.contains("skip-link")) return;
      const target = document.querySelector(hash);
      if (!target) return;
      e.preventDefault();
      // 요소를 그대로 넘기면 Lenis가 CSS scroll-margin까지 더해 간격이 두 배가 되므로 위치를 계산해서 넘김
      const headerH = document.querySelector<HTMLElement>(".header")?.offsetHeight ?? 72;
      const top = target.getBoundingClientRect().top + window.scrollY - headerH - 8;
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(top, { duration: 1.1 });
      else window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
      history.replaceState(null, "", hash);
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      stopLenis();
    };
  }, []);

  useEffect(() => {
    // 페이지를 옮기면 이전 페이지에서 이어지던 관성 스크롤을 끊음
    const lenis = getLenis();
    lenis?.stop();
    lenis?.start();

    const els = [...document.querySelectorAll<HTMLElement>("[data-reveal]")];
    if (window.matchMedia(REDUCED_MOTION).matches) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    els.forEach((el) => {
      const siblings = [...(el.parentElement?.children ?? [])].filter((c) => c.hasAttribute("data-reveal"));
      const i = siblings.indexOf(el);
      if (i > 0) el.style.transitionDelay = `${Math.min(i, 4) * 90}ms`;
    });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
