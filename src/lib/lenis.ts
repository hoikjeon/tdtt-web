import type Lenis from "lenis";

/* 부드러운 스크롤 인스턴스는 페이지에 하나뿐이라, 메뉴·작업 보기 창이 스크롤을 멈출 수 있게 공유함 */
let instance: Lenis | null = null;

export const setLenis = (lenis: Lenis | null) => {
  instance = lenis;
};

export const getLenis = () => instance;

export const lockScroll = () => {
  document.documentElement.style.overflow = "hidden";
  instance?.stop();
};

export const unlockScroll = () => {
  document.documentElement.style.overflow = "";
  instance?.start();
};
