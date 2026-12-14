export const SITE = {
  phone: "010-8522-9499",
  phoneHref: "tel:01085229499",
  email: "hibestme2@naver.com",
  bizNumber: "741-33-01715",
};

/* href가 없으면 아직 없는 페이지: 누르면 준비 중 안내가 뜸. 페이지를 만든 뒤 주소만 넣으면 됨 */
export type NavItem = { label: string; href?: string };

export const NAV: NavItem[] = [
  { label: "회사 소개", href: "/" },
  { label: "서비스", href: "/services" },
  { label: "포트폴리오" },
  { label: "상담 안내", href: "/contact" },
];

export const FOOTER_NAV: NavItem[] = [
  ...NAV.slice(0, 3),
  { label: "메디컬 EU" },
  ...NAV.slice(3),
];

/* 교체: 실제 채널 주소를 href에 넣으면 새 창 링크로 바뀜 */
export type ChannelId = "blog" | "yt" | "ig" | "kakao";

export const CHANNELS: { id: ChannelId; label: string; footerLabel: string; href?: string }[] = [
  { id: "blog", label: "네이버 블로그", footerLabel: "네이버 블로그" },
  { id: "yt", label: "유튜브", footerLabel: "유튜브" },
  { id: "ig", label: "인스타그램", footerLabel: "인스타그램" },
  { id: "kakao", label: "카카오톡 상담", footerLabel: "카카오톡 채널" },
];
