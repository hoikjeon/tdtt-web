"use client";

import { useEffect, useRef, useState } from "react";

/* 화면에 들어오면 한 번 재생 */
function usePlayOnView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setPlay(true);
        io.disconnect();
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return { ref, playClass: play ? " is-play" : "" };
}

const POSTS = ["허리디스크, 수술 없이 치료할 수 있을까요?", "오래 앉아 있으면 허리가 아픈 이유", "디스크와 척추관협착증, 어떻게 다를까요?"];

/* 블로그 검색 결과 예시 화면 (가상의 병원명) */
export function SearchMockup() {
  const { ref, playClass } = usePlayOnView<HTMLDivElement>();
  return (
    <div ref={ref} className={`mock-search${playClass}`} data-mock="search">
      <div className="mock-search__bar">
        <span className="mock-search__n">N</span>해운대 허리디스크
      </div>
      <ul className="mock-search__list">
        {POSTS.map((post, i) => (
          <li key={post} className={i === 0 ? "is-top" : undefined}>
            <em>블로그</em>
            <b>{post}</b>
            <span>OO정형외과 · 건강정보</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* AI 답변 예시 화면 (가상의 병원명) */
export function AiMockup() {
  const { ref, playClass } = usePlayOnView<HTMLDivElement>();
  return (
    <div ref={ref} className={`mock-ai${playClass}`} data-mock="ai">
      <p className="mock-ai__q">해운대에서 허리디스크 비수술 치료하는 병원 알려줘</p>
      <div className="mock-ai__a">
        <span className="mock-ai__badge">AI 답변</span>
        <p>
          <b>OO정형외과</b>는 해운대구에 있는 척추·관절 진료 병원으로, 허리디스크 비수술 치료와 관련한 건강정보를 꾸준히
          안내하고 있습니다.
        </p>
        <ul className="mock-ai__src">
          <li>OO정형외과 홈페이지</li>
          <li>OO정형외과 블로그</li>
        </ul>
      </div>
    </div>
  );
}

const TASKS = [
  { dot: "orange", title: "결재 대기 3건", done: "결재 대기 2건", desc: "물품 구매 요청 · 휴가 신청", btn: "결재", btnDone: "완료 ✓" },
  { dot: "navy", title: "재고 부족 알림", done: "발주 요청 완료", desc: "멸균 거즈 · 주사기 5ml", btn: "주문", btnDone: "발주됨 ✓" },
  { dot: "gray", title: "근태 현황", done: "근태 확인 완료", desc: "출근 18명 · 휴가 2명", btn: "보기", btnDone: "확인 ✓" },
];

function Task({ dot, title, done, desc, btn, btnDone }: (typeof TASKS)[number]) {
  const [isDone, setDone] = useState(false);
  return (
    <li className={isDone ? "is-done" : undefined}>
      <i className={`dot dot--${dot}`} />
      <div>
        <b>{isDone ? done : title}</b>
        <span>{desc}</span>
      </div>
      <button className="mock-app__btn" type="button" aria-pressed={isDone} onClick={() => setDone((d) => !d)}>
        {isDone ? btnDone : btn}
      </button>
    </li>
  );
}

/* 병원 전용 프로그램 예시 화면 (버튼을 눌러 체험) */
export function AppMockup() {
  return (
    <div className="mock-app" data-mock="app">
      <div className="mock-app__head">
        <b>오늘의 업무</b>
        <span>화요일 · 눌러서 체험</span>
      </div>
      <ul className="mock-app__list">
        {TASKS.map((task) => (
          <Task key={task.title} {...task} />
        ))}
      </ul>
    </div>
  );
}
