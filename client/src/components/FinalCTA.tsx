import React from 'react';
import { Sparkles, ArrowRight, Compass, ShieldCheck } from 'lucide-react';

interface FinalCTAProps {
  onStartPlanning: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onStartPlanning }) => {
  return (
    <section className="py-20 md:py-28 bg-slate-950 text-white relative overflow-hidden">
      {/* Editorial aura glowing backgrounds */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[850px] h-[350px] bg-gradient-to-r from-emerald-600/30 via-teal-600/25 to-emerald-800/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Top badge */}
        <div className="inline-flex items-center gap-2 bg-emerald-950/80 border border-emerald-800 text-emerald-400 text-xs font-bold px-3.5 py-1.5 rounded-full mb-6">
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          <span>Ready in under 5 seconds</span>
        </div>

        {/* Headline */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-white tracking-tight leading-tight text-balance">
          Your next adventure is{' '}
          <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-200 bg-clip-text text-transparent italic font-serif">
            closer than you think.
          </span>
        </h2>

        {/* Supporting text */}
        <p className="mt-5 text-base sm:text-lg md:text-xl text-slate-300 max-w-xl mx-auto leading-relaxed text-balance">
          Tell Triply where you want to go. We'll help you figure out the rest.
        </p>

        {/* CTA Button */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onStartPlanning}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-display font-bold text-base px-8 py-4 rounded-full shadow-glow hover:shadow-glow-lg transition-all duration-200 active:scale-[0.98] group"
          >
            <span>Create my trip</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <a
            href="#destinations"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-white font-semibold text-sm px-6 py-4 rounded-full border border-slate-700/80 transition-colors"
          >
            <Compass className="w-4 h-4 text-emerald-400" />
            <span>Browse 6 featured destinations</span>
          </a>
        </div>

        {/* Footnote reassurance */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            Instant interactive generation
          </span>
          <span>•</span>
          <span>No credit card required</span>
          <span>•</span>
          <span>Customizable daily schedules</span>
        </div>
      </div>
    </section>
  );
};
