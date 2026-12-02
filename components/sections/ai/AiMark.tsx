/**
 * The product's AI mark: a rounded tile in the AI gradient (cyan → blue → coral) with a white
 * four-point sparkle, as next to every AI suggestion in the web app.
 */
export function AiMark({ size = 18, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      aria-hidden
      className={`inline-grid shrink-0 place-items-center bg-[linear-gradient(45deg,var(--color-cyan),var(--color-blue)_55%,var(--color-coral))] ${className}`}
      style={{ width: size, height: size, borderRadius: size * 0.28 }}
    >
      <svg viewBox="0 0 16 16" width={size * 0.78} height={size * 0.78} focusable="false">
        <path d="M8 2.6c.4 2.8 1.6 4 4.4 4.4-2.8.4-4 1.6-4.4 4.4-.4-2.8-1.6-4-4.4-4.4 2.8-.4 4-1.6 4.4-4.4Z" fill="#fff" transform="translate(0 1)" />
      </svg>
    </span>
  );
}
