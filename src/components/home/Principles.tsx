import Img from "@/components/ui/Img";

const PRINCIPLES = [
  {
    title: ["주 1회,", "병원으로 출근"],
    desc: "정해진 요일과 시간에 병원으로 출근합니다. 회의, 촬영, 자료 확인을 현장에서 끝내 원장님과 직원분들이 따로 시간을 내지 않으셔도 됩니다.",
    tags: "#정기출근 #현장촬영 #원내소통",
  },
  {
    title: ["원내 홍보팀의 일,", "저희가 맡습니다"],
    desc: "5년 차 병원 홍보팀 실무자가 직접 병원 홍보를 관리합니다. 홍보 직원을 따로 채용하지 않아도 되니, 인건비와 채용·관리 부담을 함께 줄일 수 있습니다.",
    tags: "#홍보팀대행 #5년차실무 #인건비절감",
  },
  {
    title: ["모든 과정을", "투명하게 보고"],
    desc: "전용 모니터링 앱과 월간 리포트로 노출, 문의, 광고 성과를 언제든 확인하실 수 있습니다. 원장님 보고 자료까지 함께 준비합니다.",
    tags: "#월간리포트 #전용앱 #성과공유",
  },
];

export default function Principles() {
  return (
    <section className="principles section" aria-labelledby="principles-title">
      <div className="principles__bg" aria-hidden="true">
        <svg className="principles__contour" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          <g fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M-40 640c180-60 300-30 420 20s260 70 420 10 300-150 480-120 180 60 200 70" />
            <path d="M-40 680c180-50 310-20 430 30s250 60 410 0 310-140 490-110 170 50 190 60" />
            <path d="M-40 720c190-40 320-10 440 40s240 50 400-10 320-130 500-100 160 40 180 50" />
            <path d="M-40 230c160 40 280 10 400-40s260-90 420-40 280 150 460 130 220-50 240-60" />
            <path d="M-40 190c170 40 290 10 410-40s260-80 420-30 270 140 450 120 230-50 250-60" />
            <path d="M1080 90c60 40 160 50 260 20M1060 130c70 50 180 60 300 20" />
          </g>
        </svg>
      </div>
      <div className="container principles__inner">
        <h2 className="section-title section-title--center" id="principles-title" data-reveal>
          병원 안에서 시작하는
          <br />
          마케팅의 세 가지 원칙
        </h2>

        <ul className="p-cards">
          {PRINCIPLES.map(({ title, desc, tags }, i) => {
            const icon = `/images/principle-${i + 1}`;
            return (
              <li key={icon} className="p-card" tabIndex={0}>
                <span className="p-card__num">0{i + 1}</span>
                <h3 className="p-card__title">
                  {title[0]}
                  <br />
                  {title[1]}
                </h3>
                <p className="p-card__desc">{desc}</p>
                <p className="p-card__tags">{tags}</p>
                <span className="p-card__icon" aria-hidden="true">
                  <Img
                    src={`${icon}.webp`}
                    srcSet={`${icon}-480.webp 480w, ${icon}.webp 512w`}
                    sizes="160px"
                    alt=""
                    width={512}
                    height={512}
                    loading="lazy"
                  />
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
