export type CanvasKey = 'mint' | 'yellow' | 'peach' | 'blush' | 'sky' | 'cloud' | 'green';

const CANVAS_CLASS: Record<CanvasKey, string> = {
  mint: 'bg-canvas-mint',
  yellow: 'bg-canvas-yellow',
  peach: 'bg-canvas-peach',
  blush: 'bg-canvas-blush',
  sky: 'bg-canvas-sky',
  cloud: 'bg-canvas-cloud',
  green: 'bg-green-900',
};

export function canvasForPath(pathname: string): CanvasKey {
  if (pathname === '/') return 'mint';
  if (pathname.startsWith('/database')) return 'green';
  if (pathname.startsWith('/policy')) return 'peach';
  if (pathname.startsWith('/map')) return 'sky';
  if (pathname.startsWith('/contribute')) return 'blush';
  if (pathname.startsWith('/admin')) return 'cloud';
  return 'mint';
}

export function canvasClass(pathname: string): string {
  return CANVAS_CLASS[canvasForPath(pathname)];
}
