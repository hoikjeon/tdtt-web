"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Img, { Photo } from "@/components/ui/Img";
import { REDUCED_MOTION } from "@/lib/hooks";

const START = 9 * 60;
const END = 18 * 60;

const smooth = (a: number, b: number, x: number) => {
  const k = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return k * k * (3 - 2 * k);
};

const clockText = (minutes: number) => {
  const m = Math.round(minutes / 10) * 10;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
};

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const clockRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef<HTMLElement>(null);
  const timeRef = useRef<HTMLElement>(null);
  const weekTimeRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const stage = stageRef.current;
    const card = cardRef.current;
    const clock = clockRef.current;
    const stateEl = stateRef.current;
    const timeEl = timeRef.current;
    const weekEl = weekTimeRef.current;
    if (!hero || !stage || !card || !clock || !stateEl || !timeEl || !weekEl) return;

    stage.dataset.ready = "true";
    if (window.matchMedia(REDUCED_MOTION).matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const renderClock = (minutes: number) => {
      const text = clockText(minutes);
      if (timeEl.textContent !== text) {
        timeEl.textContent = text;
        weekEl.textContent = text;
      }
      clock.style.setProperty("--day", ((minutes - START) / (END - START)).toFixed(3));
    };
    const setState = (label: string, off: boolean) => {
      stateEl.textContent = label;
      clock.classList.toggle("is-off", off);
    };
    // 배경: 14시 무렵부터 밤 사진이 겹쳐지기 시작해 18시에 완전히 밤. 노을빛은 16시 무렵 가장 진하고 18시엔 0
    const renderScene = (p: number) => {
      card.style.setProperty("--night", smooth(0.55, 1, p).toFixed(3));
      card.style.setProperty("--dusk", Math.max(0, 1 - Math.abs(p - 0.8) / 0.2).toFixed(3));
    };

    const ctx = gsap.context(() => {
      /* 카드가 차례로 올라오고, 출입증이 걸림 */
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro
        .from(".hero__layer--back", { y: 50, autoAlpha: 0, duration: 1 })
        .from(".hero__layer--mid", { y: 50, autoAlpha: 0, duration: 1 }, "-=0.82")
        .from(".hero__card", { y: 60, autoAlpha: 0, duration: 1.1 }, "-=0.82")
        .from(".hero__word", { y: 36, autoAlpha: 0, duration: 0.9, stagger: 0.12 }, "-=0.6")
        .from(".pass", { y: -140, rotation: -10, autoAlpha: 0, duration: 1.4, ease: "elastic.out(1, 0.5)" }, "-=0.75");

      const swing = gsap.fromTo(
        ".pass",
        { rotation: -1.6 },
        { rotation: 1.6, duration: 2.8, ease: "sine.inOut", yoyo: true, repeat: -1, paused: true, immediateRender: false },
      );

      /* 출입증 시계: 09:00 출근 → (10분 단위로 흐름) → 18:00 퇴근 → 잠시 멈춤 → 다시 09:00 */
      const t = { m: START };
      const scene = { p: 0 }; // 0 = 낮(09:00), 1 = 밤(18:00)
      const day = gsap
        .timeline({ repeat: -1, paused: true })
        .to(
          t,
          {
            m: END,
            duration: 4.4,
            ease: "power1.inOut",
            onUpdate: () => {
              renderClock(t.m);
              scene.p = (t.m - START) / (END - START);
              renderScene(scene.p);
            },
          },
          1.4, // 09:00(낮)에서 머문 뒤 출발
        )
        .call(() => setState("퇴근", true))
        .to(timeEl, { scale: 1.12, duration: 0.18, yoyo: true, repeat: 1, ease: "power1.out" })
        .to([timeEl, stateEl], { autoAlpha: 0, duration: 0.3 }, "+=2.4") // 18:00(밤)에서 머문 뒤
        .call(() => {
          t.m = START;
          renderClock(START);
          setState("출근", false);
        })
        // 다음 날 아침으로(노을을 거꾸로 지나 해가 뜸)
        .fromTo(
          scene,
          { p: 1 },
          { p: 0, duration: 1.6, ease: "power1.inOut", immediateRender: false, onUpdate: () => renderScene(scene.p) },
          "<",
        )
        .to([timeEl, stateEl], { autoAlpha: 1, duration: 0.3 }, "<0.8");

      const play = () => {
        swing.play();
        day.play();
      };
      const pause = () => {
        swing.pause();
        day.pause();
      };

      // 히어로가 화면에 조금이라도 보이는 동안만 흔들림·시계 재생
      const inView = ScrollTrigger.create({
        trigger: hero,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => {
          if (intro.progress() === 1) (self.isActive ? play : pause)();
        },
      });
      intro.eventCallback("onComplete", () => {
        if (inView.isActive) play();
      });

      // PC에서 스크롤을 시작하면 히어로 카드가 부드럽게 넓어짐
      gsap.matchMedia().add("(min-width: 1025px)", () => {
        const scrollTrigger = () => ({ trigger: stage, start: "top 10%", end: "bottom 20%", scrub: 0.5 });
        gsap.to(".hero__card", { scale: 1.032, borderRadius: 14, ease: "none", scrollTrigger: scrollTrigger() });
        gsap.to(".hero__layer--back", { y: -18, ease: "none", scrollTrigger: scrollTrigger() });
        gsap.to(".hero__layer--mid", { y: -10, ease: "none", scrollTrigger: scrollTrigger() });
      });
    }, hero);

    return () => {
      ctx.revert();
      renderClock(START);
      renderScene(0);
      setState("출근", false);
    };
  }, []);

  return (
    <section ref={heroRef} className="hero" aria-labelledby="hero-title">
      <div ref={stageRef} className="hero__stage">
        <div className="hero__layer hero__layer--back" aria-hidden="true" />
        <div className="hero__layer hero__layer--mid" aria-hidden="true">
          <ul className="hero__week">
            <li>월</li>
            <li className="is-on">
              화{" "}
              <b ref={weekTimeRef} className="hero__week-time">
                09:00
              </b>
            </li>
            <li>수</li>
            <li>목</li>
            <li>금</li>
          </ul>
        </div>

        <div ref={cardRef} className="hero__card">
          {/* 교체: 히어로 낮·밤 사진(hero-day, hero-night). 두 장의 구도가 같아야 자연스러움
              시계가 09:00 → 18:00으로 가는 동안 --night(0~1)만큼 밤 사진이 겹쳐지고, 중간에 --dusk만큼 노을빛이 돎 */}
          <Photo
            id="hero-day"
            className="hero__photo hero__photo--day"
            sizes="100vw"
            alt="맑은 낮의 병원 전경"
            width={1536}
            height={1024}
            loading="eager"
            fetchPriority="high"
          />
          <Photo
            id="hero-night"
            className="hero__photo hero__photo--night"
            sizes="100vw"
            alt=""
            aria-hidden="true"
            width={1536}
            height={1024}
            loading="eager"
          />
          <div className="hero__dusk" aria-hidden="true" />
          <div className="hero__shade" aria-hidden="true" />

          <h1 className="hero__title" id="hero-title">
            <span className="sr-only">병원으로 출근하는 마케팅 팀, 그날그때</span>
            <span className="hero__word hero__word--left" aria-hidden="true">
              병원으로
            </span>
            <span className="hero__word hero__word--right" aria-hidden="true">
              출근합니다.
            </span>
          </h1>
        </div>

        {/* 출입증 카드 */}
        <div className="pass" aria-hidden="true">
          <span className="pass__strap pass__strap--l" />
          <span className="pass__strap pass__strap--r" />
          <div className="pass__card">
            <span className="pass__hole" />
            <p className="pass__label">현장 출입증</p>
            <Img className="pass__logo" src="/brand/logo-black.png" alt="" width={290} height={121} />
            <p className="pass__name">그날그때 마케팅 팀</p>
            <dl className="pass__info">
              <div>
                <dt>매주</dt>
                <dd>화요일</dd>
              </div>
              <div ref={clockRef} className="pass__clock">
                <dt ref={stateRef} className="pass__state">
                  출근
                </dt>
                <dd ref={timeRef} className="pass__time">
                  09:00
                </dd>
              </div>
            </dl>
            <span className="pass__code" />
          </div>
        </div>
      </div>

      <div className="hero__foot container">
        <p className="hero__lead" data-reveal>
          매주 정해진 날, 정해진 시간에 그날그때 팀이 병원으로 출근합니다.
          <br className="pc-only" /> 기획부터 촬영, 콘텐츠, 광고, 홈페이지까지 병원 안에서 시작해 병원 밖으로 알립니다.
        </p>
      </div>
    </section>
  );
}
