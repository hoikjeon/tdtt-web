import type { ChannelId } from "@/data/site";

const line = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export const ArrowUpRight = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M5 11 11 5M6 5h5v5" strokeWidth="1.6" {...line} />
  </svg>
);

export const ArrowRight = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" strokeWidth="1.6" {...line} />
  </svg>
);

export const ChevronSmall = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="m6 3 5 5-5 5" strokeWidth="1.8" {...line} />
  </svg>
);

export const ChevronLeft = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="m14.5 6-6 6 6 6" strokeWidth="1.8" {...line} />
  </svg>
);

export const ChevronRight = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="m9.5 6 6 6-6 6" strokeWidth="1.8" {...line} />
  </svg>
);

export const ArrowUp = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 19V5M6 11l6-6 6 6" strokeWidth="2" {...line} />
  </svg>
);

export const Close = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="m6 6 12 12M18 6 6 18" strokeWidth="1.8" {...line} />
  </svg>
);

export const Phone = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path
      d="M5.2 2.5 3.4 3.6c-.6.4-.9 1.1-.7 1.8 1.2 4 3.9 6.7 7.9 7.9.7.2 1.4-.1 1.8-.7l1.1-1.8-2.7-1.7-1.3 1.1c-1.5-.7-2.7-1.9-3.4-3.4l1.1-1.3z"
      fill="currentColor"
    />
  </svg>
);

export function ChannelIcon({ id }: { id: ChannelId }) {
  if (id === "blog") return "b";
  if (id === "yt")
    return (
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d="M6 5v6l5-3z" fill="currentColor" />
      </svg>
    );
  if (id === "ig")
    return (
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <rect x="3" y="3" width="10" height="10" rx="3" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="8" cy="8" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    );
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M8 3C4.7 3 2 5 2 7.6c0 1.6 1.1 3 2.7 3.8l-.6 2.2 2.5-1.6c.5.1.9.1 1.4.1 3.3 0 6-2 6-4.5S11.3 3 8 3z"
        fill="currentColor"
      />
    </svg>
  );
}
