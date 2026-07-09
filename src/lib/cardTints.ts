const TINTS = ['bg-canvas-yellow', 'bg-canvas-blush', 'bg-canvas-peach', 'bg-canvas-sky', 'bg-grass-100'];

export function tintForIndex(i: number): string {
  return TINTS[Math.abs(i) % TINTS.length];
}

export function tintForString(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) | 0;
  }
  return tintForIndex(hash);
}
