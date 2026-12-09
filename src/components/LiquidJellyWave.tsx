import React, { useEffect, useRef } from 'react';
import { MotionValue } from 'motion/react';

interface LiquidJellyWaveProps {
  /** 'bottom' rises upward from the bottom edge (Hero -> Chocolate); 'top' melts downward from the top edge (Chocolate -> About Vanilla) */
  direction: 'bottom' | 'top';
  /** Scroll progress [0..1] driving the liquid level + scroll-velocity ripples */
  progress: MotionValue<number>;
  /** Fill color of the liquid jelly surface */
  fillColor?: string;
  /** CSS height class of the wave band */
  className?: string;
}

const POINT_COUNT = 7;

/**
 * Spring-physics organic liquid jelly wave inspired by Krem & Kanel's
 * `.pb-row-hero__jelly` and `.pb-row-about__jelly` section transitions.
 * Automatically pauses rAF when off-screen or when prefers-reduced-motion is enabled.
 */
export const LiquidJellyWave: React.FC<LiquidJellyWaveProps> = ({
  direction,
  progress,
  fillColor = '#784B29',
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const pathEl = pathRef.current;
    if (!container || !pathEl) return;

    const width = 1440;
    const height = 260;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Spring-mass points along the horizontal wave crest
    const yPos = new Float32Array(POINT_COUNT);
    const yVel = new Float32Array(POINT_COUNT);

    const getBaseY = (p: number): number => {
      const clamped = Math.max(0, Math.min(1, p));
      if (direction === 'bottom') {
        // Rises smoothly from low (y=215) toward high (y=58) as user scrolls down hero
        return 215 - clamped * 155;
      }
      // Melts downward from top (y=55) toward deep drip (y=195) as user enters About
      return 58 + clamped * 136;
    };

    let lastProgress = progress.get();
    const initialY = getBaseY(lastProgress);
    for (let i = 0; i < POINT_COUNT; i++) {
      yPos[i] = initialY;
      yVel[i] = 0;
    }

    const buildPath = (): string => {
      const step = width / (POINT_COUNT - 1);
      const pts: Array<[number, number]> = [];
      for (let i = 0; i < POINT_COUNT; i++) {
        pts.push([i * step, yPos[i]]);
      }

      // Smooth Catmull-Rom-style quadratic midpoint curve through all spring points
      let d = `M 0 ${pts[0][1].toFixed(1)}`;
      for (let i = 0; i < pts.length - 1; i++) {
        const [x0, y0] = pts[i];
        const [x1, y1] = pts[i + 1];
        const mx = (x0 + x1) * 0.5;
        const my = (y0 + y1) * 0.5;
        d += ` Q ${x0.toFixed(1)} ${y0.toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
      }
      const last = pts[pts.length - 1];
      d += ` L ${width} ${last[1].toFixed(1)}`;

      if (direction === 'bottom') {
        d += ` L ${width} ${height} L 0 ${height} Z`;
      } else {
        d += ` L ${width} 0 L 0 0 Z`;
      }
      return d;
    };

    // Static organic curve for reduced motion
    if (prefersReducedMotion) {
      const mid = direction === 'bottom' ? 130 : 120;
      for (let i = 0; i < POINT_COUNT; i++) {
        const wave = Math.sin((i / (POINT_COUNT - 1)) * Math.PI) * (direction === 'bottom' ? -24 : 26);
        yPos[i] = mid + wave;
      }
      pathEl.setAttribute('d', buildPath());
      return;
    }

    let isVisible = true;
    let rafId = 0;
    let t = 0;

    // Inject juicy organic bounce impulses when scroll progress changes
    const unsubProgress = progress.on('change', (latest) => {
      const delta = latest - lastProgress;
      lastProgress = latest;
      if (Math.abs(delta) > 0.0004) {
        const impulse = Math.max(-18, Math.min(18, delta * 340));
        for (let i = 1; i < POINT_COUNT - 1; i++) {
          const arch = Math.sin((i / (POINT_COUNT - 1)) * Math.PI);
          yVel[i] += impulse * (0.65 + arch * 0.85) * (direction === 'bottom' ? -1 : 1);
        }
      }
    });

    // Subtle interactive wobble when moving cursor across the wave
    const handlePointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0) return;
      const ratio = (event.clientX - rect.left) / rect.width;
      const centerIdx = Math.round(ratio * (POINT_COUNT - 1));
      if (centerIdx > 0 && centerIdx < POINT_COUNT - 1) {
        yVel[centerIdx] += direction === 'bottom' ? -5.5 : 5.5;
      }
    };
    container.addEventListener('pointermove', handlePointerMove, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: '120px 0px' }
    );
    observer.observe(container);

    const stiffness = 0.085;
    const damping = 0.84;
    const neighborSpread = 0.14;

    const tick = () => {
      if (isVisible) {
        t += 0.032;
        const targetBase = getBaseY(progress.get());

        // Update spring targets with a subtle creamy swell
        for (let i = 0; i < POINT_COUNT; i++) {
          const edgeFactor = Math.sin((i / (POINT_COUNT - 1)) * Math.PI);
          const gentleSwell =
            Math.sin(t + i * 0.95) * 11 * edgeFactor +
            Math.cos(t * 0.65 - i * 0.6) * 6 * edgeFactor;
          const archBias =
            (direction === 'bottom' ? -20 : 28) * edgeFactor;
          const targetY = targetBase + archBias + gentleSwell;

          const force = (targetY - yPos[i]) * stiffness;
          yVel[i] = (yVel[i] + force) * damping;
          yPos[i] += yVel[i];
        }

        // Propagate wave energy to neighbors
        for (let i = 1; i < POINT_COUNT - 1; i++) {
          const leftPull = (yPos[i - 1] - yPos[i]) * neighborSpread;
          const rightPull = (yPos[i + 1] - yPos[i]) * neighborSpread;
          yVel[i] += (leftPull + rightPull) * 0.35;
        }

        pathEl.setAttribute('d', buildPath());
      }
      rafId = window.requestAnimationFrame(tick);
    };

    pathEl.setAttribute('d', buildPath());
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      unsubProgress();
      observer.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
    };
  }, [direction, progress]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`w-full pointer-events-auto select-none overflow-hidden leading-none ${className}`}
    >
      <svg
        viewBox="0 0 1440 260"
        preserveAspectRatio="none"
        className="w-full h-full block"
      >
        <path ref={pathRef} fill={fillColor} />
      </svg>
    </div>
  );
};
