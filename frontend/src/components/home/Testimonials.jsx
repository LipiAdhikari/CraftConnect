import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';

const TESTIMONIALS = [
  {
    quote:
      'I know exactly who made my shawl and how much they earned. That changes the feeling of wearing it — it is no longer just a purchase.',
    name: 'Priya Sharma',
    role: 'Buyer',
    location: 'Kathmandu',
    initials: 'PS',
  },
  {
    quote:
      'For the first time, my weaving pays for itself. CraftConnect brought buyers to my loom, not to a middleman. I can finally plan for next season.',
    name: 'Maya Gurung',
    role: 'Artisan',
    location: 'Palpa',
    initials: 'MG',
  },
  {
    quote:
      'The Craft Passport is genius. I scanned the QR code and watched the potter shape my vase. It arrived with a handwritten note from his workshop.',
    name: 'Daniel Weber',
    role: 'Buyer',
    location: 'Berlin',
    initials: 'DW',
  },
];

const Testimonials = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return undefined;

    const timer = setInterval(() => {
      setActive((current) => (current + 1) % TESTIMONIALS.length);
    }, 6500);

    return () => clearInterval(timer);
  }, [active, paused]);

  const goTo = (index) => setActive((index + TESTIMONIALS.length) % TESTIMONIALS.length);
  const testimonial = TESTIMONIALS[active];

  return (
    <div
      className="relative overflow-hidden rounded-[2rem] bg-craft-900 px-6 py-12 text-white sm:px-10 md:px-14 md:py-16"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-accent/20 blur-[90px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-craft-50/10 blur-[80px]"
        aria-hidden="true"
      />

      <Quote
        className="pointer-events-none absolute right-8 top-8 h-24 w-24 text-white/[0.06] md:h-36 md:w-36"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <div className="mb-6 flex items-center justify-center gap-1" aria-label="Rated 5 out of 5">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star key={index} className="h-4 w-4 fill-accent-300 text-accent-300" />
          ))}
        </div>

        <div key={active} className="card-enter">
          <blockquote className="font-display text-2xl font-medium leading-snug text-craft-50 sm:text-3xl md:text-[2.35rem]">
            “{testimonial.quote}”
          </blockquote>

          <div className="mt-8 flex items-center justify-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/10 text-sm font-bold text-accent-200">
              {testimonial.initials}
            </span>
            <div className="text-left">
              <p className="text-sm font-semibold text-white">{testimonial.name}</p>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-craft-300">
                {testimonial.role} · {testimonial.location}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-9 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => goTo(active - 1)}
            aria-label="Previous testimonial"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-craft-200 transition-all hover:border-white/40 hover:bg-white/10 hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Testimonials">
            {TESTIMONIALS.map((item, index) => (
              <button
                key={item.name}
                type="button"
                role="tab"
                aria-selected={active === index}
                aria-label={`Show testimonial from ${item.name}`}
                onClick={() => goTo(index)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  active === index ? 'w-8 bg-accent' : 'w-1.5 bg-white/25 hover:bg-white/50'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => goTo(active + 1)}
            aria-label="Next testimonial"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-craft-200 transition-all hover:border-white/40 hover:bg-white/10 hover:text-white"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mx-auto mt-7 h-px w-40 overflow-hidden rounded-full bg-white/10">
          <div
            key={active}
            className={`quote-progress h-full w-full bg-accent ${paused ? '[animation-play-state:paused]' : ''}`}
          />
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
