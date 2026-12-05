import React, { useState } from 'react';
import { ArrowUpRight, MapPin, ScanLine, ShieldCheck } from 'lucide-react';
import CraftImage from './CraftImage';

const CRAFTS = [
  {
    id: 'dhaka',
    name: 'Dhaka Topi',
    craft: 'Handwoven textile',
    artisan: 'Maya Gurung',
    location: 'Palpa',
    price: 1200,
    parts: { artisan: 900, materials: 200, fee: 100 },
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Dhaka_Topi_on_Display_at_Patan_Durbar_Square.jpg/1280px-Dhaka_Topi_on_Display_at_Patan_Durbar_Square.jpg',
    note: 'Twenty years at the loom, carrying her family’s patterns into the next generation.',
  },
  {
    id: 'pashmina',
    name: 'Pashmina Shawl',
    craft: 'Himalayan pashmina',
    artisan: 'Sita Tamang',
    location: 'Kathmandu',
    price: 4500,
    parts: { artisan: 3500, materials: 800, fee: 200 },
    image:
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=900&auto=format&fit=crop',
    note: 'Handwoven from wool sourced directly from Himalayan herders she knows by name.',
  },
  {
    id: 'vase',
    name: 'Clay Vase',
    craft: 'Bhaktapur pottery',
    artisan: 'Ram Bahadur Prajapati',
    location: 'Bhaktapur',
    price: 2000,
    parts: { artisan: 1500, materials: 400, fee: 100 },
    image:
      'https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=900&auto=format&fit=crop',
    note: 'Five generations of shaping clay in the same courtyards of Bhaktapur.',
  },
];

const PART_META = {
  artisan: {
    label: 'Artisan cut',
    description: 'Paid directly to the maker',
    bar: 'bg-accent',
    dot: 'bg-accent',
    text: 'text-accent-600',
  },
  materials: {
    label: 'Materials',
    description: 'Wool, clay, wood & natural dyes',
    bar: 'bg-craft-800',
    dot: 'bg-craft-800',
    text: 'text-craft-800',
  },
  fee: {
    label: 'Platform fee',
    description: 'Keeps verification & shipping running',
    bar: 'bg-craft-300',
    dot: 'bg-craft-300',
    text: 'text-craft-600',
  },
};

const PassportDemo = () => {
  const [craftIndex, setCraftIndex] = useState(0);
  const [activePart, setActivePart] = useState('artisan');

  const craft = CRAFTS[craftIndex];
  const total = craft.parts.artisan + craft.parts.materials + craft.parts.fee;
  const artisanPct = Math.round((craft.parts.artisan / total) * 100);

  return (
    <div className="overflow-hidden rounded-[2rem] border border-craft-200 bg-white shadow-[0_30px_80px_-60px_rgba(44,41,38,0.6)]">
      <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
        {/* Visual side */}
        <div className="relative min-h-[320px] overflow-hidden bg-craft-900 lg:min-h-full">
          <CraftImage
            key={craft.id}
            src={craft.image}
            alt={`${craft.name} by ${craft.artisan}`}
            className="card-enter absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-craft-900 via-craft-900/25 to-transparent" aria-hidden="true" />

          <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-md">
            <ScanLine className="h-3.5 w-3.5 text-accent-200" />
            Craft passport
          </div>

          <div className="absolute inset-x-0 bottom-0 p-6 text-white">
            <p className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-craft-200">
              <MapPin className="h-3.5 w-3.5 text-accent-300" />
              {craft.location}, Nepal
            </p>
            <p className="font-display text-3xl font-semibold">{craft.artisan}</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-craft-100/85">
              “{craft.note}”
            </p>
          </div>
        </div>

        {/* Interactive side */}
        <div className="flex flex-col p-6 sm:p-9">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-2xl font-semibold text-craft-900">
              Read the price like a story.
            </h3>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-green-700">
              <ShieldCheck className="h-3.5 w-3.5" />
              Verified
            </span>
          </div>

          {/* Craft selector */}
          <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Choose a craft to inspect">
            {CRAFTS.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setCraftIndex(index)}
                aria-pressed={craftIndex === index}
                className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition-all ${
                  craftIndex === index
                    ? 'border-craft-900 bg-craft-900 text-white shadow-sm'
                    : 'border-craft-200 bg-craft-50 text-craft-600 hover:border-craft-400 hover:text-craft-900'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-craft-500">
                Fair price
              </p>
              <p className="font-display text-4xl font-semibold text-craft-900">
                NPR {craft.price.toLocaleString()}
              </p>
            </div>
            <div className="text-right">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-craft-500">
                Goes to the maker
              </p>
              <p className="font-display text-3xl font-semibold text-accent">{artisanPct}%</p>
            </div>
          </div>

          {/* Segmented bar */}
          <div className="mt-6 flex h-4 w-full overflow-hidden rounded-full bg-craft-100">
            {Object.entries(craft.parts).map(([key, value]) => {
              const meta = PART_META[key];
              const pct = (value / total) * 100;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActivePart(key)}
                  onMouseEnter={() => setActivePart(key)}
                  aria-label={`${meta.label}: NPR ${value.toLocaleString()} (${Math.round(pct)}%)`}
                  aria-pressed={activePart === key}
                  className={`${meta.bar} h-full border-r-2 border-white/70 last:border-r-0 outline-offset-2 transition-[width,opacity] duration-700 ${
                    activePart === key ? 'opacity-100' : 'opacity-70 hover:opacity-95'
                  }`}
                  style={{ width: `${pct}%` }}
                />
              );
            })}
          </div>

          <div className="mt-5 grid gap-2">
            {Object.entries(craft.parts).map(([key, value]) => {
              const meta = PART_META[key];
              const isActive = activePart === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActivePart(key)}
                  className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                    isActive
                      ? 'border-accent/40 bg-accent-50'
                      : 'border-transparent bg-craft-50 hover:bg-craft-100'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${meta.dot}`} aria-hidden="true" />
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-craft-900">{meta.label}</span>
                      <span className={`block truncate text-[11px] ${isActive ? meta.text : 'text-craft-500'}`}>
                        {meta.description}
                      </span>
                    </span>
                  </span>
                  <span className="ml-3 text-right">
                    <span className="block font-display text-lg font-semibold text-craft-900">
                      NPR {value.toLocaleString()}
                    </span>
                    <span className="block text-[11px] font-bold text-craft-500">
                      {Math.round((value / total) * 100)}%
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
            <p className="max-w-[260px] text-xs leading-relaxed text-craft-500">
              No hidden markups. This is the exact split behind every listing.
            </p>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent">
              Scan any product to verify
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PassportDemo;
