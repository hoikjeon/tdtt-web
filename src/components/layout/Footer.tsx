"use client";

import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { ChannelIcon } from "@/components/ui/icons";
import Img from "@/components/ui/Img";
import { ChannelLink, PageLink } from "@/components/ui/links";
import { CHANNELS, FOOTER_NAV, SITE } from "@/data/site";

const noop = () => () => {};

export default function Footer() {
  const onContact = usePathname() === "/contact";
  const year = useSyncExternalStore(
    noop,
    () => new Date().getFullYear(),
    () => 2026,
  );
  const kakao = CHANNELS.find((c) => c.id === "kakao");

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <Img src="/brand/logo-white.png" alt="TDTT 그날그때" width={290} height={121} />
            <p>
              병원으로 출근하는 마케팅 팀.
              <br />
              병원의 그날, 그때를 기록하고 알립니다.
            </p>
          </div>
          <nav className="footer__col" aria-label="사이트 메뉴">
            <p className="footer__title">메뉴</p>
            <ul>
              {FOOTER_NAV.map(({ label, href }) => (
                <li key={label}>
                  <PageLink href={href}>{label}</PageLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="footer__col footer__col--contact">
            <p className="footer__title">연락처</p>
            <ul>
              {!onContact && (
                <li>
                  <a href={SITE.phoneHref}>{SITE.phone}</a>
                </li>
              )}
              <li>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </li>
              <li>
                <ChannelLink href={kakao?.href}>
                  카카오톡 상담 <span aria-hidden="true">↗</span>
                </ChannelLink>
              </li>
            </ul>
          </div>
          <div className="footer__col footer__col--sns">
            <p className="footer__title">채널</p>
            <ul className="footer__sns">
              {CHANNELS.map(({ id, footerLabel, href }) => (
                <li key={id}>
                  <ChannelLink href={href} aria-label={`${footerLabel} (새 창)`}>
                    {id === "blog" ? <span aria-hidden="true">b</span> : <ChannelIcon id={id} />}
                  </ChannelLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <p className="footer__biz">그날그때 · 사업자등록번호 {SITE.bizNumber}</p>
          {/* 교체: 개인정보처리방침·이용약관 페이지를 만든 뒤 href를 넣음 */}
          <p className="footer__links">
            <PageLink>개인정보처리방침</PageLink>
            <PageLink>이용약관</PageLink>
          </p>
          <p className="footer__copy">© {year} ThatDayTime. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
