"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "@/components/ui/icons";
import { Photo } from "@/components/ui/Img";
import { REDUCED_MOTION, useMediaQuery, usePageHidden } from "@/lib/hooks";

const SLIDE_MS = 5500;
const PHOTO_MS = 3000;

type Shot = { id: string; alt: string; position?: string };

/* photos가 두 장이면 그 칸 안에서 3초마다 번갈아 나옴 */
const SERVICES: { cat: string; title: string[]; desc: string; items: string[]; photos: Shot[] }[] = [
  {
    cat: "검색 · AI 노출",
    title: ["지역 환자가 찾는 순간,", "먼저 보이도록"],
    desc: "환자는 방문 전에 검색하고, 비교하고, 믿을 이유를 확인합니다. 네이버 플레이스와 지역 블로그, 언론 보도, ChatGPT 같은 AI 검색까지 환자가 병원을 찾는 길 전체를 설계합니다.",
    items: ["네이버 플레이스", "지역 타깃 블로그", "뉴스 기사 배포", "AI 검색 최적화", "리뷰·평판 관리"],
    photos: [{ id: "svc-local-search", alt: "휴대폰 지도 검색에서 우리병원이 첫 번째로 추천된 모습" }],
  },
  {
    cat: "영상 · 촬영",
    title: ["병원의 하루를", "가장 가까이에서"],
    desc: "출근일에 진료실과 병원의 일상을 직접 담습니다. 원장님의 진료 철학이 드러나는 유튜브와 프로필, 드론 전경, 모션그래픽까지 기획부터 편집까지 한 팀이 맡습니다.",
    items: ["유튜브 기획·촬영·편집", "원내·프로필 촬영", "드론 촬영", "모션그래픽"],
    photos: [
      { id: "svc-doctor", alt: "진료실에서 환자의 이야기를 듣는 원장님" },
      { id: "svc-treatment", alt: "보호구를 쓰고 환자를 진료하는 치과 의사", position: "50% 25%" },
    ],
  },
  {
    cat: "광고 · DB",
    title: ["올 수 있는 환자에게만", "보여 주는 광고"],
    desc: "병원을 중심으로 실제 내원이 가능한 지역의 환자에게 광고를 보여 줍니다. 상담으로 이어지는 랜딩페이지와 의료광고 심의 준비까지 함께 진행합니다.",
    items: ["메타·유튜브 광고 운영", "지역 반경 타깃팅", "상담형 랜딩페이지", "의료광고 심의 대행"],
    photos: [{ id: "svc-local-ads", alt: "태블릿 지도에서 병원 반경 안의 환자만 골라 상담 신청으로 연결하는 모습" }],
  },
  {
    cat: "홈페이지 · 앱",
    title: ["예약이 쉬운 홈페이지,", "성과가 보이는 앱"],
    desc: "어떤 기기에서도 빠르고 예약과 상담이 쉬운 홈페이지를 만듭니다. 성과를 언제든 확인하는 전용 모니터링 앱과 병원 업무를 돕는 프로그램도 직접 개발합니다.",
    items: ["반응형 홈페이지", "예약·상담 화면 설계", "전용 모니터링 앱", "병원 업무 프로그램"],
    photos: [{ id: "svc-homepage", alt: "노트북 화면에 띄운 실제 병원 홈페이지" }],
  },
  {
    cat: "브랜딩 · 디자인",
    title: ["병원의 첫인상을", "하나의 톤으로"],
    desc: "브랜드 아이덴티티부터 원내 안내물과 인쇄물, 시즌 이벤트까지 병원이 환자에게 보여 주는 모든 장면을 하나의 톤으로 맞춥니다.",
    items: ["브랜드 아이덴티티", "원내 안내물·인쇄물", "이벤트 기획", "포토그래피"],
    photos: [{ id: "svc-posters", alt: "병원 대기실 벽에 걸린 연세척병원 어린이날·설날·10월 진료 안내 포스터 3장" }],
  },
];

const two = (n: number) => String(n).padStart(2, "0");

/* 5.5초마다 자동 전환. 진행 바의 CSS 애니메이션이 끝나면 다음 장으로 넘어가므로,
   일시정지는 is-paused(animation-play-state)로 함 */
