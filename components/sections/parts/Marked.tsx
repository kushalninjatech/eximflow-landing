import { Fragment } from "react";

/** Renders copy with `[CONFIRM …]` / `[PRICE]` / `[LEGAL REVIEW]` placeholders visibly marked for review. */
export function Marked({ text, tone = "light" }: { text: string; tone?: "light" | "dark" }) {
  const parts = text.split(/(\[(?:CONFIRM|PRICE|LEGAL REVIEW)[^\]]*\])/g);
  return (
    <>
      {parts.map((p, i) =>
        /^\[(CONFIRM|PRICE|LEGAL REVIEW)/.test(p) ? (
          <mark
            key={i}
            className={`rounded px-1 font-mono text-[0.8em] ${
              tone === "dark" ? "bg-[#fbbf24]/15 text-[#fcd34d]" : "bg-[#fff3d6] text-[#7a5300]"
            }`}
          >
            {p}
          </mark>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  );
}
