import { desks, levelNames, type Cell, type Level } from "@/content/ai";
import { AiMark } from "./AiMark";

/*
 * A faithful HTML rendition of part of the web app's Autonomy page (light theme): the newest suggested change and the
 * "What runs on its own" matrix (level per action × kind of recipient). The "Never automatic" list is set
 * large on the page itself (Desks.tsx), so this crop leaves the app's own card out.
 * Static: nothing here moves. On narrow screens the matrix scrolls sideways inside its card, as in the app.
 */

function LockIcon({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={`shrink-0 ${className}`}>
      <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
      <path d="M8.5 10.5V8a3.5 3.5 0 017 0v2.5" />
    </svg>
  );
}

/** The level chip as the app draws it (light UI). */
export function LevelChip({ level }: { level: Level }) {
  if (level === "act_then_tell") {
    return (
      <span className="inline-flex rounded-full bg-[linear-gradient(90deg,var(--color-cyan),var(--color-blue)_55%,var(--color-coral))] p-px">
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white py-0.5 pe-2 ps-1 text-[12px] font-medium text-ink">
          <AiMark size={12} />
          {levelNames[level]}
        </span>
      </span>
    );
  }
  const unsure = level === "ask_if_unsure";
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2 py-0.5 text-[12px] font-medium ${
        unsure ? "border-action/30 bg-action/[0.07] text-action" : "border-line bg-white text-ink/80"
      }`}
    >
      <span aria-hidden className={`size-1.5 rounded-full ${unsure ? "bg-action" : "bg-ink/35"}`} />
      {levelNames[level]}
    </span>
  );
}

function MatrixCell({ cell }: { cell: Cell }) {
  const m = desks.matrix;
  if ("notUsed" in cell) return <span className="text-[12.5px] text-muted">{m.notUsed}</span>;
  if ("locked" in cell)
    return (
      <span className="inline-flex items-center gap-1 text-[12.5px] text-muted">
        <LockIcon className="size-3" />
        {m.locked}
      </span>
    );
  return (
    <span className="relative inline-block">
      <LevelChip level={cell.level} />
      {cell.suggestion && <span aria-hidden className="absolute -right-2 -top-1 size-2 rounded-full bg-action ring-2 ring-white" />}
      {cell.meta && (
        <span className="mt-1.5 flex items-center gap-1.5 text-[11.5px] text-muted">
          {cell.demoted && <span aria-hidden className="size-1.5 rounded-full bg-coral" />}
          {cell.meta}
        </span>
      )}
    </span>
  );
}

export function AutonomyWindow() {
  const m = desks.matrix;
  const s = m.suggestions;
  return (
    <div className="@container bg-paper p-2 font-sans text-ink @min-[48rem]:p-3">
      {/* Suggested changes: the newest one, in one row */}
      <div className="flex flex-col gap-x-4 gap-y-2 rounded-[12px] border border-line bg-white px-4 py-3 @min-[48rem]:flex-row @min-[48rem]:items-center @min-[48rem]:px-5">
        <p className="flex shrink-0 items-baseline gap-2 text-[14px] font-semibold">
          {s.title}
          <span className="text-[13px] font-normal text-muted">{s.count}</span>
        </p>
        <span aria-hidden className="hidden h-5 w-px bg-line @min-[48rem]:block" />
        <p className="flex min-w-0 flex-1 items-start gap-2.5 text-[13.5px] leading-[20px]">
          <AiMark size={14} className="mt-[3px]" />
          <span>
            {s.items[0].text}{" "}
            <span className="text-[12.5px] text-muted">
              {s.items[0].path} <span className="font-medium text-ink">{s.items[0].to}</span>
            </span>
          </span>
        </p>
        <p aria-hidden className="flex shrink-0 items-center gap-3 text-[13px]">
          <span className="rounded-[7px] border border-line bg-white px-3 py-1 font-medium shadow-[0_1px_2px_rgb(0_0_0/0.05)]">{s.apply}</span>
          <span className="text-muted">{s.dismiss}</span>
        </p>
      </div>

      {/* What runs on its own */}
      <div className="mt-2 rounded-[12px] border border-line bg-white @min-[48rem]:mt-3">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-line px-4 py-3.5 @min-[48rem]:px-5">
          <h4 className="text-[14px] font-semibold">{m.title}</h4>
          <p className="text-[12.5px] text-muted">{m.hint}</p>
        </div>
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={m.title}>
          <table className="w-full min-w-[50rem] @min-[48rem]:min-w-[54rem] border-collapse text-left">
            <thead>
              <tr className="bg-paper/60 align-bottom text-[12px] text-muted">
                <th scope="col" className="w-[9.5rem] px-4 py-2.5 font-normal @min-[48rem]:w-[13.5rem] @min-[48rem]:px-5">
                  {m.actionColumn}
                </th>
                {m.columns.map((col) => (
                  <th key={col} scope="col" className="px-3 py-2.5 font-normal leading-[16px]">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {m.rows.map((r) => (
                <tr key={r.action} className="border-t border-line align-top">
                  <th scope="row" className="px-4 py-3.5 text-[13.5px] font-medium leading-[20px] @min-[48rem]:px-5">
                    {r.action}
                  </th>
                  {r.cells.map((cell, ci) => (
                    <td key={ci} className="px-3 py-3.5">
                      <MatrixCell cell={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
