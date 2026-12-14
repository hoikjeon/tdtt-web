"use client";

import { useEffect, useState } from "react";

const MESSAGE: Record<string, string> = {
  page: "준비 중인 페이지입니다.",
  channel: "준비 중인 채널입니다.",
};

/* 아직 주소가 없는 링크(data-soon)를 누르면 뜨는 안내 */
export default function Toast() {
  const [text, setText] = useState("");
  const [show, setShow] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLElement>("a[data-soon]");
      if (!a) return;
      e.preventDefault();
      setText(MESSAGE[a.dataset.soon ?? "page"] ?? MESSAGE.page);
      setShow(true);
      clearTimeout(timer);
      timer = setTimeout(() => setShow(false), 2200);
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className={`toast${show ? " is-show" : ""}`} role="status" aria-live="polite">
      {text}
    </div>
  );
}
