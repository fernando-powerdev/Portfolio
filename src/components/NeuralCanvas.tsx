import { useEffect, useRef } from 'react';

interface GridPoint {
  x: number;
  y: number;
  z: number;
  glow: number;
  isHub: boolean;
}

const clamp = (val: number, min: number, max: number) => Math.min(max, Math.max(min, val));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function NeuralCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ribbons = 11;
    const segments = 34;

    let width = 0;
    let height = 0;
    let rafId: number | null = null;
    let tempo = 0;

    let targetGlobalP = 0;
    let smoothGlobalP = 0;
    let mouseNormX = 0;
    let mouseNormY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;

    const grid: GridPoint[][] = Array.from({ length: ribbons }, () => new Array<GridPoint>(segments));

    const resize = () => {
      const dpr = Math.min(1.5, window.devicePixelRatio || 1);
      width = Math.max(1, window.innerWidth);
      height = Math.max(1, window.innerHeight);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onScroll = () => {
      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetGlobalP = clamp(window.scrollY / docHeight, 0, 1);
    };

    const onMouseMove = (event: MouseEvent) => {
      mouseNormX = (event.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      mouseNormY = (event.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };

    const drawFrame = () => {
      if (!reducedMotion) {
        tempo += 0.011;
        smoothGlobalP = lerp(smoothGlobalP, targetGlobalP, 0.18);
        smoothMouseX = lerp(smoothMouseX, mouseNormX, 0.14);
        smoothMouseY = lerp(smoothMouseY, mouseNormY, 0.14);
      } else {
        smoothGlobalP = targetGlobalP;
      }

      const envelope = Math.sin(smoothGlobalP * Math.PI);
      canvas.style.opacity = reducedMotion ? '0.26' : (0.44 + envelope * 0.34).toFixed(3);
      canvas.style.transform = reducedMotion ? 'none' : `scale(${(1 + envelope * 0.05).toFixed(3)})`;

      ctx.clearRect(0, 0, width, height);

      const axisAngle = -0.58 + smoothMouseX * 0.06;
      const cosA = Math.cos(axisAngle);
      const sinA = Math.sin(axisAngle);
      const span = Math.hypot(width, height) * 0.78;
      const cx = width * 0.56 + smoothMouseX * 26;
      const cy = height * 0.54 + smoothMouseY * 22;

      for (let r = 0; r < ribbons; r += 1) {
        const ribbonNorm = (r / (ribbons - 1)) * 2 - 1;
        const bandWidth = Math.min(width, height) * (0.28 + envelope * 0.08);

        for (let s = 0; s < segments; s += 1) {
          const u = (s / (segments - 1)) * 2 - 1;
          const along = u * span * 0.5;

          const wave1 = Math.sin(u * 4.4 - tempo * 1.4 + ribbonNorm * 1.25);
          const wave2 = Math.cos(u * 2.2 + tempo * 0.9 - ribbonNorm * 0.7);
          const depth = Math.sin(u * 3.1 + ribbonNorm * 1.9 + tempo * 0.7);

          const lateral =
            ribbonNorm * bandWidth * (0.55 + 0.45 * Math.cos(u * 2.4 + tempo * 0.6)) +
            wave1 * 38 +
            wave2 * 18;

          const z = depth * 110 + ribbonNorm * 55;
          const persp = 520 / Math.max(220, 520 - z);

          const rx = along * cosA - lateral * sinA;
          const ry = along * sinA + lateral * cosA;
          const edgeFade = 1 - Math.pow(Math.abs(u), 2.4);

          grid[r][s] = {
            x: cx + rx * persp,
            y: cy + ry * persp,
            z,
            glow: clamp((depth * 0.5 + 0.5) * edgeFade, 0, 1),
            isHub: (r === 2 || r === 5 || r === 8) && s % 6 === 3,
          };
        }
      }

      // Fitas principais
      for (let r = 0; r < ribbons; r += 1) {
        const isCore = r === Math.floor(ribbons / 2);
        ctx.beginPath();
        for (let s = 0; s < segments; s += 1) {
          const pt = grid[r][s];
          if (s === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = isCore
          ? `rgba(210, 255, 0, ${(0.34 + envelope * 0.24).toFixed(3)})`
          : `rgba(186, 230, 253, ${(0.13 + (r % 2) * 0.08).toFixed(3)})`;
        ctx.lineWidth = isCore ? 1.8 : 0.9;
        ctx.stroke();
      }

      // Conexões transversais da malha
      ctx.lineWidth = 0.75;
      for (let r = 0; r < ribbons - 1; r += 1) {
        for (let s = 0; s < segments - 1; s += 1) {
          const a = grid[r][s];
          const b = grid[r + 1][s];
          const c = grid[r][s + 1];

          const alpha = (0.055 + a.glow * 0.24) * (0.7 + envelope * 0.3);
          if (alpha < 0.04) continue;

          ctx.strokeStyle = `rgba(125, 211, 252, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          if ((r + s) % 2 === 0) ctx.lineTo(c.x, c.y);
          ctx.stroke();
        }
      }

      // Pulsos luminosos em verde-lima percorrendo as trilhas
      if (!reducedMotion) {
        for (let k = 0; k < 4; k += 1) {
          const rIdx = (k * 3 + 1) % ribbons;
          const pos = ((tempo * 0.22 + k * 0.27) % 1) * (segments - 1);
          const i0 = Math.floor(pos);
          const i1 = Math.min(segments - 1, i0 + 1);
          const frac = pos - i0;
          const p0 = grid[rIdx][i0];
          const p1 = grid[rIdx][i1];
          const px = lerp(p0.x, p1.x, frac);
          const py = lerp(p0.y, p1.y, frac);

          const grad = ctx.createRadialGradient(px, py, 0, px, py, 16);
          grad.addColorStop(0, 'rgba(210, 255, 0, 0.85)');
          grad.addColorStop(1, 'rgba(210, 255, 0, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(px, py, 16, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Nós e hubs
      for (let r = 0; r < ribbons; r += 2) {
        for (let s = 0; s < segments; s += 2) {
          const pt = grid[r][s];
          if (pt.glow < 0.14) continue;

          if (pt.isHub) {
            ctx.fillStyle = `rgba(210, 255, 0, ${(0.45 + pt.glow * 0.5).toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, 3.2, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = `rgba(224, 242, 254, ${(0.18 + pt.glow * 0.45).toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, 1.4, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    };

    const loop = () => {
      if (!document.hidden) {
        drawFrame();
      }
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    resize();
    onScroll();
    smoothGlobalP = targetGlobalP;
    loop();

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <canvas
      id="rede-bg"
      ref={canvasRef}
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0 h-screen w-screen will-change-[opacity,transform]"
    />
  );
}
