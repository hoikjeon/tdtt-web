/* 작업물 데이터: 메인 슬라이더와 서비스 페이지가 함께 씀.
   교체: 사진·영상·링크를 바꿀 때는 이 파일만 고치면 됨 */

export type Device = "pc" | "tablet" | "mobile";

export type Media =
  | { kind: "live"; url: string; device: Device; cap: string }
  | { kind: "youtube"; id: string; poster: string; cap: string }
  | { kind: "video"; src: string; poster: string; label: string; loop?: boolean }
  | {
      kind: "image";
      src: string;
      srcSet?: string;
      alt: string;
      width: number;
      height: number;
      /** 병원 간판 등이 보여서 메인 카드의 대표 사진으로 쓰지 않는 사진 */
      noCover?: boolean;
      /** 크게 보기의 바로 가기 주소가 작업의 link와 다를 때 */
      url?: string;
    };

export type ImageMedia = Extract<Media, { kind: "image" }>;

export type Work = {
  title: string;
  desc: string;
  /** 새 탭으로 열 때(Ctrl·⌘ 클릭) 바로 열리는 주소 */
  href: string;
  media: Media[];
  /** 실제 홈페이지·채널이 있는 작업만 */
  link?: { href: string; label: string };
};

const photo = (n: number, alt: string, noCover?: boolean): ImageMedia => ({
  kind: "image",
  src: `/images/works/photo-${n}.webp`,
  srcSet: `/images/works/photo-${n}-960.webp 960w, /images/works/photo-${n}.webp 1920w`,
  alt,
  width: 1920,
  height: 1280,
  noCover,
});

const sns = (n: number, alt: string): ImageMedia => ({
  kind: "image",
  src: `/images/works/sns-${n}.webp`,
  alt,
  width: n === 1 ? 1200 : 720,
  height: n === 1 ? 1596 : 900,
});

const snsYs = (n: number, alt: string): ImageMedia => ({
  kind: "image",
  src: `/images/works/sns-ys-${n}.webp`,
  alt,
  width: 1080,
  height: 1350,
  url: "https://www.instagram.com/ys_cheok",
});

const youtube = (n: number, id: string, cap: string): Extract<Media, { kind: "youtube" }> => ({
  kind: "youtube",
  id,
  poster: `/images/works/youtube-${n}.webp`,
  cap,
});

/* 메인 유튜브 카드와 서비스 페이지 유튜브 칸에 함께 나옴. 추가: 썸네일을 images/works/youtube-번호.webp로 넣고 한 줄 추가 */
const YOUTUBE_VIDEOS = [
  youtube(1, "RPmS13g9vhE", "허리 신경주사, 아픈가요? 직접 맞아본 의사의 솔직 후기"),
  youtube(2, "ZxvYjaCGIrM", "양반다리, 계단 오를 때 무릎 찌릿? 퇴행성 관절염이 아닙니다!"),
  youtube(3, "EDZv85jH9Fk", "손이 둔해지고 자꾸 비틀거린다면? 경추 척수병증 의심 신호 3가지"),
  youtube(4, "xz1r30Ghupg", "허리 디스크 수술, 언제 해야 할까? 허리 통증 3단계 치료법 총정리"),
];

/* 서비스 페이지의 원내 촬영 칸에 이 순서대로 반복해서 나옴 */
export const PHOTOS: ImageMedia[] = [
  photo(1, "원장님 진료 상담"),
  photo(12, "보호구를 쓰고 치료하는 의료진"),
  photo(5, "치과 진료실"),
  photo(13, "치아 모형으로 설명하는 의료진"),
  photo(3, "대기 공간"),
  photo(14, "태블릿을 들고 상담하는 원장님"),
  photo(7, "수술실"),
  photo(2, "접수 데스크", true),
  photo(6, "창가 쪽 치과 진료실"),
  photo(8, "시술실"),
  photo(4, "대기 공간에서 본 입구"),
  photo(9, "파우더룸"),
  photo(10, "대기 공간의 정수기"),
  photo(11, "건물 외관", true),
];