export default function ServicesSlider() {
  const [index, setIndex] = useState(0);
  const [shot, setShot] = useState(0);
  const [inView, setInView] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [keyFocus, setKeyFocus] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);

  const reduced = useMediaQuery(REDUCED_MOTION);
  const pageHidden = usePageHidden();
  const paused = !inView || hovering || keyFocus || pageHidden;

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(box);
    return () => io.disconnect();
  }, []);

  const move = (step: number) => {
    setIndex((i) => (i + step + SERVICES.length) % SERVICES.length);
    setShot(0);
  };

  /* 마우스를 올려 자동 넘김이 멈춰 있어도 사진은 계속 번갈아 보여 줌 */
  const shots = SERVICES[index].photos.length;
  useEffect(() => {
    if (shots < 2 || reduced || pageHidden || !inView) return;
    const timer = setInterval(() => setShot((n) => (n + 1) % shots), PHOTO_MS);
    return () => clearInterval(timer);
  }, [index, shots, reduced, pageHidden, inView]);

  return (
    <section className="services section" aria-labelledby="services-title">
      <div className="container">
        <h2 className="section-title section-title--center" id="services-title" data-reveal>
          그날그때의 주요 서비스
        </h2>

        {/* 마우스를 올렸거나 키보드로 들어왔을 때만 멈춤 (터치로 누른 뒤에는 계속 넘어감) */}
        <div
          ref={boxRef}
          className={`svc${paused ? " is-paused" : ""}${reduced ? " is-static" : ""}`}
          style={{ "--svc-duration": `${SLIDE_MS}ms` } as React.CSSProperties}
          onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)}
          onPointerLeave={() => setHovering(false)}
          onFocus={(e) => setKeyFocus(e.target.matches(":focus-visible"))}
          onBlur={() => setKeyFocus(false)}
        >
          <div
            className="svc__figure"
            onTouchStart={(e) => {
              touchX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 40) move(dx < 0 ? 1 : -1);
              touchX.current = null;
            }}
          >
            <ul className="svc__track" style={{ transform: `translateX(-${index * 100}%)` }}>
              {SERVICES.map(({ cat, photos }, i) => (
                <li key={cat} className="svc__photo" aria-hidden={i !== index}>
                  {photos.map(({ id, alt, position }, k) => {
                    const on = k === (i === index ? shot : 0);
                    return (
                      <Photo
                        key={id}
                        id={id}
                        alt={alt}
                        className={on ? "is-on" : undefined}
                        aria-hidden={!on}
                        style={position ? { objectPosition: position } : undefined}
                        sizes="(max-width: 767px) 90vw, (max-width: 1024px) 50vw, 560px"
                        width={1200}
                        height={1200}
                      />
                    );
                  })}
                </li>
              ))}
            </ul>
            <ol className="svc__progress" aria-hidden="true">
              {SERVICES.map(({ cat }, i) => (
                <li
                  key={cat}
                  className={i === index ? "is-active" : i < index ? "is-done" : undefined}
                  onAnimationEnd={(e) => {
                    if (e.animationName === "svc-progress" && !reduced) move(1);
                  }}
                />
              ))}
            </ol>
          </div>

          <div className="svc__panel">
            <div className="svc__bodies" aria-live="polite">
              {SERVICES.map(({ cat, title, desc, items }, i) => (
                <div key={cat} className={`svc__body${i === index ? " is-active" : ""}`} aria-hidden={i !== index}>
                  <p className="svc__cat">
                    <span>{two(i + 1)}</span>
                    {cat}
                  </p>
                  <h3 className="svc__title">
                    {title[0]}
                    <br />
                    {title[1]}
                  </h3>
                  <p className="svc__desc">{desc}</p>
                  <ul className="svc__items">
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="svc__foot">
              <Link className="text-link" href="/services">
                서비스 자세히 보기
                <ArrowRight />
              </Link>
              <div className="svc__nav">
                <span className="svc__count">
                  <b className="svc__current">{two(index + 1)}</b> / {two(SERVICES.length)}
                </span>
                <button className="svc__btn svc__prev" type="button" aria-label="이전 서비스" onClick={() => move(-1)}>
                  <ChevronLeft />
                </button>
                <button className="svc__btn svc__next" type="button" aria-label="다음 서비스" onClick={() => move(1)}>
                  <ChevronRight />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
