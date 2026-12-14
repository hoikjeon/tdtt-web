import Link from "next/link";
import { ArrowRight } from "@/components/ui/icons";
import { RollLabel } from "@/components/ui/links";
import ConsultSteps from "./ConsultSteps";

export default function ConsultBand() {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="cta__box">
        <div className="cta__copy">
          <h2 className="section-title cta__title" id="cta-title">
            병원에 필요한 일,
            <br /> 함께 정해요.
          </h2>
          <p className="cta__desc">병원 규모와 필요한 업무에 맞춰 진행 범위와 비용을 안내해 드려요.</p>
          <Link className="btn btn--navy cta__link" href="/contact#inquiry">
            <RollLabel>상담 문의하기</RollLabel>
            <ArrowRight />
          </Link>
        </div>
        <div className="cta__process">
          <h3 className="cta__process-title" id="cta-process-title">
            상담은 이렇게 진행돼요
          </h3>
          <ConsultSteps />
        </div>
      </div>
    </section>
  );
}
