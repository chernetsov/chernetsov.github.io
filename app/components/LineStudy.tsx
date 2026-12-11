'use client';

import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';

const studies = [
  { loops: 2, waves: 1, twist: 3, height: 150, turn: 0.79, scale: 1, x: 15, y: 15 },
  { loops: 1, waves: 3, twist: 1, height: 82, turn: -1.12, scale: 1.17, x: 0, y: 0 },
  { loops: 1, waves: 2, twist: 3, height: 85, turn: 0.64, scale: 1.16, x: 48, y: -28 },
];

const strands = 74;
const samples = 180;
const { sin, cos, PI } = Math;

// Keep the same vertex order for every study so each strand has a destination.
function shape(index: number) {
  const { loops, waves, twist, height, turn, scale, x, y } = studies[index];
  const points = new Float32Array(strands * samples * 3);
  let i = 0;
  for (let strand = 0; strand < strands; strand++) {
    for (let step = 0; step < samples; step++) {
      const t = step * 2 * PI / samples;
      const phase = strand * 2 * PI / strands + twist * t;
      const radius = 155 + 75 * cos(phase);
      const depth = height * sin(waves * t) + 30 * sin(phase);
      const u = radius * cos(loops * t);
      const v = radius * sin(loops * t);
      const tilted = u * cos(0.95) + depth * sin(0.95);
      points[i++] = (tilted * cos(turn) - v * sin(turn) + x) * scale;
      points[i++] = (tilted * sin(turn) + v * cos(turn) + y) * scale;
      points[i++] = (depth * cos(0.95) - u * sin(0.95)) * scale;
    }
  }
  return points;
}

function draw(ctx: CanvasRenderingContext2D, points: Float32Array, time: number) {
  const tiltX = 0.12 * sin(time * 0.63);
  const tiltY = 0.08 * sin(time * 0.85);
  ctx.setTransform(2, 0, 0, 2, 550, 550);
  ctx.clearRect(-275, -275, 550, 550);
  ctx.rotate(0.1 * sin(time * 0.47));
  let i = 0;
  for (let strand = 0; strand < strands; strand++) {
    ctx.beginPath();
    for (let step = 0; step < samples; step++) {
      const x = points[i++], y = points[i++], z = points[i++];
      ctx.lineTo(x + z * tiltX, y + z * tiltY);
    }
    ctx.closePath();
    ctx.stroke();
  }
}

export function LineStudy() {
  const [index, setIndex] = useState(0);
  const { effectiveTheme } = useTheme();
  const canvas = useRef<HTMLCanvasElement>(null);
  const current = useRef<Float32Array | null>(null);
  const elapsed = useRef(0);

  useEffect(() => {
    const ctx = canvas.current?.getContext('2d');
    if (!ctx) return;
    ctx.strokeStyle = getComputedStyle(ctx.canvas).color;
    ctx.lineWidth = 1.2;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const target = shape(index);
    // Start from the last rendered frame, even if a previous morph was interrupted.
    const start = current.current?.slice();
    const points = current.current ??= target.slice();
    let progress = start ? 0 : 1;
    let visible = false;
    let frame = 0;
    let last = 0;

    const animate = (now: number) => {
      frame = requestAnimationFrame(animate);
      if (progress === 1 && now - last < 32) return;
      const delta = Math.min(now - last, 50);
      last = now;
      elapsed.current += delta / 1000;
      if (start && progress < 1) {
        progress = Math.min(1, progress + delta / 1100);
        const mix = progress * progress * (3 - 2 * progress);
        for (let i = 0; i < points.length; i++) {
          points[i] = start[i] + (target[i] - start[i]) * mix;
        }
      }
      draw(ctx, points, elapsed.current);
    };

    const update = () => {
      cancelAnimationFrame(frame);
      if (motion.matches) {
        points.set(target);
        progress = 1;
        draw(ctx, points, 0);
      } else if (visible) {
        last = performance.now();
        frame = requestAnimationFrame(animate);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(ctx.canvas);
    motion.addEventListener('change', update);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      motion.removeEventListener('change', update);
    };
  }, [index, effectiveTheme]);

  return (
    <button
      type="button"
      className="line-study group"
      aria-label={`Change line drawing, ${index + 1} of ${studies.length}`}
      title="Change line drawing"
      onClick={() => setIndex((index + 1) % studies.length)}
    >
      <canvas ref={canvas} width="1100" height="1100" aria-hidden="true" />
      <span className="circle">
        <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 6h2c6 0 8 12 14 12h2m-4-4 4 4-4 4M3 18h2c2 0 3.5-1.4 5-3.3M14 9c1.4-1.8 3-3 5-3h2m-4-4 4 4-4 4" />
        </svg>
      </span>
    </button>
  );
}
