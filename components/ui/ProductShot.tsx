import { productShot, shotSrcSet } from "@/lib/productShots";

/**
 * A real screenshot of the EximFlow web app (see lib/productShots.ts). Lazy by default; pass `priority`
 * only for a shot visible on first paint. `sizes` should describe the rendered width.
 */
export function ProductShot({
  name,
  alt,
  sizes = "(min-width: 1280px) 1200px, 100vw",
  className = "",
  priority = false,
}: {
  name: string;
  /** Describe what the screen shows (it is real content, not decoration), or "" when a caption already does. */
  alt: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
}) {
  const info = productShot(name);
  return (
    <picture>
      <source type="image/avif" srcSet={shotSrcSet(info, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={shotSrcSet(info, "webp")} sizes={sizes} />
      <img
        src={`/product/${info.name}-${info.widths[0]}.webp`}
        alt={alt}
        width={info.widths[0]}
        height={Math.round((info.widths[0] * info.height) / info.width)}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : undefined}
        className={`block h-auto w-full ${className}`}
      />
    </picture>
  );
}
