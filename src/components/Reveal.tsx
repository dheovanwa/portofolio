import { useEffect, useRef, useState, type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  delayMs?: number;
  className?: string;
}

export function Reveal({ children, delayMs = 0, className = '' }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [animating, setAnimating] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => {
      if (motionQuery.matches) {
        setRevealed(true);
        setAnimating(false);
      }
    };
    motionQuery.addEventListener('change', onChange);
    return () => motionQuery.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (revealed) return;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setAnimating(true);
            setRevealed(true);
            observer.unobserve(entry.target);
            break;
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(node);

    const fallbackTimer = window.setTimeout(() => {
      setRevealed(true);
    }, 1500);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
    };
  }, [revealed]);

  return (
    <div
      ref={ref}
      onTransitionEnd={() => setAnimating(false)}
      style={{
        transitionDelay: revealed ? `${delayMs}ms` : '0ms',
        willChange: animating ? 'transform, opacity' : 'auto',
      }}
      className={`motion-reveal ${revealed ? 'is-revealed' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

export default Reveal;
