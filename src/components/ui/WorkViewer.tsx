"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Close } from "@/components/ui/icons";
import Img from "@/components/ui/Img";
import type { Device, Media, Work } from "@/data/works";
import { REDUCED_MOTION, useMediaQuery } from "@/lib/hooks";
import { lockScroll, unlockScroll } from "@/lib/lenis";

type OpenWork = (work: Work, onClosed?: () => void) => void;

const ViewerContext = createContext<OpenWork>(() => {});

export const useWorkViewer = () => useContext(ViewerContext);

/* 작업 카드를 누르면 열리는 큰 화면. 카드가 있는 페이지를 이 컴포넌트로 감쌈 */
export function WorkViewerProvider({ children }: { children: React.ReactNode }) {
  const [current, setCurrent] = useState<{ work: Work; onClosed?: () => void } | null>(null);

  const open = useCallback<OpenWork>((work, onClosed) => setCurrent({ work, onClosed }), []);
  const close = () => {
    current?.onClosed?.();
    setCurrent(null);
  };

  return (
    <ViewerContext value={open}>
      {children}
      {current && <Viewer work={current.work} onClose={close} />}
    </ViewerContext>
  );
}

const YT_ORIGIN = "https://www.youtube-nocookie.com";

const DEVICES: { id: Device; label: string }[] = [
  { id: "pc", label: "PC" },
  { id: "tablet", label: "태블릿" },
  { id: "mobile", label: "모바일" },
];

/* 실제 사이트를 고른 기기 너비로 불러온 뒤 창 크기에 맞게 줄임. 휴대폰에서는 화면 너비 그대로 */
function liveSize(device: Device, narrow: boolean, W: number, H: number) {
  const [w, maxH] = {
    pc: [Math.min(Math.max(W, 1440), 1920), 1200],
    tablet: [820, 1180],
    mobile: [Math.min(W, narrow ? W : 390), 844],
  }[device];
  const scale = Math.min(1, W / w);
  const h = Math.min(H / scale, maxH);
  return {
    box: { width: w * scale, height: h * scale },
    frame: { width: w, height: h, transform: `scale(${scale})` },
  };
}

const captionOf = (m: Media) => (m.kind === "image" ? m.alt : m.kind === "video" ? "" : m.cap);

