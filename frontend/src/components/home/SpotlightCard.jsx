import React, { useRef } from 'react';

/**
 * A card that tracks the pointer and renders a warm radial spotlight under
 * the cursor. Purely decorative, so it stops at the pointer events layer.
 */
const SpotlightCard = ({ children, className = '', as: Tag = 'div' }) => {
  const ref = useRef(null);

  const handleMove = (event) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    el.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  return (
    <Tag
      ref={ref}
      onMouseMove={handleMove}
      className={`spotlight-card ${className}`}
    >
      <span className="spotlight-glow" aria-hidden="true" />
      <div className="relative z-10 h-full">{children}</div>
    </Tag>
  );
};

export default SpotlightCard;
