import Link from "next/link";

/* 버튼 글자가 위로 굴러가며 바뀌는 호버 효과 */
export function RollLabel({ children }: { children: string }) {
  return (
    <span className="btn-roll">
      <span className="btn-roll__text">{children}</span>
      <span className="btn-roll__clone" aria-hidden="true">
        {children}
      </span>
    </span>
  );
}

type PageLinkProps = Omit<React.ComponentProps<"a">, "href"> & { href?: string };

/* 주소가 없으면 준비 중 안내(Toast)를 띄우는 링크가 됨 */
export function PageLink({ href, children, ...rest }: PageLinkProps) {
  if (!href)
    return (
      <a href="#" data-soon="page" {...rest}>
        {children}
      </a>
    );
  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  );
}

export function ChannelLink({ href, children, ...rest }: PageLinkProps) {
  if (!href)
    return (
      <a href="#" data-soon="channel" {...rest}>
        {children}
      </a>
    );
  return (
    <a href={href} target="_blank" rel="noopener" {...rest}>
      {children}
    </a>
  );
}
