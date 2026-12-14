const STEPS = [
  { title: "문의 접수", desc: "이메일로 병원 상황과 필요한 업무를 알려주세요." },
  { title: "마케팅 진단 리포트", desc: "검색 노출과 운영 중인 채널을 살펴보고 결과를 공유해요." },
  { title: "병원 방문 미팅", desc: "원장님과 행정실을 만나 필요한 업무와 일정을 정해요." },
  { title: "첫 출근", desc: "정해진 일정에 맞춰 병원으로 출근해 업무를 시작해요." },
];

/* 상담 절차 4단계: 메인·서비스의 상담 띠와 상담 안내 페이지가 함께 씀 */
export default function ConsultSteps() {
  return (
    <ol className="steps" aria-labelledby="cta-process-title" role="list">
      {STEPS.map(({ title, desc }, i) => (
        <li key={title} className="step">
          <span className="step__num" aria-hidden="true">
            0{i + 1}
          </span>
          <div>
            <p className="step__title">{title}</p>
            <p className="step__desc">{desc}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
