"use client";

import { useEffect, useRef, useState } from "react";
import Img, { Photo } from "@/components/ui/Img";
import { WorkOpen } from "@/components/ui/WorkViewer";
import { type Media, PHOTOS, SNS_FEEDS, type Work, WORKS } from "@/data/works";
import { REDUCED_MOTION, useMediaQuery, usePageHidden } from "@/lib/hooks";

const SIZES = "(max-width: 767px) 92vw, 560px";

type Props = {
  work: keyof typeof WORKS;
  photo: { id: string; alt: string; width: number; height: number };
};

export function WorkMedia({ work, photo }: Props) {
  return (
    <WorkOpen work={WORKS[work]} className="sv__open">
      <Photo {...photo} sizes={SIZES} />
    </WorkOpen>
  );
}

type Slide = {
  image: { src: string; srcSet?: string; alt: string; width: number; height: number };
  /** 이 화면에서 눌렀을 때 먼저 보여 줄 항목 */
  media: Media[];
  /** 새 탭으로 열 때의 주소. 없으면 작업의 href */
  href?: string;
};

type TurningProps = {
  work: Work;
  slides: Slide[];
  every: number;
  /** 영상이면 재생 표시를 얹음 */
  play?: boolean;
};

/* 여러 장을 처음부터 끝까지 반복해서 보여 줌. 누르면 지금 보이는 것부터 크게 열림 */
function TurningMedia({ work, slides, every, play }: TurningProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [turn, setTurn] = useState(0);
  const [inView, setInView] = useState(false);
  const reduced = useMediaQuery(REDUCED_MOTION);
  const pageHidden = usePageHidden();
  const on = turn % slides.length;

  useEffect(() => {
    const frame = ref.current;
    if (!frame) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting));
    io.observe(frame);
    return () => io.disconnect();
  }, []);

  /* 안 보이거나 마우스를 올리면 멈추고, 다음 사진이 아직 안 받아졌으면 한 번 더 기다림 */
  useEffect(() => {
    if (reduced || pageHidden || !inView) return;
    const timer = setInterval(() => {
      const frame = ref.current;
      if (!frame || frame.matches(":hover")) return;
      if (frame.querySelectorAll("img")[(on + 1) % slides.length]?.complete) setTurn((t) => t + 1);
    }, every);
    return () => clearInterval(timer);
  }, [on, slides, every, reduced, pageHidden, inView]);

  const media = [...slides.slice(on), ...slides.slice(0, on)].flatMap((s) => s.media);

  return (
    <WorkOpen work={{ ...work, media, href: slides[on].href ?? work.href }} className="sv__open">
      <div ref={ref} className="sv__turn">
        {/* 처음부터 다 받지 않고 다음 한 장까지만 미리 받음 */}
        {slides.slice(0, turn + 2).map(({ image }, i) => (
          <Img
            key={image.src}
            {...image}
            className={i === on ? "is-on" : undefined}
            aria-hidden={i !== on}
            sizes={SIZES}
            loading="lazy"
          />
        ))}
        {play && (
          <span className="sv__play" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" fill="currentColor" />
            </svg>
          </span>
        )}
      </div>
    </WorkOpen>
  );
}

const PHOTO_SLIDES: Slide[] = PHOTOS.map((p) => ({
  image: { src: p.src, srcSet: p.srcSet, alt: p.alt, width: p.width, height: p.height },
  media: [p],
  href: p.src,
}));

export const PhotoShootMedia = () => <TurningMedia work={WORKS.photo} slides={PHOTO_SLIDES} every={3000} />;

const SNS_SLIDES: Slide[] = SNS_FEEDS.map(({ cover: { id, alt }, media }) => ({
  image: {
    src: `/images/${id}.webp`,
    srcSet: `/images/${id}-480.webp 480w, /images/${id}-960.webp 960w, /images/${id}.webp 1200w`,
    alt,
    width: 1200,
    height: 960,
  },
  media,
}));

const YOUTUBE_SLIDES: Slide[] = WORKS.interview.media.map((m) => ({
  image: { src: m.poster, alt: `영상 재생: ${m.kind === "video" ? m.label : m.cap}`, width: 1280, height: 720 },
  media: [m],
  href: m.kind === "video" ? m.src : `https://youtu.be/${m.id}`,
}));

export const YoutubeMedia = () => (
  <TurningMedia work={WORKS.interview} slides={YOUTUBE_SLIDES} every={4000} play />
);

export const SnsMedia = () => <TurningMedia work={WORKS.sns} slides={SNS_SLIDES} every={4000} />;
