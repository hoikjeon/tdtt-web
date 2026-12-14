"use client";

import { RollLabel } from "@/components/ui/links";
import { SITE } from "@/data/site";
import { useHydrated } from "@/lib/hooks";

const SERVICES = [
  { group: "홈페이지·검색", items: ["병원 홈페이지 개발", "검색 최적화 (SEO)", "AI 검색 최적화 (GEO)"] },
  { group: "촬영·제작", items: ["병원 원내·원외 촬영", "유튜브 제작", "원내 안내물 디자인"] },
  { group: "채널 운영·기사 배포", items: ["블로그 관리", "SNS 관리", "신문기사 배포"] },
];

/* 입력한 내용으로 메일 앱의 초안을 엶. 서버로 보내거나 저장하는 것은 없음 */
export default function InquiryForm() {
  const ready = useHydrated();

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fields = new FormData(e.currentTarget);
    const text = (name: string) => String(fields.get(name) ?? "").trim();
    const message = text("message").replace(/\r?\n/g, "\r\n");
    const lines = ["병원명", text("hospital"), "", "필요한 일", text("service")];
    if (message) lines.push("", "문의 내용", message);
    const subject = encodeURIComponent("그날그때 상담 문의");
    const body = encodeURIComponent(lines.join("\r\n"));
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <form className="contact-form" aria-describedby="contact-help" hidden={!ready} onSubmit={onSubmit}>
      <div className="contact-field">
        <label htmlFor="contact-hospital">병원명</label>
        <input
          id="contact-hospital"
          name="hospital"
          autoComplete="organization"
          required
          maxLength={60}
          pattern=".*\S.*"
        />
      </div>
      <div className="contact-field">
        <label htmlFor="contact-service">필요한 일</label>
        <select id="contact-service" name="service">
          <option>상담하면서 정하고 싶어요</option>
          {SERVICES.map(({ group, items }) => (
            <optgroup key={group} label={group}>
              {items.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>
      <div className="contact-field">
        <label htmlFor="contact-message">
          문의 내용 <span>선택</span>
        </label>
        <textarea id="contact-message" name="message" rows={4} />
      </div>
      <button className="btn btn--navy" type="submit">
        <RollLabel>메일 초안 열기</RollLabel>
      </button>
      <p className="contact-help" id="contact-help">
        메일 앱에서 초안을 확인하고 보내기를 누르면 문의가 전달돼요.
      </p>
    </form>
  );
}
