import React, { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

/**
 * Image with a designed fallback. Product photos are supplied by makers, so a
 * dead or slow URL should never leave a broken-image icon on the landing page.
 * Instead we render a warm, branded placeholder that keeps the layout intact.
 */
const CraftImage = ({
  src,
  alt = '',
  className = '',
  loading = 'lazy',
  fallbackClassName = '',
}) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`grid place-items-center bg-gradient-to-br from-craft-100 via-craft-50 to-accent-50 ${fallbackClassName || className}`}
      >
        <span className="grid h-12 w-12 place-items-center rounded-full bg-white/75 text-accent shadow-sm">
          <Sparkles className="h-5 w-5" aria-hidden="true" />
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

export default CraftImage;
