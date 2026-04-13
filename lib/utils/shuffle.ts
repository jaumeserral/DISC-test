// Deterministic Fisher–Yates shuffle using a seeded LCG so that the
// order of options is stable for a given (seed, index) pair but random
// per session.

export function shuffle<T>(array: readonly T[], seed: number): T[] {
  const out = array.slice();
  let state = seed || 1;
  for (let i = out.length - 1; i > 0; i--) {
    state = (state * 1664525 + 1013904223) >>> 0;
    const j = state % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
