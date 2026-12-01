import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

function Base({ children, ...p }: P) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable="false"
      {...p}
    >
      {children}
    </svg>
  );
}

export const ArrowRight = (p: P) => (
  <Base {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Base>
);
export const Check = (p: P) => (
  <Base {...p}>
    <path d="M5 12.5l4.2 4.2L19 7" />
  </Base>
);
export const Minus = (p: P) => (
  <Base {...p}>
    <path d="M6 12h12" />
  </Base>
);
export const Plus = (p: P) => (
  <Base {...p}>
    <path d="M12 5v14M5 12h14" />
  </Base>
);
export const Paperclip = (p: P) => (
  <Base {...p}>
    <path d="M20 11.5l-8.1 8.1a5 5 0 01-7.1-7.1l8.5-8.5a3.4 3.4 0 014.8 4.8l-8.4 8.4a1.7 1.7 0 01-2.4-2.4l7.7-7.7" />
  </Base>
);
export const Sparkle = (p: P) => (
  <Base {...p}>
    <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
    <path d="M19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z" />
  </Base>
);
export const Shield = (p: P) => (
  <Base {...p}>
    <path d="M12 3l7 3v5.5c0 4.4-3 8-7 9.5-4-1.5-7-5.1-7-9.5V6z" />
    <path d="M9 12l2 2 4-4" />
  </Base>
);
export const Lock = (p: P) => (
  <Base {...p}>
    <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
    <path d="M8.5 10.5V8a3.5 3.5 0 017 0v2.5" />
  </Base>
);
export const EyeOff = (p: P) => (
  <Base {...p}>
    <path d="M4 6.5h10.5M4 10.5h7M4 14.5h5" />
    <circle cx="16.5" cy="15.5" r="4.5" />
    <path d="M13.3 18.7l6.4-6.4" />
  </Base>
);
export const Ledger = (p: P) => (
  <Base {...p}>
    <rect x="4.5" y="3.5" width="15" height="17" rx="2.5" />
    <path d="M8 8h8M8 12h8M8 16h5" />
  </Base>
);
export const Mail = (p: P) => (
  <Base {...p}>
    <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
    <path d="M4 7l8 6 8-6" />
  </Base>
);
export const Chat = (p: P) => (
  <Base {...p}>
    <path d="M5 18.5l1.2-3.4A7.5 7.5 0 1112 19.5a7.6 7.6 0 01-3.5-.9z" />
  </Base>
);
export const Ledger2 = (p: P) => (
  <Base {...p}>
    <path d="M4 19.5V9l8-5 8 5v10.5" />
    <path d="M8 19.5v-6h8v6M4 19.5h16" />
  </Base>
);
export const Grid = (p: P) => (
  <Base {...p}>
    <rect x="4" y="4" width="16" height="16" rx="2.5" />
    <path d="M4 9.5h16M4 14.5h16M10 4v16" />
  </Base>
);
export const Ship = (p: P) => (
  <Base {...p}>
    <path d="M3 15.5l2.5 4h13l2.5-4H3z" />
    <path d="M6 15.5V11h12v4.5M9 11V7.5h6V11" />
  </Base>
);
export const Search = (p: P) => (
  <Base {...p}>
    <circle cx="11" cy="11" r="6" />
    <path d="M20 20l-4.5-4.5" />
  </Base>
);
