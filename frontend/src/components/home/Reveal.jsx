import React, { useEffect, useRef, useState } from 'react';

/**
 * Reveals its children with a subtle fade + rise once they scroll into view.
 *
 * Uses IntersectionObserver for the happy path, plus a throttled scroll
 * fallback so content is never stranded invisible if the user jumps past a
 * section (anchor links, scrollbar drags, restored scroll positions).
 */
const Reveal = ({ children, className = '', delay = 0, y = 28 }) => {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return undefined;
    }

    let observer;
    let frame = null;
    let done = false;

    const cleanup = () => {
      done = true;
      observer?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };

    const reveal = () => {
      setShown(true);
      cleanup();
    };

    const checkPosition = () => {
      frame = null;
      if (done) return;
      const rect = el.getBoundingClientRect();
      const hasEntered = rect.top < window.innerHeight * 0.94 && rect.bottom > 0;
      const wasScrolledPast = rect.bottom <= 0;

      if (hasEntered || wasScrolledPast) reveal();
    };

    const onScroll = () => {
      if (done || frame) return;
      frame = requestAnimationFrame(checkPosition);
    };

    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) reveal();
      },
      { threshold: 0.01, rootMargin: '0px 0px -6% 0px' }
    );

    observer.observe(el);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    frame = requestAnimationFrame(checkPosition);

    return cleanup;
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${shown ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms`, '--reveal-y': `${y}px` }}
    >
      {children}
    </div>
  );
};

export default Reveal;
