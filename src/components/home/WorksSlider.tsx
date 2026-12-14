"use client";

import { useState } from "react";
import type { Swiper as SwiperInstance } from "swiper";
import { A11y, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { ArrowUpRight, ChevronLeft, ChevronRight, ChevronSmall } from "@/components/ui/icons";
import Img, { Photo } from "@/components/ui/Img";
import { PageLink, RollLabel } from "@/components/ui/links";
import { useShuffledWork, WorkOpen } from "@/components/ui/WorkViewer";
import { type Work, WORKS } from "@/data/works";

const COVER_SIZES = "(max-width: 767px) 82vw, 470px";

type Cover = { id: string; alt: string; width: number; height: number };

const CARDS: { work: Work; cover: Cover; shuffle?: boolean }[] = [
  { work: WORKS.web, cover: { id: "cover-web", alt: "병원 홈페이지의 PC 화면과 모바일 화면", width: 1200, height: 833 } },
  { work: WORKS.youtube, cover: { id: "cover-youtube", alt: "유튜브 건강정보 영상 4편의 대표 화면", width: 1200, height: 833 } },
  { work: WORKS.landing, cover: { id: "cover-landing", alt: "척추와 관절 상담 페이지의 모바일 화면", width: 1200, height: 833 } },
  { work: WORKS.motion, cover: { id: "cover-motion", alt: "입원생활 안내 모션그래픽 장면", width: 1200, height: 833 } },
  { work: WORKS.admotion, cover: { id: "work-admotion", alt: "병원 광고 영상 장면", width: 1440, height: 1000 } },
  { work: WORKS.sns, cover: { id: "cover-sns", alt: "병원 인스타그램 건강정보 게시물 6개", width: 1200, height: 833 } },
  { work: WORKS.photo, cover: { id: "cover-photo", alt: "진료실에서 환자와 상담하는 원장님", width: 1440, height: 1000 }, shuffle: true },
  { work: WORKS.drone, cover: { id: "work-shoot", alt: "드론으로 촬영한 병원 외관", width: 1440, height: 1000 } },
];

function CardText({ work }: { work: Work }) {
  return (
    <>
      <h3 className="work-card__title">{work.title}</h3>
      <p className="work-card__meta">{work.desc}</p>
    </>
  );
}

function Card({ work, cover }: { work: Work; cover: Cover }) {
  return (
    <>
      <WorkOpen work={work}>
        <div className="work-card__thumb">
          <Photo {...cover} sizes={COVER_SIZES} />
        </div>
        <CardText work={work} />
      </WorkOpen>
      {work.link && (
        <a
          className="text-link work-card__link"
          href={work.link.href}
          target="_blank"
          rel="noopener"
          aria-label={`${work.link.label} (새 창)`}
        >
          {work.link.label}
          <ArrowUpRight />
        </a>
      )}
    </>
  );
}

function ShuffleCard({ work, cover }: { work: Work; cover: Cover }) {
  const shuffled = useShuffledWork(work);
  const c = shuffled.cover;
  return (
    <WorkOpen work={shuffled.work} onClosed={shuffled.shuffle}>
      <div className="work-card__thumb">
        {c ? (
          <Img
            src={c.src}
            srcSet={c.srcSet}
            sizes={COVER_SIZES}
            alt={c.alt}
            width={c.width}
            height={c.height}
            loading="lazy"
          />
        ) : (
          <Photo {...cover} sizes={COVER_SIZES} />
        )}
      </div>
      <CardText work={work} />
    </WorkOpen>
  );
}

export default function WorksSlider() {
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const syncEdge = (s: SwiperInstance) => setEdge({ start: s.isBeginning, end: s.isEnd });

  return (
    <section className="works section" aria-labelledby="works-title">
      <div className="container works__head">
        <div>
          <h2 className="section-title" id="works-title" data-reveal>
            그날그때가 만든
            <br />
            병원의 장면들
          </h2>
        </div>
        <PageLink className="btn btn--navy btn--more">
          <RollLabel>전체 작업 보기</RollLabel>
          <ChevronSmall />
        </PageLink>
      </div>

      <div className="works__viewport">
        <Swiper
          className="works__slider"
          wrapperTag="ul"
          aria-label="최근 작업"
          modules={[Keyboard, A11y]}
          slidesPerView="auto"
          spaceBetween={24}
          speed={650}
          grabCursor
          watchOverflow
          keyboard={{ enabled: true, onlyInViewport: true }}
          breakpoints={{ 0: { spaceBetween: 14 }, 768: { spaceBetween: 20 }, 1025: { spaceBetween: 24 } }}
          onSwiper={setSwiper}
          onInit={syncEdge}
          onSlideChange={syncEdge}
          onReachEnd={syncEdge}
          onFromEdge={syncEdge}
          onResize={syncEdge}
        >
          {CARDS.map(({ work, cover, shuffle }) => (
            <SwiperSlide key={work.title} tag="li" className="work-card">
              {shuffle ? <ShuffleCard work={work} cover={cover} /> : <Card work={work} cover={cover} />}
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="container works__nav">
          <button
            className={`round-btn works__prev${edge.start ? " swiper-button-disabled" : ""}`}
            type="button"
            aria-label="이전 작업"
            disabled={edge.start}
            onClick={() => swiper?.slidePrev()}
          >
            <ChevronLeft />
          </button>
          <button
            className={`round-btn works__next${edge.end ? " swiper-button-disabled" : ""}`}
            type="button"
            aria-label="다음 작업"
            disabled={edge.end}
            onClick={() => swiper?.slideNext()}
          >
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}
