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
  const [stickyTop, setStickyTop] = useState<number>(57);
  const [progress, setProgress] = useState<number>(isFirst ? 1 : 0);
  const [isDesktopAnimated, setIsDesktopAnimated] = useState<boolean>(false);

  const targetProgressRef = useRef<number>(isFirst ? 1 : 0);
  const currentProgressRef = useRef<number>(isFirst ? 1 : 0);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktopQuery = window.matchMedia('(min-width: 1024px)');

    const updateMode = () => {
      const enabled = !motionQuery.matches && desktopQuery.matches;
      setIsDesktopAnimated(enabled);
      if (!enabled) {
        targetProgressRef.current = 1;
        currentProgressRef.current = 1;
        setProgress(1);
      }
    };

    updateMode();
    motionQuery.addEventListener('change', updateMode);
    desktopQuery.addEventListener('change', updateMode);

    return () => {
      motionQuery.removeEventListener('change', updateMode);
      desktopQuery.removeEventListener('change', updateMode);
    };
  }, []);

  useEffect(() => {
    if (!isDesktopAnimated) return;

    let rafId = 0;

    const measureTarget = () => {
      const el = sectionRef.current;
      if (!el) return;

      const vh = window.innerHeight;
      const rect = el.getBoundingClientRect();
      const headerHeight = 57;

      const computedTop =
        rect.height <= vh - headerHeight ? headerHeight : Math.round(vh - rect.height);
      setStickyTop(computedTop);

      if (isFirst) {
        targetProgressRef.current = 1;
        return;
      }

      const atDocBottom =
        window.scrollY + vh >= document.documentElement.scrollHeight - 4;
      if (atDocBottom && rect.top < vh) {
        targetProgressRef.current = 1;
        return;
      }

      const startY = vh * 0.94;
      const endY = headerHeight;
      const raw = (startY - rect.top) / Math.max(1, startY - endY);
      targetProgressRef.current = Math.max(0, Math.min(1, raw));
    };

    const tick = () => {
      const target = targetProgressRef.current;
      const current = currentProgressRef.current;
      const diff = target - current;

      if (Math.abs(diff) < 0.0006) {
        currentProgressRef.current = target;
        setProgress(target);
        rafId = 0;
        return;
      }

      const next = current + diff * 0.12;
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
  }, [isDesktopAnimated, isFirst]);

  const eased = smoothstep(progress);
  const scale = isDesktopAnimated && !isFirst ? 0.965 + 0.035 * eased : 1;
  const opacity = isDesktopAnimated && !isFirst ? 0.9 + 0.1 * eased : 1;
  const radius = isDesktopAnimated && !isFirst ? Math.round((1 - eased) * 28) : 0;

  return (
    <div
      ref={sectionRef}
      style={
        isDesktopAnimated
          ? {
              position: 'sticky',
              top: `${stickyTop}px`,
              zIndex: layerIndex * 10,
              opacity: progress < 0.999 ? Number(opacity.toFixed(4)) : 1,
              transform: progress < 0.999 ? `scale(${scale.toFixed(4)})` : 'none',
              borderRadius: radius > 0 ? `${radius}px` : '0px',
              overflow: radius > 0 ? 'hidden' : 'visible',
              transformOrigin: 'center top',
              boxShadow:
                !isFirst && eased > 0.02
                  ? '0 -24px 64px rgba(24, 26, 31, 0.12)'
                  : 'none',
            }
          : undefined
      }
    >
      {children}
    </div>
  );
}

export default SpaceshipSection;
