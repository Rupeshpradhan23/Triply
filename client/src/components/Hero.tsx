import React from 'react';
import { ArrowRight, Compass, Sparkles, MapPin, ShieldCheck, Zap } from 'lucide-react';
import { TripPlanner } from './TripPlanner';
import { ItineraryPreview } from './ItineraryPreview';
import { TripPreferences } from '../types';

interface HeroProps {
  onGenerate: (preferences: TripPreferences) => void;
  onExploreDestinations: () => void;
  selectedDestination?: string;
  onFullPreviewClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onGenerate,
  onExploreDestinations,
  selectedDestination,
  onFullPreviewClick,
}) => {
  const scrollToPlanner = () => {
    const el = document.getElementById('trip-planner-card');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
      {/* Editorial background subtle glow gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] md:w-[950px] h-[450px] bg-gradient-to-tr from-emerald-200/40 via-teal-100/30 to-amber-100/30 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-10 right-10 w-96 h-96 bg-sand-200/50 rounded-full blur-2xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Announcement Pill */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 bg-white/90 border border-sand-200/90 shadow-subtle px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-800">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>Next-Gen Travel Engine</span>
            <span className="text-sand-400">|</span>
            <span className="text-emerald-700 font-bold">Zero guesswork, complete itineraries</span>
          </div>
        </div>

        {/* Hero Headings */}
        <div className="max-w-4xl mx-auto text-center mb-10 md:mb-14">
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-extrabold text-slate-900 tracking-tight leading-[1.12] text-balance">
            Your next trip,{' '}
            <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-800 bg-clip-text text-transparent italic font-serif">
              planned in seconds.
            </span>
          </h1>
          <p className="mt-5 text-base sm:text-lg md:text-xl text-slate-600 font-normal max-w-2xl mx-auto leading-relaxed text-balance">
            Plan unforgettable trips with a personalized itinerary built around your time, budget, and interests.
          </p>

          {/* CTAs */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <button
              onClick={scrollToPlanner}
              className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm sm:text-base px-6 py-3.5 rounded-full shadow-elevated hover:shadow-slate-900/20 transition-all duration-200 active:scale-[0.98] group"
            >
              <span>Start planning</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={onExploreDestinations}
              className="inline-flex items-center gap-2 bg-white/90 hover:bg-white text-slate-800 hover:text-slate-900 font-semibold text-sm sm:text-base px-6 py-3.5 rounded-full border border-sand-300 shadow-sm hover:border-slate-400 transition-all duration-200 active:scale-[0.98]"
            >
              <Compass className="w-4 h-4 text-emerald-600" />
              <span>Explore destinations</span>
            </button>
          </div>

          {/* Value Props Bar */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs font-medium text-slate-500">
            <div className="flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-emerald-600" />
              <span>Personalized Day Plans</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-emerald-600" />
              <span>Optimal Travel Routes</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Transparent Budget Estimates</span>
            </div>
          </div>
        </div>

        {/* Hero Two-Column Showcase: Interactive Planner + Live Product Visual Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto">
          {/* Left Column: Interactive Trip Planner Card */}
          <div className="lg:col-span-6 w-full">
            <TripPlanner
              initialDestination={selectedDestination}
              onGenerate={onGenerate}
            />
          </div>

          {/* Right Column: Hero Visual - Triply Product Preview */}
          <div className="lg:col-span-6 w-full">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between px-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                  Live Product Output Preview
                </span>
                <span className="text-xs text-slate-500 font-mono">Sample: Bali Itinerary</span>
              </div>
              <ItineraryPreview onFullPreviewClick={onFullPreviewClick} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
