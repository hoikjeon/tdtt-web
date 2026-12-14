import type { Metadata, Viewport } from "next";
import { Geist_Mono } from "next/font/google";
import "swiper/css";
import "swiper/css/a11y";
import "lenis/dist/lenis.css";
import "./globals.css";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import MobileBar from "@/components/layout/MobileBar";
import PageMotion from "@/components/layout/PageMotion";
import Toast from "@/components/layout/Toast";
import ToTop from "@/components/layout/ToTop";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "그날그때 | 병원으로 출근하는 마케팅 팀",
    template: "%s | 그날그때",
  },
  description:
    "그날그때는 매주 병원으로 출근해 기획·촬영·콘텐츠·광고·홈페이지를 현장에서 완성하는 부산·울산·경남 병원 전담 마케팅 팀입니다.",
  openGraph: {
    type: "website",
    locale: "ko_KR",
    title: "그날그때 | 병원으로 출근하는 마케팅 팀",
    description: "매주 병원으로 출근해 기획부터 촬영, 콘텐츠, 광고, 홈페이지까지 현장에서 완성합니다.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // 아래 스크립트가 첫 화면을 그리기 전에 class에 js를 더하므로 서버 HTML과 달라지는 것이 정상
    <html lang="ko" className={geistMono.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body>
        <a className="skip-link" href="#main">
          본문 바로가기
        </a>
        <Header />
        {children}
        <Footer />
        <MobileBar />
        <ToTop />
        <Toast />
        <PageMotion />
      </body>
    </html>
  );
}
