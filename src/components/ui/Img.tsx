/* 정적 내보내기(output: 'export')라 next/image의 자동 최적화가 없음.
   크기별 webp를 미리 만들어 두고 srcset으로 고르게 함 */
type ImgProps = React.ComponentProps<"img">;

export default function Img(props: ImgProps) {
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  return <img {...props} />;
}

type PhotoProps = Omit<ImgProps, "src" | "srcSet" | "width" | "height"> & {
  /** public/images 안의 파일 이름(확장자 제외) */
  id: string;
  width: number;
  height: number;
};

/* images/<id>-480.webp, <id>-960.webp, <id>.webp 세 벌이 있는 사진 */
export function Photo({ id, width, height, ...rest }: PhotoProps) {
  const base = `/images/${id}`;
  return (
    <Img
      loading="lazy"
      {...rest}
      srcSet={`${base}-480.webp 480w, ${base}-960.webp 960w, ${base}.webp ${width}w`}
      src={`${base}.webp`}
      width={width}
      height={height}
    />
  );
}
