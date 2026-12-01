/**
 * Tiny pub/sub between the film engine and the header (chapter rail, theme).
 * Kept outside React so scroll-rate updates never re-render the tree.
 */
export type FilmState = {
  /** 0-based shot index currently on screen. */
  shot: number;
  /** Progress inside the current shot, 0..1. */
  p: number;
  /** Progress through the whole film, 0..1. */
  total: number;
  /** True while the film section is under the header. */
  active: boolean;
};

type Listener = (s: FilmState) => void;

const listeners = new Set<Listener>();
let state: FilmState = { shot: 0, p: 0, total: 0, active: true };

export const filmBus = {
  get: () => state,
  set(next: FilmState) {
    state = next;
    listeners.forEach((l) => l(next));
  },
  subscribe(l: Listener) {
    listeners.add(l);
    return () => void listeners.delete(l);
  },
  /** Registered by FilmStage: scroll the page to a chapter (0-based). */
  goTo: null as null | ((shot: number) => void),
};