/* 병원별 인스타그램: 서비스 페이지의 SNS 칸에 묶음 화면(cover)이 번갈아 나오고, 누르면 그 병원 게시물부터 보임 */
export const SNS_FEEDS: { cover: { id: string; alt: string }; media: ImageMedia[] }[] = [
  {
    cover: { id: "sv-sns", alt: "탈모 건강정보 인스타그램 게시물 6개" },
    media: [
      sns(1, "인스타그램 피드"),
      sns(2, "탈모 상식, 절반은 오해예요"),
      sns(3, "맥주효모 먹으면 머리 난다?"),
      sns(4, "빗질만 했는데 머리가 났다?"),
      sns(5, "외할아버지 보면 내 머리가 보인다?"),
      sns(6, "탈모 샴푸·검은콩·영양제 효과 있을까?"),
      sns(7, "머리가 한 움큼씩 빠진다면?"),
      sns(8, "치료 시작했는데 더 빠진다고요?"),
      sns(9, "M자 vs 정수리 내 탈모는 어떤 유형?"),
    ],
  },
  {
    cover: { id: "sv-sns-ys", alt: "연세척병원 척추 건강정보 인스타그램 게시물 6개" },
    media: [
      snsYs(1, "다리 저림, 혈관일까 척추일까?"),
      snsYs(2, "거북목·일자목·목디스크, 같은 말이 아니에요"),
      snsYs(3, "허리에서 '뚝' 소리, 괜찮을까?"),
      snsYs(4, "허리디스크, 수술 꼭 해야 할까?"),
      snsYs(5, "허리 '뚝' 소리, 기포 때문에 나는 소리예요"),
      snsYs(6, "거북목이면 목디스크가 될까?"),
    ],
  },
];

export const WORKS = {
  web: {
    title: "홈페이지 제작",
    desc: "PC부터 모바일까지 맞춘 반응형 홈페이지",
    href: "https://www.ys-cheok.com/",
    link: { href: "https://www.ys-cheok.com/", label: "홈페이지 바로 가기" },
    media: [
      {
        kind: "live",
        url: "https://www.ys-cheok.com/",
        device: "pc",
        cap: "지금 운영 중인 홈페이지입니다. 직접 눌러 보실 수 있습니다.",
      },
    ],
  },
  youtube: {
    title: "유튜브 제작",
    desc: "원장님이 직접 설명하는 건강정보 영상",
    href: "https://youtu.be/RPmS13g9vhE",
    media: YOUTUBE_VIDEOS,
  },
  landing: {
    title: "DB 마케팅",
    desc: "SNS 광고에서 상담 신청까지",
    href: "https://ad-cheock.vercel.app/",
    link: { href: "https://ad-cheock.vercel.app/", label: "상담 페이지 바로 가기" },
    media: [
      { kind: "live", url: "https://ad-cheock.vercel.app/", device: "mobile", cap: "척추 상담 페이지" },
      { kind: "live", url: "https://ad-cheock.vercel.app/orthopedic", device: "mobile", cap: "관절 상담 페이지" },
    ],
  },
  motion: {
    title: "모션그래픽",
    desc: "입원생활을 알기 쉽게 안내하는 영상",
    href: "/videos/work-motion.mp4",
    media: [
      {
        kind: "video",
        src: "/videos/work-motion.mp4",
        poster: "/images/cover-motion.webp",
        label: "입원생활 안내 모션그래픽 영상",
      },
    ],
  },
  admotion: {
    title: "광고 영상",
    desc: "지역 환자를 위한 병원 광고",
    href: "/videos/work-admotion.mp4",
    media: [
      {
        kind: "video",
        src: "/videos/work-admotion.mp4",
        poster: "/images/work-admotion.webp",
        label: "척추 진료 지역 타깃 광고 영상",
      },
    ],
  },
  sns: {
    title: "SNS 관리",
    desc: "꾸준히 이어 가는 병원 소식과 건강정보",
    href: "https://www.instagram.com/jounmedi/",
    link: { href: "https://www.instagram.com/jounmedi/", label: "인스타그램 바로 가기" },
    media: SNS_FEEDS.flatMap((feed) => feed.media),
  },
  photo: {
    title: "원내 촬영",
    desc: "진료 모습과 병원 공간을 담은 사진",
    href: "/images/works/photo-1.webp",
    media: PHOTOS,
  },
  drone: {
    title: "드론 촬영",
    desc: "드론으로 담은 병원 전경",
    href: "/videos/work-shoot.mp4",
    media: [
      {
        kind: "video",
        src: "/videos/work-shoot.mp4",
        poster: "/images/work-shoot.webp",
        label: "병원 외관 드론 촬영 영상",
        loop: true,
      },
    ],
  },
  interview: {
    title: "유튜브 영상 제작",
    desc: "원장님이 직접 설명하는 건강정보 영상",
    href: "/videos/work-interview.mp4",
    link: { href: "https://www.youtube.com/@BusanYS-tv", label: "유튜브 바로 가기" },
    media: [
      {
        kind: "video",
        src: "/videos/work-interview.mp4",
        poster: "/images/sv-youtube.webp",
        label: "원장님 탈모 인터뷰 영상",
      },
      ...YOUTUBE_VIDEOS,
    ],
  },
} satisfies Record<string, Work>;
