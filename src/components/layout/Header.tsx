"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChannelIcon } from "@/components/ui/icons";
import Img from "@/components/ui/Img";
import { ChannelLink, PageLink, RollLabel } from "@/components/ui/links";
import { CHANNELS, NAV, SITE } from "@/data/site";
import { lockScroll, unlockScroll } from "@/lib/lenis";

const FULLSCREEN_MENU = "(max-width: 1024px)";

/* mounted = 자리만 잡힌 상태(열리기 직전·닫히는 중), open = 펼쳐진 상태 */
type MenuState = "closed" | "mounted" | "open";

export default function Header() {
  const pathname = usePathname();
  const onContact = pathname === "/contact";

  const [menu, setMenu] = useState<MenuState>("closed");
  const [expanded, setExpanded] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const expandedRef = useRef(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const openMenu = () => {
    clearTimeout(closeTimer.current);
    expandedRef.current = true;
    setExpanded(true);
    setHidden(false);
    setMenu("mounted");
    requestAnimationFrame(() => {
      if (!expandedRef.current) return;
      void menuRef.current?.offsetWidth; // 펼치는 움직임이 시작되도록 처음 상태를 먼저 그림
      setMenu("open");
    });
    if (window.matchMedia(FULLSCREEN_MENU).matches) lockScroll();
  };

  const closeMenu = useCallback((returnFocus = false) => {
    if (!expandedRef.current) return;
    expandedRef.current = false;
    setExpanded(false);
    setMenu("mounted");
    unlockScroll();
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMenu("closed"), 260);
    if (returnFocus) btnRef.current?.focus();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu(true);
    };
    const onClick = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!menuRef.current?.contains(t) && !btnRef.current?.contains(t)) closeMenu();
    };
    const mq = window.matchMedia(FULLSCREEN_MENU);
    const onChange = () => closeMenu();
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    mq.addEventListener("change", onChange);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
      mq.removeEventListener("change", onChange);
      clearTimeout(closeTimer.current);
    };
  }, [closeMenu]);

  /* 아래로 내리면 숨고 위로 올리면 다시 나타남 */
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      if (expandedRef.current || y <= 80) setHidden(false);
      else if (y > 120 && y - lastY > 6) setHidden(true);
      else if (lastY - y > 4) setHidden(false);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const contactLabel = (
    <>
      <RollLabel>상담 문의</RollLabel>
      <ArrowUpRight />
    </>
  );

  return (
    <header className={`header${scrolled ? " is-scrolled" : ""}${hidden ? " is-hidden" : ""}`} id="header">
      <div className="header__inner">
        <Link className="header__logo" href="/" aria-label="그날그때 홈">
          {/* 교체: 로고 영문 철자(TAHTDAYTIME) 확인 후 최종 로고 파일로 */}
          <Img src="/brand/logo-black.png" alt="TDTT 그날그때" width={290} height={121} />
        </Link>

        <nav className="gnb" aria-label="주요 메뉴">
          <ul className="gnb__list">
            {NAV.map(({ label, href }) => (
              <li key={label}>
                {/* 메인은 회사 소개를 겸하므로 현재 페이지 표시를 하지 않음 */}
                <PageLink href={href} aria-current={href !== "/" && href === pathname ? "page" : undefined}>
                  {label}
                </PageLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__util">
          {onContact ? (
            <a className="btn-contact" href="#inquiry">
              {contactLabel}
            </a>
          ) : (
            <Link className="btn-contact" href="/contact#inquiry">
              {contactLabel}
            </Link>
          )}
          <button
            ref={btnRef}
            className="btn-allmenu"
            type="button"
            aria-expanded={expanded}
            aria-controls="allmenu"
            aria-label={expanded ? "전체 메뉴 닫기" : "전체 메뉴 열기"}
            onClick={() => (expandedRef.current ? closeMenu() : openMenu())}
          >
            <span className="btn-allmenu__dots" aria-hidden="true">
              {Array.from({ length: 9 }, (_, i) => (
                <i key={i} />
              ))}
            </span>
            <span className="btn-allmenu__close" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* 전체 메뉴: 데스크톱은 오른쪽 드롭다운, 모바일은 전체 화면 */}
      <div
        ref={menuRef}
        className={`allmenu${menu === "open" ? " is-open" : ""}`}
        id="allmenu"
        hidden={menu === "closed"}
        data-lenis-prevent
      >
        <div className="allmenu__inner">
          <nav className="allmenu__gnb" aria-label="전체 메뉴">
            {NAV.map(({ label, href }) => (
              <PageLink key={label} href={href} onClick={href ? () => closeMenu() : undefined}>
                {label}
              </PageLink>
            ))}
          </nav>
          <div className="allmenu__group">
            <p className="allmenu__title">채널</p>
            <ul className="allmenu__channels">
              {CHANNELS.map(({ id, label, href }) => (
                <li key={id}>
                  <ChannelLink href={href}>
                    <span className={`ch-icon ch-icon--${id}`} aria-hidden="true">
                      <ChannelIcon id={id} />
                    </span>
                    {label}
                  </ChannelLink>
                </li>
              ))}
            </ul>
          </div>
          <div className="allmenu__group allmenu__group--contact">
            <p className="allmenu__title">연락처</p>
            {!onContact && (
              <a className="allmenu__tel" href={SITE.phoneHref}>
                {SITE.phone}
              </a>
            )}
            <a className="allmenu__mail" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
