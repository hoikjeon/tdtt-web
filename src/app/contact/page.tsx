import type { Metadata } from "next";
import ConsultSteps from "@/components/contact/ConsultSteps";
import InquiryForm from "@/components/contact/InquiryForm";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "상담 안내",
  description: "그날그때의 병원 마케팅 상담 절차를 확인하고 이메일로 문의하세요.",
  openGraph: {
    type: "website",
    locale: "ko_KR",
    title: "상담 안내 | 그날그때",
    description: "병원에 필요한 일과 진행 범위를 함께 정해요. 상담 절차를 확인하고 문의하세요.",
  },
};

const FAQ = [
  {
    q: "상담 전에 무엇을 준비하면 되나요?",
    a: "운영 중인 홈페이지나 블로그 주소와 가장 먼저 해결하고 싶은 일을 알려주시면 현재 상황을 살피는 데 도움이 돼요.",
  },
  {
    q: "비용은 어떻게 정해지나요?",
    a: "병원 규모와 필요한 업무에 맞춰 진행 범위와 비용을 상담에서 안내해 드려요.",
  },
];

export default function ContactPage() {
  return (
    <main id="main">
      <section className="contact-hero" aria-labelledby="contact-title">
        <div className="container">
          <h1 className="section-title" id="contact-title">
            어떤 일이 필요하세요?
          </h1>
          <p>홈페이지 제작부터 촬영과 채널 운영까지, 병원에 필요한 일과 시작 시기를 함께 정해요.</p>
        </div>
      </section>

      <div className="container contact-layout">
        <section className="contact-inquiry" id="inquiry" aria-labelledby="inquiry-title">
          <h2 className="section-title" id="inquiry-title">
            상담 문의하기
          </h2>
          <InquiryForm />
          <a className="contact-email" href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>
        </section>

        <div className="contact-guide">
          <div className="cta__process">
            <h2 className="section-title cta__process-title" id="cta-process-title">
              상담은 이렇게 진행돼요
            </h2>
            <ConsultSteps />
          </div>
          <section className="contact-faq" aria-labelledby="contact-faq-title">
            <h2 className="section-title cta__process-title" id="contact-faq-title">
              자주 묻는 질문
            </h2>
            {FAQ.map(({ q, a }) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </section>
        </div>
      </div>
    </main>
  );
}
