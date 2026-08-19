import React, { useState } from 'react';
import { MapPin, Calendar, Wallet, Compass, ArrowRight, Sparkles } from 'lucide-react';
import { CURATED_DESTINATIONS } from '../data/destinations';
import { Destination } from '../types';

interface DestinationExplorerProps {
  onSelectDestination: (destName: string) => void;
}

export const DestinationExplorer: React.FC<DestinationExplorerProps> = ({ onSelectDestination }) => {
  const [filterStyle, setFilterStyle] = useState<string>('All');
  const destinations = CURATED_DESTINATIONS;

  const filters = ['All', 'Culture', 'Relaxation', 'Adventure', 'Food', 'Nightlife'];

  const filteredDestinations = filterStyle === 'All'
    ? destinations
    : destinations.filter((d) => d.curatedStyles.includes(filterStyle as any));

  return (
    <section className="py-20 md:py-32 bg-[#FAF9F6] relative overflow-hidden" id="destinations">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
              <Compass className="w-3.5 h-3.5 text-emerald-600" />
              <span>Curated Global Guides</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-slate-900 tracking-tight">
              Where will you go next?
            </h2>
            <p className="mt-3 text-base text-slate-600 max-w-xl">
              Hand-verified itineraries with realistic timelines, authentic culinary highlights, and accurate local budget estimates.
            </p>
          </div>

          {/* Style Filter Chips */}
          <div className="flex flex-wrap items-center gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilterStyle(f)}
                className={`text-xs font-semibold px-3.5 py-1.5 rounded-full transition-all ${
                  filterStyle === f
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-white text-slate-600 border border-sand-200 hover:bg-sand-100'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* 6 Destination Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredDestinations.map((dest) => (
            <div
              key={dest.id}
              className="group bg-white rounded-3xl border border-sand-200/90 overflow-hidden shadow-subtle hover:shadow-elevated hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Image Container */}
              <div className="relative h-60 w-full overflow-hidden">
                <img
                  src={dest.imageUrl}
                  alt={`${dest.name}, ${dest.country}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

                {/* Badge if present */}
                {dest.badge && (
                  <div className="absolute top-3.5 left-3.5 z-10">
                    <span className="inline-flex items-center gap-1 bg-slate-900/80 backdrop-blur-md text-emerald-400 border border-slate-700/80 text-[11px] font-bold px-2.5 py-1 rounded-full">
                      <Sparkles className="w-3 h-3" />
                      {dest.badge}
                    </span>
                  </div>
                )}

                {/* Best Season */}
                <div className="absolute top-3.5 right-3.5 z-10">
                  <span className="inline-flex items-center gap-1 bg-white/90 backdrop-blur-md text-slate-800 text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-xs">
                    <Calendar className="w-3 h-3 text-emerald-600" />
                    {dest.bestSeason}
                  </span>
                </div>

                {/* Destination name & country */}
                <div className="absolute bottom-3.5 left-4 right-4 z-10 text-white">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-300 mb-0.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{dest.country}</span>
                  </div>
                  <h3 className="text-2xl font-bold font-display tracking-tight text-white">
                    {dest.name}
                  </h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2 mb-4">
                    {dest.description}
                  </p>

                  {/* Curated Highlights Chips */}
                  <div className="space-y-1.5 mb-5">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Sample Curated Stops
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {dest.highlights.slice(0, 3).map((h) => (
                        <span
                          key={h}
                          className="text-[11px] bg-sand-100/80 text-slate-700 px-2.5 py-0.5 rounded-md font-medium"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer with Duration, Budget & Explore Button */}
                <div className="pt-4 border-t border-sand-100 flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block">
                      Rec. Plan
                    </span>
                    <span className="text-xs font-extrabold text-slate-900 font-display">
                      {dest.recommendedDuration} Days · ~₹{dest.averageBudget.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <a
                    href="#trip-planner-card"
                    onClick={() => onSelectDestination(`${dest.name}, ${dest.country}`)}
                    className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-emerald-700 text-white text-xs font-bold px-3.5 py-2 rounded-xl transition-all shadow-sm group/btn"
                  >
                    <span>Plan {dest.name}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
