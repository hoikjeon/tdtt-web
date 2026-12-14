import { ArrowRight } from "@/components/ui/icons";
import Img from "@/components/ui/Img";
import { PageLink } from "@/components/ui/links";

/* 교체: 게재 동의받은 실제 고객 병원 로고. public/brand/clients/에 svg나 png를 넣고 아래 목록을 바꿈 */
const CLIENTS = [
  { src: "/brand/clients/client-1.svg", name: "OO정형외과", width: 260 },
  { src: "/brand/clients/client-2.svg", name: "OO내과", width: 230 },
  { src: "/brand/clients/client-3.svg", name: "OO치과", width: 230 },
];

const DEPARTMENTS = ["신경외과", "정형외과", "내과", "산부인과", "외과", "안과", "피부과", "화상외과", "치과"];

export default function Partners() {
  return (
    <section className="partners section" aria-labelledby="partners-title">
      <div className="container">
        <h2 className="section-title section-title--center" id="partners-title" data-reveal>
          함께하는 병원과 네트워크
        </h2>
        <p className="section-sub" data-reveal>
          부산·울산·경남의 병원과 함께
          <br className="mo-only" /> 지역에서 함께 성장하는 의료 네트워크를 만들어 갑니다.
        </p>

        <ul className="clients" aria-label="함께하는 병원">
          {CLIENTS.map(({ src, name, width }) => (
            <li key={src} className="client">
              <Img src={src} alt={name} width={width} height={64} loading="lazy" />
            </li>
          ))}
        </ul>

        <div className="network">
          <div className="network__copy">
            <p className="network__label">메디컬 EU 네트워크</p>
            <h3 className="network__title">
              혼자가 아닌,
              <br />
              함께 성장하는 의료 네트워크
            </h3>
            <p className="network__desc">
              진료과별 파트너 병원이 환자 의뢰와 콘텐츠를 서로 연결합니다. 지역 안에서 함께 성장하는 새로운 협력 구조입니다.
            </p>
            <PageLink className="text-link text-link--light">
              메디컬 EU 알아보기
              <ArrowRight />
            </PageLink>
          </div>
          <ul className="network__depts" aria-label="참여 진료과">
            {DEPARTMENTS.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
