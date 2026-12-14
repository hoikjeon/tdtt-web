import type { Metadata } from "next";
import ConsultBand from "@/components/contact/ConsultBand";
import { AiMockup, AppMockup, SearchMockup } from "@/components/services/mockups";
import { PhotoShootMedia, SnsMedia, WorkMedia, YoutubeMedia } from "@/components/services/ServiceMedia";
import ServiceNav from "@/components/services/ServiceNav";
import SideDots from "@/components/services/SideDots";
import { ArrowUpRight } from "@/components/ui/icons";
import { WorkViewerProvider } from "@/components/ui/WorkViewer";
import { WORKS } from "@/data/works";

export const metadata: Metadata = {
  title: "서비스",
  description:
    "홈페이지 제작, 건강정보 블로그·SNS 관리, SEO·GEO 최적화, 유튜브 영상, DB 마케팅, 원내·드론 촬영, 병원 전용 프로그램 개발까지. 병원 홍보에 필요한 일을 그날그때 한 팀이 맡습니다.",
  openGraph: {
    type: "website",
    locale: "ko_KR",
    title: "서비스 | 그날그때",
    description: "매주 병원으로 출근해 기획부터 촬영, 콘텐츠, 광고, 홈페이지까지 현장에서 완성합니다.",
  },
};

type Service = {
  id: string;
  /** 배경 띠·좌우 배치: sv--alt, sv--rev, sv--grid, sv--dark */
  variant?: string;
  /** 왼쪽 섹션 표시에 쓰는 짧은 이름 */
  short: string;
  cat: string;
  title: [string, string];
  desc: string;
  list: string[];
  link?: { href: string; label: string };
  media: React.ReactNode;
  mediaClass?: string;
  /** 예시 그림이라 화면 낭독기에서 건너뜀 */
  mediaHidden?: boolean;
};

const SERVICES: Service[] = [
  {
    id: "sv-web",
    short: "홈페이지 제작",
    cat: "홈페이지 제작",
    title: ["예약과 상담으로 이어지는", "병원 홈페이지"],
    desc: "처음 방문한 환자도 진료 과목과 의료진, 오시는 길, 예약 방법을 바로 찾을 수 있도록 설계합니다. 어떤 기기에서도 빠르게 열리고, 검색엔진과 AI가 병원 정보를 정확히 읽을 수 있는 구조로 만듭니다.",
    list: [
      "반응형 홈페이지 기획·디자인·개발",
      "진료 예약·상담 신청 화면",
      "의료진·진료 과목 페이지 구성",
      "검색엔진 최적화(SEO) 기본 세팅",
      "제작 후 유지·관리",
    ],
    link: WORKS.web.link,
    media: (
      <WorkMedia
        work="web"
        photo={{ id: "sv-web", alt: "병원 홈페이지의 PC 화면과 모바일 화면", width: 1200, height: 960 }}
      />
    ),
  },
  {
    id: "sv-blog",
    variant: "sv--alt sv--rev",
    short: "블로그 관리",
    cat: "블로그 관리 · 건강정보",
    title: ["환자가 궁금한 건강정보로", "신뢰를 쌓는 블로그"],
    desc: "환자들이 실제로 검색하는 증상과 치료 정보를 원장님의 진료 철학에 맞춰 정리합니다. 의료광고 기준을 지키면서, 지역 환자가 검색할 때 병원 블로그가 먼저 보이도록 꾸준히 운영합니다.",
    list: [
      "진료 과목별 건강정보 콘텐츠 기획",
      "원고 작성·이미지 디자인·발행",
      "지역·증상 키워드 분석",
      "의료광고 표현 점검",
      "월간 노출 리포트",
    ],
    media: <SearchMockup />,
    mediaClass: "sv__media--mock",
    mediaHidden: true,
  },
  {
    id: "sv-sns",
    short: "SNS 관리",
    cat: "SNS 관리 · 건강정보",
    title: ["피드에서 먼저 만나는", "우리 병원"],
    desc: "인스타그램과 페이스북에 건강정보 카드뉴스, 병원 소식, 진료 현장을 꾸준히 올립니다. 병원의 톤에 맞춘 디자인으로 신뢰를 쌓고, 환자와 소통하는 창구를 함께 관리합니다.",
    list: [
      "건강정보 카드뉴스 제작",
      "병원 소식·이벤트 게시",
      "계정 디자인 톤 정리",
      "댓글·메시지 응대 가이드",
      "월간 운영 리포트",
    ],
    link: WORKS.sns.link,
    media: <SnsMedia />,
  },
  {
    id: "sv-geo",
    variant: "sv--alt sv--rev sv--grid",
    short: "SEO·GEO 최적화",
    cat: "SEO·GEO 최적화 · 블로그·홈페이지",
    title: ["네이버 검색부터 AI 답변까지,", "병원이 보이도록"],
    desc: "환자는 이제 네이버뿐 아니라 ChatGPT 같은 AI에게도 병원을 묻습니다. 블로그와 홈페이지의 구조와 문장, 병원 정보를 정리해 검색엔진(SEO)과 생성형 AI(GEO)가 병원을 정확히 이해하고 소개할 수 있게 만듭니다.",
    list: [
      "블로그·홈페이지 검색 최적화(SEO)",
      "AI 답변 노출 최적화(GEO)",
      "네이버 플레이스 정보 정비",
      "병원 정보 구조화(스키마)",
    ],
    media: <AiMockup />,
    mediaClass: "sv__media--mock",
    mediaHidden: true,
  },
  {
    id: "sv-youtube",
    variant: "sv--dark",
    short: "유튜브 영상 촬영",
    cat: "유튜브 영상 촬영·제작",
    title: ["원장님의 진료 철학을", "영상으로 전합니다"],
    desc: "환자가 자주 묻는 질문을 주제로 기획하고, 병원에서 직접 촬영해 편집까지 마칩니다. 긴 영상과 짧은 영상(쇼츠)을 함께 만들어 채널을 꾸준히 운영합니다.",
    list: ["주제 기획·대본", "원내 촬영·편집", "쇼츠·릴스 제작", "썸네일 디자인", "채널 운영·업로드"],
    link: WORKS.interview.link,
    media: <YoutubeMedia />,
    mediaClass: "sv__media--wide",
  },
  {
    id: "sv-db",
    variant: "sv--rev sv--grid",
    short: "DB 마케팅",
    cat: "DB 마케팅",
    title: ["광고 클릭이", "상담 신청으로 이어지도록"],
    desc: "병원 가까이 실제로 내원할 수 있는 지역의 환자에게 광고를 보여 주고, 상담 신청 페이지로 연결해 연락처(DB)를 모읍니다. 어떤 광고에서 상담이 들어왔는지까지 확인하실 수 있습니다.",
    list: [
      "메타·유튜브 광고 운영",
      "지역 반경 타깃 설정",
      "상담 신청 랜딩페이지 제작",
      "의료광고 심의 대행",
      "상담 DB·광고 성과 리포트",
    ],
    link: WORKS.landing.link,
    media: (
      <WorkMedia
        work="landing"
        photo={{ id: "sv-landing", alt: "척추와 관절 상담 페이지의 모바일 화면", width: 1200, height: 960 }}
      />
    ),
  },
  {
    id: "sv-shoot",
    variant: "sv--alt",
    short: "병원 원내 촬영",
    cat: "병원 원내 촬영 · 의료진·드론",
    title: ["의료진과 공간,", "병원 전경까지 한 번에"],
    desc: "의료진 프로필, 진료 현장, 원내 인테리어를 전문 장비로 촬영합니다. 드론으로 병원 전경과 주변 지역까지 담아, 홈페이지·블로그·SNS 어디에나 쓸 수 있는 사진과 영상을 준비합니다.",
    list: ["의료진 프로필 촬영", "진료·수술 현장 촬영", "원내 인테리어 촬영", "드론 항공 촬영", "촬영본 보정·정리"],
    media: <PhotoShootMedia />,
  },
  {
    id: "sv-program",
    variant: "sv--rev",
    short: "프로그램 개발",
    cat: "프로그램 개발",
    title: ["병원 업무를 줄여 주는", "전용 프로그램"],
    desc: "종이와 메신저로 처리하던 결재, 재고, 근태 업무를 병원에 맞춘 프로그램으로 바꿉니다. 직원들이 쓰기 쉽게 만들고, 원장님은 어디서든 현황을 확인하실 수 있습니다.",
    list: ["전자 결재·문서 관리", "의료 소모품 재고 관리", "근태·인사 관리", "원내 공지·소통 채널", "마케팅 성과 모니터링 앱"],
    media: <AppMockup />,
    mediaClass: "sv__media--mock",
  },
];

