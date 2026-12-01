import { Marked } from "./Marked";

/** Simple responsive table for legal MDX pages (GFM tables are not enabled). */
export function LegalTable({ caption, head, rows }: { caption?: string; head: string[]; rows: string[][] }) {
  return (
    <div className="mt-6 overflow-x-auto rounded-panel border border-ink/10" tabIndex={0} role="region" aria-label={caption ?? head.join(", ")}>
      <table className="w-full min-w-[40rem] border-collapse text-left text-[0.9375rem]">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead className="bg-paper">
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="px-4 py-3 font-mono text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-muted">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.join("|")} className="border-t border-ink/[0.08] align-top">
              {r.map((cell, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className="px-4 py-3 font-semibold text-ink">
                    <Marked text={cell} />
                  </th>
                ) : (
                  <td key={i} className="px-4 py-3 leading-relaxed text-ink/90">
                    <Marked text={cell} />
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
