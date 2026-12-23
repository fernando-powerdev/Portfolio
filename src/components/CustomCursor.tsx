import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);

  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let hasMoved = false;
    let rafId: number | null = null;
    let lastHovering = false;

    const tick = () => {
      rafId = null;
      if (document.hidden) return;

      ringX += (targetX - ringX) * 0.22;
      ringY += (targetY - ringY) * 0.22;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0) translate(-50%, -50%)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX.toFixed(2)}px, ${targetY.toFixed(2)}px, 0) translate(-50%, -50%)`;
      }

      if (Math.abs(targetX - ringX) >= 0.15 || Math.abs(targetY - ringY) >= 0.15) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const schedule = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;

      targetX = event.clientX;
      targetY = event.clientY;

      if (!hasMoved) {
        hasMoved = true;
        ringX = targetX;
        ringY = targetY;
        setVisible(true);
      }

      const nextHovering =
        event.target instanceof Element &&
        Boolean(event.target.closest('a, button, [role="button"], input, textarea, select'));

      if (nextHovering !== lastHovering) {
        lastHovering = nextHovering;
        setHovering(nextHovering);
      }

      schedule();
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      setPressed(true);
    };

    const onPointerUp = () => {
      setPressed(false);
    };

    const onMouseLeave = () => {
      hasMoved = false;
      setVisible(false);
    };

    const onMouseEnter = () => {
      if (hasMoved) setVisible(true);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, []);

  if (!enabled) return null;

  const scaleClass = pressed ? 'scale-[0.82]' : 'scale-100';

  return (
    <div
      aria-hidden="true"
      className={`no-print pointer-events-none fixed inset-0 z-[120] transition-opacity duration-150 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Anel minimalista verde-lima (50% menor) */}
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 will-change-transform"
      >
        <div
          className={`rounded-full border-[1.5px] border-[#d2ff00] transition-[width,height,background-color,transform] duration-150 ease-out ${scaleClass} ${
            hovering ? 'h-6 w-6 bg-[#d2ff00]/85' : 'h-5 w-5 bg-transparent'
          }`}
        />
      </div>

      {/* Ponto central de precisão */}
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 will-change-transform"
      >
        <div
          className={`h-1 w-1 rounded-full transition-colors duration-150 ${
            hovering ? 'bg-[#0a0a0a]' : 'bg-[#d2ff00]'
          }`}
        />
      </div>
    </div>
  );
}
