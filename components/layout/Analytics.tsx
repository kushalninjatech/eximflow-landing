/**
 * Plausible (cookieless, no consent banner needed). Renders nothing unless
 * NEXT_PUBLIC_PLAUSIBLE_DOMAIN is set, so local and preview builds send nothing.
 *
 * - Default script: the classic `script.tagged-events.js` with `data-domain`
 *   (custom events via `plausible(name, { props })`, plus CSS-class tagged events).
 * - Plausible's newer per-site snippet (`https://plausible.io/js/pa-XXXX.js`) also
 *   works: set NEXT_PUBLIC_PLAUSIBLE_SRC to it and the matching `plausible.init()`
 *   stub is used instead.
 *
 * The queue stub is an inline <script> so `track()` calls made before the library
 * loads are queued rather than dropped. Both tags are plain server-rendered <script>s
 * (no next/script), so analytics adds no client JavaScript to the bundle.
 */
const DEFAULT_SRC = "https://plausible.io/js/script.tagged-events.js";

const legacyStub =
  "window.plausible=window.plausible||function(){(window.plausible.q=window.plausible.q||[]).push(arguments)};";
const initStub =
  "window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)};" +
  "plausible.init=plausible.init||function(i){plausible.o=i||{}};plausible.init();";

export function Analytics() {
  const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  if (!domain) return null;
  const src = process.env.NEXT_PUBLIC_PLAUSIBLE_SRC || DEFAULT_SRC;
  const perSiteSnippet = /\/js\/pa-[^/]+\.js$/.test(src);

  return (
    <>
      <script id="plausible-stub" dangerouslySetInnerHTML={{ __html: perSiteSnippet ? initStub : legacyStub }} />
      <script id="plausible" defer src={src} {...(perSiteSnippet ? {} : { "data-domain": domain })} />
    </>
  );
}
