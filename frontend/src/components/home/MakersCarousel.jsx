import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronLeft, ChevronRight, MapPin, Quote } from 'lucide-react';
import CraftImage from './CraftImage';

/**
 * Horizontal, snap-scrolling roster of makers. Each card links through to the
 * maker's featured craft so buyers can read the full Craft Passport.
 */
const MakersCarousel = ({ makers = [] }) => {
  const scrollerRef = useRef(null);

  const scrollByPage = (direction) => {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = Math.min(el.clientWidth * 0.8, 660);
    el.scrollBy({ left: direction * amount, behavior: 'smooth' });
  };

  if (!makers.length) return null;

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-accent">
            <span className="h-px w-8 bg-accent" aria-hidden="true" />
            Meet the makers
          </p>
          <h2 className="font-display text-4xl font-semibold tracking-tight text-craft-900 sm:text-5xl">
            Behind every piece,
            <br className="hidden sm:block" /> a pair of hands.
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByPage(-1)}
            aria-label="Previous makers"
            className="grid h-11 w-11 place-items-center rounded-full border border-craft-300 text-craft-700 transition-all hover:border-craft-900 hover:bg-craft-900 hover:text-white"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollByPage(1)}
            aria-label="Next makers"
            className="grid h-11 w-11 place-items-center rounded-full border border-craft-300 text-craft-700 transition-all hover:border-craft-900 hover:bg-craft-900 hover:text-white"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3"
      >
        {makers.map((maker) => (
          <Link
            key={maker.key}
            to={maker.href}
            className="group relative aspect-[4/5] w-[78vw] max-w-[330px] shrink-0 snap-start overflow-hidden rounded-[1.75rem] border border-craft-200 bg-craft-200 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl sm:w-[330px]"
          >
            <CraftImage
              src={maker.image}
              alt={`${maker.name}'s craft`}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-craft-900 via-craft-900/45 to-transparent" aria-hidden="true" />

            <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5">
              <span className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-md">
                {maker.category}
              </span>
              <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>

            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <Quote className="mb-2 h-5 w-5 text-accent-300" aria-hidden="true" />
              <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-craft-100/95">
                “{maker.story}”
              </p>
              <p className="font-display text-2xl font-semibold leading-tight">{maker.name}</p>
              <p className="mt-1 flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-craft-200">
                <MapPin className="h-3.5 w-3.5 text-accent-300" />
                {maker.location}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-white/90 transition-colors group-hover:text-accent-200">
                View their craft
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default MakersCarousel;
