import { useEffect, useRef } from 'react';
import { ISO_TILE_HEIGHT, ISO_TILE_SVG_URL, ISO_TILE_WIDTH } from '../utils/isoTile';

/** Seconds for the pattern to drift one full tile toward the bottom-left. */
const SECONDS_PER_TILE = 24;

/**
 * Draws the isometric backdrop on a fixed canvas and drifts it slowly toward
 * the bottom-left. A canvas pattern accepts fractional offsets, so the motion
 * stays smooth at 60 fps even when it moves well under a pixel per frame
 * (CSS transforms get snapped to whole pixels at slow speeds and stutter).
 */
export function BackgroundCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let pattern: CanvasPattern | null = null;
    let frame = 0;
    let dpr = 1;
    let start = performance.now();
    let pausedAt: number | null = null;

    const buildPattern = (img: HTMLImageElement) => {
      // Render the tile at device resolution so lines stay crisp.
      const tile = document.createElement('canvas');
      tile.width = Math.round(ISO_TILE_WIDTH * dpr);
      tile.height = Math.round(ISO_TILE_HEIGHT * dpr);
      tile.getContext('2d')?.drawImage(img, 0, 0, tile.width, tile.height);
      pattern = ctx.createPattern(tile, 'repeat');
    };

    const draw = (now: number) => {
      if (!pattern) return;
      const progress = reduceMotion.matches ? 0 : ((now - start) / 1000 / SECONDS_PER_TILE) % 1;
      const x = -progress * ISO_TILE_WIDTH * dpr;
      const y = progress * ISO_TILE_HEIGHT * dpr;
      pattern.setTransform(new DOMMatrix([1, 0, 0, 1, x, y]));
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = pattern;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    };

    const loop = (now: number) => {
      draw(now);
      if (!reduceMotion.matches) frame = requestAnimationFrame(loop);
    };

    const img = new Image();
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      if (img.complete && img.naturalWidth) buildPattern(img);
      draw(performance.now());
    };

    const startLoop = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(loop);
    };

    const onVisibility = () => {
      if (document.hidden) {
        pausedAt = performance.now();
        cancelAnimationFrame(frame);
      } else {
        if (pausedAt !== null) start += performance.now() - pausedAt;
        pausedAt = null;
        startLoop();
      }
    };

    img.onload = () => {
      resize();
      startLoop();
    };
    img.src = ISO_TILE_SVG_URL;

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);
    reduceMotion.addEventListener('change', startLoop);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
      reduceMotion.removeEventListener('change', startLoop);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  );
}