function Viewer({ work, onClose }: { work: Work; onClose: () => void }) {
  const { media, link } = work;
  const many = media.length > 1;

  const dialogRef = useRef<HTMLDialogElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef(0);
  const captionsOff = useRef<Window | null>(null);

  const [index, setIndex] = useState(0);
  const [seen, setSeen] = useState<ReadonlySet<number>>(() => new Set([0]));
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const [picked, setPicked] = useState<Device | null>(null);
  /* 첫 항목이 유튜브면 열자마자 재생 */
  const [playing, setPlaying] = useState<number | null>(() =>
    media[0].kind === "youtube" && !window.matchMedia(REDUCED_MOTION).matches ? 0 : null,
  );
  const narrow = useMediaQuery("(max-width: 767px)");

  const active = media[index];
  const live = active.kind === "live" ? active : null;
  /* 바로 가기는 지금 보는 항목의 주소로. 파일로 넣은 영상은 연결할 곳이 없어서 숨김 */
  const linkHref =
    active.kind === "video"
      ? undefined
      : active.kind === "youtube"
        ? `https://youtu.be/${active.id}`
        : (active.url ?? link?.href);
  const deviceOf = (m: Extract<Media, { kind: "live" }>): Device => (narrow ? "mobile" : (picked ?? m.device));

  useEffect(() => {
    const dialog = dialogRef.current;
    const track = trackRef.current;
    if (!dialog || !track) return;
    if (!dialog.open) dialog.showModal();
    lockScroll();

    const measure = () => {
      track.scrollLeft = indexRef.current * track.clientWidth;
      setSize({ w: track.clientWidth, h: track.clientHeight });
    };
    const ro = new ResizeObserver(measure);
    ro.observe(track);

    if (!window.matchMedia(REDUCED_MOTION).matches) {
      track.firstElementChild?.querySelector("video")?.play().catch(() => {}); // 첫 항목일 때만. 막히면 재생 버튼으로 시작
    }
    return () => {
      ro.disconnect();
      unlockScroll();
    };
  }, []);

  /* 영상 안에 자막이 이미 있어서, 재생이 시작되면 겹쳐 나오는 유튜브 자동 자막을 끔 (플레이어에서 다시 켤 수 있음) */
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      const frame = trackRef.current?.querySelector<HTMLIFrameElement>("iframe[data-yt-frame]")?.contentWindow;
      if (!frame || e.origin !== YT_ORIGIN || e.source !== frame || captionsOff.current === frame) return;
      if (!/"playerState":1\b/.test(String(e.data))) return;
      captionsOff.current = frame;
      frame.postMessage('{"event":"command","func":"unloadModule","args":["captions"]}', YT_ORIGIN);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  const onScroll = () => {
    const track = trackRef.current;
    if (!track?.clientWidth) return;
    const i = Math.max(0, Math.min(media.length - 1, Math.round(track.scrollLeft / track.clientWidth)));
    if (i === indexRef.current) return;
    indexRef.current = i;
    setIndex(i);
    setSeen((s) => (s.has(i) ? s : new Set(s).add(i)));
    setPlaying(null); // 다른 영상으로 넘기면 멈추고 대표 화면으로 되돌림
    track.querySelectorAll("video").forEach((v) => v.pause());
  };

  const go = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({
      left: Math.max(0, Math.min(media.length - 1, i)) * track.clientWidth,
      behavior: window.matchMedia(REDUCED_MOTION).matches ? "auto" : "smooth",
    });
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!many || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
    e.preventDefault();
    go(index + (e.key === "ArrowRight" ? 1 : -1));
  };

  const renderMedia = (m: Media, i: number) => {
    if (m.kind === "image")
      return (
        <Img
          src={m.src}
          srcSet={m.srcSet}
          sizes={m.srcSet && "(max-width: 767px) 92vw, 1400px"}
          alt={m.alt}
          width={m.width}
          height={m.height}
          loading={i > 1 ? "lazy" : "eager"}
        />
      );
    if (m.kind === "video")
      return (
        <video
          src={m.src}
          poster={m.poster}
          aria-label={m.label}
          controls
          playsInline
          loop={m.loop}
          preload="metadata"
        />
      );
    if (m.kind === "youtube")
      return playing === i ? (
        <iframe
          data-yt-frame
          src={`${YT_ORIGIN}/embed/${m.id}?autoplay=1&enablejsapi=1&rel=0&playsinline=1`}
          title={m.cap}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          onLoad={(e) => e.currentTarget.contentWindow?.postMessage('{"event":"listening"}', YT_ORIGIN)}
        />
      ) : (
        <button
          className="viewer__yt"
          type="button"
          data-yt
          aria-label={`영상 재생: ${m.cap}`}
          onClick={() => setPlaying(i)}
        >
          <Img src={m.poster} alt="" width={1280} height={720} />
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
          </svg>
        </button>
      );
    const fit = size && liveSize(deviceOf(m), narrow, size.w, size.h);
    return (
      <div className="viewer__live" style={fit?.box}>
        {fit && seen.has(i) && <iframe title={m.cap} src={m.url} style={fit.frame} />}
      </div>
    );
  };

  return (
    <dialog
      ref={dialogRef}
      className="viewer"
      aria-labelledby="viewer-title"
      data-lenis-prevent
      onClose={onClose}
      onKeyDown={onKeyDown}
    >
      <div className="viewer__bar">
        <div>
          <h2 className="viewer__title" id="viewer-title">
            {work.title}
          </h2>
          <p className="viewer__desc">{work.desc}</p>
        </div>
        {link && linkHref && (
          <a
            className="viewer__link"
            href={linkHref}
            target="_blank"
            rel="noopener"
            aria-label={`${link.label} (새 창)`}
          >
            {link.label}
            <ArrowUpRight />
          </a>
        )}
        <button
          className="viewer__btn viewer__close"
          type="button"
          aria-label="닫기"
          onClick={() => dialogRef.current?.close()}
        >
          <Close />
        </button>
      </div>

      <div ref={trackRef} className="viewer__track" onScroll={onScroll}>
        {media.map((m, i) => (
          <div
            key={i}
            className="viewer__slide"
            onClick={(e) => {
              if (e.target === e.currentTarget) dialogRef.current?.close(); // 빈 곳을 누르면 닫힘
            }}
          >
            {renderMedia(m, i)}
          </div>
        ))}
      </div>

      <div className="viewer__foot">
        <p className="viewer__cap" aria-live="polite">
          {captionOf(active)}
        </p>
        <div className="viewer__devices" role="group" aria-label="화면 크기" hidden={!live || narrow}>
          {DEVICES.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={live ? deviceOf(live) === id : false}
              onClick={() => setPicked(id)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="viewer__nav" hidden={!many}>
          <button
            className="viewer__btn viewer__prev"
            type="button"
            aria-label="이전 화면"
            disabled={index === 0}
            onClick={() => go(index - 1)}
          >
            <ChevronLeft />
          </button>
          <span className="viewer__count">
            {index + 1} / {media.length}
          </span>
          <button
            className="viewer__btn viewer__next"
            type="button"
            aria-label="다음 화면"
            disabled={index === media.length - 1}
            onClick={() => go(index + 1)}
          >
            <ChevronRight />
          </button>
        </div>
      </div>
    </dialog>
  );
}

type WorkOpenProps = { work: Work; className?: string; children: React.ReactNode; onClosed?: () => void };

/* 누르면 크게 보기를 여는 링크. Ctrl·⌘·Shift 클릭은 원래 주소를 새 탭으로 엶 */
export function WorkOpen({ work, className, children, onClosed }: WorkOpenProps) {
  const open = useWorkViewer();
  return (
    <a
      className={className}
      href={work.href}
      aria-haspopup="dialog"
      onClick={(e) => {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        open(work, onClosed);
      }}
    >
      {children}
    </a>
  );
}

/* 사진 순서를 섞고, 맨 앞 사진을 카드 대표 사진으로 씀. 닫을 때마다 다시 섞음 */
export function useShuffledWork(work: Work) {
  const [order, setOrder] = useState<Media[] | null>(null);
  const lastCover = useRef(work.media[0]);

  const shuffle = useCallback(() => {
    const list = [...work.media];
    for (let i = list.length - 1; i > 0; i--) {
      const k = Math.floor(Math.random() * (i + 1));
      [list[i], list[k]] = [list[k], list[i]];
    }
    const first = list.findIndex((m) => m !== lastCover.current && !(m.kind === "image" && m.noCover));
    list.unshift(...list.splice(first, 1));
    lastCover.current = list[0];
    setOrder(list);
  }, [work]);

  useEffect(() => {
    const frame = requestAnimationFrame(shuffle);
    return () => cancelAnimationFrame(frame);
  }, [shuffle]);

  const cover = order?.[0];
  return {
    work: useMemo(() => (order ? { ...work, media: order } : work), [work, order]),
    cover: cover?.kind === "image" ? cover : null,
    shuffle,
  };
}
