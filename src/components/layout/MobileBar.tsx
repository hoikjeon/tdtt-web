"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone } from "@/components/ui/icons";
import { SITE } from "@/data/site";

/* 모바일 하단 상담 바. 상담 안내 페이지에서는 전화 버튼 없이 문의 버튼만 둠 */
export default function MobileBar() {
  const onContact = usePathname() === "/contact";

  if (onContact)
    return (
      <div className="mbar mbar--single" aria-label="빠른 상담">
        <a className="mbar__cta" href="#inquiry">
          상담 문의하기
        </a>
      </div>
    );

  return (
    <div className="mbar" aria-label="빠른 상담">
      <a className="mbar__tel" href={SITE.phoneHref}>
        <Phone />
        전화 상담
      </a>
      <Link className="mbar__cta" href="/contact#inquiry">
        상담 문의하기
      </Link>
    </div>
  );
}
