import { useEffect, useRef, useState, type ReactNode } from 'react';

interface SpaceshipSectionProps {
  children: ReactNode;
  layerIndex: number;
  isFirst?: boolean;
}

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

export function SpaceshipSection({
  children,
  layerIndex,
  isFirst = false,
}: SpaceshipSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState<number>(isFirst ? 1 : 0);
  const [isMotionEnabled, setIsMotionEnabled] = useState<boolean>(false);

  const targetProgressRef = useRef<number>(isFirst ? 1 : 0);
  const currentProgressRef = useRef<number>(isFirst ? 1 : 0);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateMode = () => {
      const enabled = !motionQuery.matches && !isFirst;
      setIsMotionEnabled(enabled);
      if (!enabled) {
        targetProgressRef.current = 1;
        currentProgressRef.current = 1;
        setProgress(1);
      }
    };

    updateMode();
    motionQuery.addEventListener('change', updateMode);

    return () => {
      motionQuery.removeEventListener('change', updateMode);
    };
  }, [isFirst]);

  useEffect(() => {
    if (!isMotionEnabled) return;

    let rafId = 0;

    const measureTarget = () => {
      const el = sectionRef.current;
      if (!el) return;

      const vh = window.innerHeight;
      const rect = el.getBoundingClientRect();

      const atDocBottom =
        window.scrollY + vh >= document.documentElement.scrollHeight - 4;
      if (atDocBottom && rect.top < vh) {
        targetProgressRef.current = 1;
        return;
      }

      const startY = vh * 0.96;
      const endY = vh * 0.62;
      const raw = (startY - rect.top) / Math.max(1, startY - endY);
      targetProgressRef.current = Math.max(0, Math.min(1, raw));
    };

    const tick = () => {
      const target = targetProgressRef.current;
      const current = currentProgressRef.current;
      const diff = target - current;

      if (Math.abs(diff) < 0.001) {
        currentProgressRef.current = target;
        setProgress(target);
        rafId = 0;
        return;
      }

      const next = current + diff * 0.16;
      currentProgressRef.current = next;
      setProgress(next);
      rafId = window.requestAnimationFrame(tick);
    };

    const onScrollOrResize = () => {
      measureTarget();
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    measureTarget();
    currentProgressRef.current = targetProgressRef.current;
    setProgress(targetProgressRef.current);

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [isMotionEnabled]);

  const eased = smoothstep(progress);
  const translateY = isMotionEnabled ? (1 - eased) * 18 : 0;
  const opacity = isMotionEnabled ? 0.86 + 0.14 * eased : 1;
  const isSettled = !isMotionEnabled || progress >= 0.999;

  return (
    <div
      ref={sectionRef}
      style={{
        position: 'relative',
        zIndex: layerIndex * 10,
        opacity: isSettled ? 1 : Number(opacity.toFixed(4)),
        transform: isSettled
          ? 'none'
          : `translate3d(0, ${translateY.toFixed(2)}px, 0)`,
      }}
    >
      {children}
    </div>
  );
}

export default SpaceshipSection;