const DOTS = SERVICES.map(({ id, short, variant }, i) => ({
  id,
  label: `0${i + 1} ${short}`,
  dark: variant?.includes("sv--dark"),
}));

export default function ServicesPage() {
  return (
    <WorkViewerProvider>
      <main id="main">
        <section className="page-hero" aria-labelledby="page-title">
          <div className="container">
            <h1 className="page-hero__title" id="page-title" data-reveal>
              병원 홍보에 필요한 일,
              <br />한 팀이 모두 맡습니다
            </h1>
            <p className="page-hero__lead" data-reveal>
              홈페이지와 블로그, SNS, 영상, 광고, 촬영, 업무 프로그램까지.
              <br className="pc-only" /> 병원 홍보팀이 해야 할 일을 그날그때가 병원 안에서 함께합니다.
            </p>
            <ServiceNav />
          </div>
        </section>

        {SERVICES.map(({ id, variant, cat, title, desc, list, link, media, mediaClass, mediaHidden }, i) => (
          <section key={id} className={variant ? `sv ${variant}` : "sv"} id={id} aria-labelledby={`${id}-title`}>
            <div className="container sv__inner">
              <div className="sv__copy">
                <p className="sv__cat">
                  <span>0{i + 1}</span>
                  {cat}
                </p>
                <h2 className="sv__title" id={`${id}-title`} data-reveal>
                  {title[0]}
                  <br />
                  {title[1]}
                </h2>
                <p className="sv__desc">{desc}</p>
                <ul className="sv__list">
                  {list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {link && (
                  <a
                    className="text-link sv__link"
                    href={link.href}
                    target="_blank"
                    rel="noopener"
                    aria-label={`${link.label} (새 창)`}
                  >
                    {link.label}
                    <ArrowUpRight />
                  </a>
                )}
              </div>
              <div className={mediaClass ? `sv__media ${mediaClass}` : "sv__media"} aria-hidden={mediaHidden}>
                {media}
              </div>
            </div>
          </section>
        ))}

        <ConsultBand />
      </main>
      <SideDots sections={DOTS} />
    </WorkViewerProvider>
  );
}
