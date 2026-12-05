import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  Hammer,
  HeartHandshake,
  Package,
  ScanLine,
  Search,
  Sparkles,
} from 'lucide-react';

const JOURNEYS = {
  buyer: {
    label: 'I’m a buyer',
    eyebrow: 'Your journey',
    title: 'From a scroll to a story you can hold.',
    steps: [
      {
        icon: Search,
        title: 'Discover with intent',
        description:
          'Browse by craft, district, or maker. Every listing shows where it came from before it shows a price.',
      },
      {
        icon: ScanLine,
        title: 'Read the Craft Passport',
        description:
          'Scan the QR code to meet the artisan, see the origin, and inspect the full price breakdown.',
      },
      {
        icon: Package,
        title: 'Buy direct, without markups',
        description:
          'Checkout securely and receive your piece straight from the workshop — with a note from its maker.',
      },
    ],
    cta: { label: 'Explore the marketplace', to: '/marketplace' },
    note: 'Free to browse · Secure checkout · Buyer protection',
  },
  artisan: {
    label: 'I’m an artisan',
    eyebrow: 'Your journey',
    title: 'Your craft deserves a fair price.',
    steps: [
      {
        icon: Hammer,
        title: 'Share your craft',
        description:
          'Create a profile with your story, workshop photos, and the traditions behind your work.',
      },
      {
        icon: BadgeCheck,
        title: 'Get verified',
        description:
          'Our team confirms your identity, materials, and process — building trust with every buyer.',
      },
      {
        icon: HeartHandshake,
        title: 'Earn directly',
        description:
          'Set a fair price, list your pieces, and receive payment straight from the buyer. No middleman.',
      },
    ],
    cta: { label: 'Apply as an artisan', to: '/register/artisan' },
    note: 'Free to apply · 2–3 day review · Direct payouts',
  },
};

const JourneyTabs = () => {
  const [tab, setTab] = useState('buyer');
  const journey = JOURNEYS[tab];

  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-craft-900 px-5 py-10 text-craft-50 sm:px-8 md:px-12 md:py-14">
      <div
        className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-accent/20 blur-[100px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-craft-50/10 blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-accent-300">
            <Sparkles className="h-4 w-4" />
            How it works
          </p>
          <h2 className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            {journey.title}
          </h2>
        </div>

        <div
          className="inline-flex w-full max-w-xs rounded-full border border-white/10 bg-white/[0.06] p-1 backdrop-blur-sm sm:w-auto"
          role="tablist"
          aria-label="Choose your journey"
        >
          {Object.entries(JOURNEYS).map(([key, item]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={tab === key}
              onClick={() => setTab(key)}
              className={`flex-1 whitespace-nowrap rounded-full px-4 py-2.5 text-xs font-semibold transition-all duration-300 sm:px-5 ${
                tab === key
                  ? 'bg-accent text-white shadow-lg shadow-accent/25'
                  : 'text-craft-300 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div key={tab} className="card-enter relative z-10 mt-10 grid gap-4 md:grid-cols-3">
        {journey.steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <div
              key={step.title}
              className="group relative rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-white/[0.07]"
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-accent/15 text-accent-300 transition-colors group-hover:bg-accent group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="font-display text-3xl font-semibold text-white/15 transition-colors group-hover:text-white/30">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">{step.title}</h3>
              <p className="text-sm leading-relaxed text-craft-300">{step.description}</p>
            </div>
          );
        })}
      </div>

      <div className="relative z-10 mt-9 flex flex-col gap-4 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-craft-400">
          {journey.note}
        </p>
        <Link
          to={journey.cta.to}
          className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/20 transition-all hover:bg-accent-hover"
        >
          {journey.cta.label}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
};

export default JourneyTabs;
