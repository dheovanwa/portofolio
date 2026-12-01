import { useEffect, useRef, useState, type ReactNode } from 'react';

interface SpaceshipSectionProps {
  children: ReactNode;
  layerIndex: number;
  isFirst?: boolean;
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

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktopQuery = window.matchMedia('(min-width: 1024px)');

    const updateMode = () => {
      const enabled = !motionQuery.matches && desktopQuery.matches;
      setIsDesktopAnimated(enabled);
      if (!enabled) {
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

    const measure = () => {
      const el = sectionRef.current;
      if (!el) return;

      const vh = window.innerHeight;
      const rect = el.getBoundingClientRect();
      const headerHeight = 57;

      // Stick at headerHeight if section fits in viewport, otherwise stick when bottom hits viewport bottom
      const computedTop =
        rect.height <= vh - headerHeight ? headerHeight : Math.round(vh - rect.height);
      setStickyTop(computedTop);

      if (isFirst) {
        setProgress(1);
        return;
      }

      // Interpolate 0 -> 1 as the section rises into the viewport
      const startY = vh * 0.92;
      const endY = headerHeight;
      const raw = (startY - rect.top) / Math.max(1, startY - endY);
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress(clamped);
    };

    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        measure();
      });
    };

    measure();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [isDesktopAnimated, isFirst]);

  const scale = isDesktopAnimated && !isFirst ? 0.95 + 0.05 * progress : 1;
  const radius = isDesktopAnimated && !isFirst ? Math.round((1 - progress) * 24) : 0;

  return (
    <div
      ref={sectionRef}
      style={
        isDesktopAnimated
          ? {
              position: 'sticky',
              top: `${stickyTop}px`,
              zIndex: layerIndex * 10,
              transform: progress < 0.999 ? `scale(${scale.toFixed(4)})` : 'none',
              borderRadius: radius > 0 ? `${radius}px` : '0px',
              overflow: radius > 0 ? 'hidden' : 'visible',
              transformOrigin: 'center top',
              boxShadow:
                !isFirst && progress > 0.02
                  ? '0 -16px 40px rgba(0, 0, 0, 0.14)'
                  : 'none',
            }
          : undefined
      }
      className="transition-shadow duration-200"
    >
      {children}
    </div>
  );
}

export default SpaceshipSection;
