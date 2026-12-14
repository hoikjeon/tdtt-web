export type Voice = { text: string; by: string };

/* 교체: 게재 동의를 받은 실제 후기를 넣으면 메인에 후기 섹션이 나타남. 비어 있으면 섹션이 보이지 않음.
   시안에 있던 후기 8개는 임의로 지어낸 문장이라 옮기지 않음(표시광고법 위반 소지)
   예) { text: "…", by: "OO정형외과 행정실장" } */
export const VOICES: Voice[] = [];
