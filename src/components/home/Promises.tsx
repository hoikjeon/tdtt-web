"use client";

import { useEffect, useRef, useState } from "react";
import { Photo } from "@/components/ui/Img";
import { REDUCED_MOTION, useMediaQuery, usePageHidden } from "@/lib/hooks";

const PHOTO_TURN_MS = 4000;

type Shot = { id: string; alt: string };

/* photos가 여러 장이면 4초마다 번갈아 보여 줌 */
const PROMISES: { q: string; a: string; cap: string; photos: Shot[]; video?: string }[] = [
  {
    q: "진료 철학이 그대로 담긴 콘텐츠",
    a: "현장에서 직접 보고 듣고 만들기 때문에, 과장 없는 병원의 진짜 진료 방식이 환자에게 전달됩니다.",
    cap: "진료 철학을 현장에서 직접 보고 담습니다",
    photos: [
      { id: "promise-consult", alt: "진료실에서 환자와 상담하는 원장님" },
      { id: "promise-treatment", alt: "마스크와 보호구를 쓰고 환자를 치료하는 의료진" },
      { id: "promise-explain", alt: "치아 모형으로 환자에게 설명하는 의료진" },
    ],
  },
  {
    q: "지역 환자가 찾을 때 먼저 보이도록",
    a: "네이버 검색부터 ChatGPT 같은 AI 검색까지, 우리 병원 근처 환자가 찾는 길 전체를 설계합니다.",
    cap: "네이버 검색부터 AI 답변까지 노출 경로 설계",
    photos: [{ id: "promise-ai-search", alt: "노트북 AI 검색 화면에서 우리병원이 첫 번째 추천으로 강조된 모습" }],
    video: "/videos/promise-ai-loop",
  },
  {
    q: "의료광고 심의와 품격 있는 결과물",
    a: "게시 전 심의 준비와 표현 점검을 맡아 부담을 덜고, 촬영·디자인·홈페이지를 병원의 품격에 맞게 정돈합니다.",
    cap: "게시 전 심의 준비와 표현 점검을 함께 진행합니다",
    photos: [{ id: "promise-review", alt: "책상 위에서 검토 중인 브로슈어 시안과 체크리스트" }],
  },
  {
    q: "업체 관리 없이 직원처럼 관리합니다",
    a: "블로그, 영상, 광고, 인쇄물 업체를 따로 챙기지 않으셔도 됩니다. 전담 한 팀이 모든 업무를 묶어 처리합니다.",
    cap: "블로그·영상·광고·인쇄물을 한 창구에서 관리합니다",
    photos: [{ id: "promise-onewindow", alt: "하나의 대화창이 열린 휴대폰과 배너·리플릿·태블릿·카메라" }],
  },
  {
    q: "원장님께 바로 보고하는 월간 리포트",
    a: "전용 모니터링 앱과 월간 리포트로 노출·문의 성과를 정리해, 원장님께 바로 보고하실 수 있도록 준비합니다.",
    cap: "월간 리포트와 전용 앱으로 보고 자료를 자동 정리합니다",
    photos: [{ id: "promise-report", alt: "책상 위 월간 리포트 책자와 모니터링 앱이 켜진 태블릿" }],
  },
];

const VIDEO_INDEX = PROMISES.findIndex((p) => p.video);
const VIDEO_SRC = PROMISES[VIDEO_INDEX].video;

const two = (n: number) => String(n).padStart(2, "0");

type DataSaver = Navigator & { connection?: { saveData?: boolean } };

export default function Promises() {
  /* round: 같은 항목을 다시 눌러도 사진과 영상이 처음부터 시작되도록 */
  const [{ active, round }, setActive] = useState({ active: 0, round: 0 });
  const [turn, setTurn] = useState(0);
  const [inView, setInView] = useState(false);
  const [videoOn, setVideoOn] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const playedRound = useRef(-1);

  const reduced = useMediaQuery(REDUCED_MOTION);
  const pageHidden = usePageHidden();
  const current = PROMISES[active];
  const shot = turn % current.photos.length;

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting));
    io.observe(frame);
    return () => io.disconnect();
  }, []);

  /* 안 보이거나 마우스를 올리면 멈춤 */
  useEffect(() => {
    if (reduced || pageHidden || !inView || current.photos.length < 2) return;
    const timer = setInterval(() => {
      if (!frameRef.current?.matches(":hover")) setTurn((t) => t + 1);
    }, PHOTO_TURN_MS);
    return () => clearInterval(timer);
  }, [current, round, reduced, pageHidden, inView]);

  /* 약속 02 영상: 그 항목이 열려 있고 화면에 보일 때만 재생, 열 때마다 처음(타자)부터 */
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const saveData = (navigator as DataSaver).connection?.saveData;
    if (active !== VIDEO_INDEX || !inView || pageHidden || reduced || saveData) {
      video.pause();
      return;
    }
    if (!video.hasAttribute("src"))
      video.src = `${VIDEO_SRC}${window.matchMedia("(max-width: 767px)").matches ? "-640" : ""}.mp4`;
    if (playedRound.current !== round) {
      playedRound.current = round;
      video.currentTime = 0;
    }
    video.play().catch(() => {}); // 재생이 막히면 아래 사진이 그대로 보임
  }, [active, round, inView, pageHidden, reduced]);

  const select = (i: number) => {
    setActive((s) => ({ active: i, round: s.round + 1 }));
    setTurn(0);
  };

  return (
    <section className="promise section" aria-labelledby="promise-title">
      <div className="container">
        <div className="promise__head">
          <h2 className="section-title" id="promise-title" data-reveal>
            진료에만 집중하실 수 있도록,
            <br />
            병원 안에서 한 팀으로 움직입니다
          </h2>
        </div>

        <div className="promise__grid">
          <div className="promise__list">
            {PROMISES.map(({ q, a }, i) => {
              const open = i === active;
              return (
                <div key={q} className={`promise__item${open ? " is-open" : ""}`}>
                  <button
                    className="promise__btn"
                    type="button"
                    aria-expanded={open}
                    aria-controls={`promise-panel-${i + 1}`}
                    onClick={() => select(i)}
                  >
                    <span className="promise__num">{two(i + 1)}</span>
                    <span className="promise__q">{q}</span>
                    <span className="promise__plus" aria-hidden="true" />
                  </button>
                  <div className="promise__body" id={`promise-panel-${i + 1}`} role="region">
                    <div>
                      <p>{a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="promise__visual" data-reveal>
            <div ref={frameRef} className="promise__frame">
              {PROMISES.flatMap(({ photos }, i) =>
                photos.map(({ id, alt }, k) => (
                  <Photo
                    key={id}
                    id={id}
                    className={i === active && k === shot ? "is-on" : undefined}
                    sizes="(max-width: 1024px) 92vw, 560px"
                    alt={alt}
                    width={1200}
                    height={960}
                  />
                )),
              )}
              {/* 재생 중일 때만 보이고, 그 전이나 움직임 줄이기에서는 위 사진이 보임 */}
              <video
                ref={videoRef}
                className={`promise__video${videoOn && active === VIDEO_INDEX ? " is-playing" : ""}`}
                muted
                loop
                playsInline
                preload="none"
                disablePictureInPicture
                disableRemotePlayback
                aria-hidden="true"
                onPlaying={() => setVideoOn(true)}
                onPause={() => setVideoOn(false)}
                onError={() => setVideoOn(false)}
              />
            </div>
            <div className="promise__caption">
              <b className="promise__cap-text">{current.cap}</b>
              <span className="promise__count">
                <b className="promise__cur">{two(active + 1)}</b> / {two(PROMISES.length)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
