import ConsultBand from "@/components/contact/ConsultBand";
import Hero from "@/components/home/Hero";
// import Partners from "@/components/home/Partners";
import Principles from "@/components/home/Principles";
import Promises from "@/components/home/Promises";
import ServicesSlider from "@/components/home/ServicesSlider";
import Voices from "@/components/home/Voices";
import WorksSlider from "@/components/home/WorksSlider";
import { WorkViewerProvider } from "@/components/ui/WorkViewer";

export default function HomePage() {
  return (
    <WorkViewerProvider>
      <main id="main">
        <Hero />
        <WorksSlider />
        <Principles />
        <Promises />
        <ServicesSlider />
        <Voices />
        {/* 숨김: 함께하는 병원과 네트워크(임시 로고·메디컬 EU). 다시 보이게 하려면 이 줄과 위 import의 주석을 풀면 됨
        <Partners /> */}
        <ConsultBand />
      </main>
    </WorkViewerProvider>
  );
}
