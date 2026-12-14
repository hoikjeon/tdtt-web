/* 서비스 바로가기. 아이콘마다 강조 색으로 칠하는 부분(sv-nav__accent)이 하나씩 있음 */
const accent = { className: "sv-nav__accent" };

const LINKS = [
  {
    id: "sv-web",
    label: "홈페이지 제작",
    icon: (
      <>
        <rect x="3" y="5" width="29" height="23" rx="3" />
        <path d="M3 11h29m-24 6h9m-9 5h5" />
        <path {...accent} d="m22 17 1 13 3.5-4.6 5.5-1.7Z" />
      </>
    ),
  },
  {
    id: "sv-blog",
    label: "블로그 관리",
    icon: (
      <>
        <path d="M19 5H7a2 2 0 0 0-2 2v22a2 2 0 0 0 2 2h18a2 2 0 0 0 2-2v-8M10 12h7m-7 6h4m-4 7h5" />
        <path {...accent} d="m19 19 9-12a2.5 2.5 0 0 1 4 3l-9 12-5 2Z" />
      </>
    ),
  },
  {
    id: "sv-sns",
    label: "SNS 관리",
    icon: (
      <>
        <path d="M8 5h15a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4H12l-7 5v-6a4 4 0 0 1-2-3V9a4 4 0 0 1 5-4Zm1 8h2m4 0h2" />
        <path
          {...accent}
          d="M21 16h8a3 3 0 0 1 3 3v6a3 3 0 0 1-2 3v4l-5-4h-4a3 3 0 0 1-3-3v-6a3 3 0 0 1 3-3Z"
        />
      </>
    ),
  },
  {
    id: "sv-geo",
    label: "SEO·GEO 최적화",
    icon: (
      <>
        <circle cx="15" cy="15" r="10.5" />
        <path d="m23 23 8 8" />
        <path {...accent} d="m15 9 1.6 4.4L21 15l-4.4 1.6L15 21l-1.6-4.4L9 15l4.4-1.6Z" />
      </>
    ),
  },
  {
    id: "sv-youtube",
    label: "유튜브 영상",
    icon: (
      <>
        <rect x="3" y="7" width="30" height="22" rx="5" />
        <path {...accent} d="m15 13 8 5-8 5Z" />
      </>
    ),
  },
  {
    id: "sv-db",
    label: "DB 마케팅",
    icon: (
      <>
        <ellipse cx="17" cy="8" rx="12" ry="4.5" />
        <path d="M5 8v17c0 2.5 5.4 4.5 12 4.5M29 8v9M5 16c0 2.5 5.4 4.5 12 4.5 3.2 0 6-.5 8-1.2" />
        <path {...accent} d="M22 29v-4h3v4Zm7 0v-8h3v8Z" />
      </>
    ),
  },
  {
    id: "sv-shoot",
    label: "원내 촬영",
    icon: (
      <>
        <path d="M6 10h5l2.5-4h9l2.5 4h5a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V13a3 3 0 0 1 3-3Z" />
        <circle cx="18" cy="20" r="6" />
        <circle {...accent} cx="18" cy="20" r="2.4" />
      </>
    ),
  },
  {
    id: "sv-program",
    label: "프로그램 개발",
    icon: (
      <>
        <path d="m11 11-8 7 8 7m14-14 8 7-8 7" />
        <path {...accent} d="m20.5 6 1.8.5-7 23-1.8-.5Z" />
      </>
    ),
  },
];

export default function ServiceNav() {
  return (
    <nav className="sv-nav" aria-label="서비스 바로가기" data-reveal>
      {LINKS.map(({ id, label, icon }) => (
        <a key={id} href={`#${id}`}>
          <svg className="sv-nav__icon" viewBox="0 0 36 36" aria-hidden="true">
            {icon}
          </svg>
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}
