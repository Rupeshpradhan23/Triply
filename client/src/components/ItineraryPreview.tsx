import React, { useState } from 'react';
import { 
  Sun, 
  MapPin, 
  Clock, 
  Navigation, 
  Sparkles, 
  ChevronRight,
  TrendingUp,
  CheckCircle2,
  Share2,
  Bookmark
} from 'lucide-react';
import { BALI_SAMPLE_PLAN } from '../data/samplePlans';

interface ItineraryPreviewProps {
  onFullPreviewClick?: () => void;
}

export const ItineraryPreview: React.FC<ItineraryPreviewProps> = ({ onFullPreviewClick }) => {
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);
  const trip = BALI_SAMPLE_PLAN;
  const currentDay = trip.days[selectedDayIndex] || trip.days[0];

  return (
    <div className="relative bg-slate-900 text-white rounded-2xl md:rounded-3xl p-5 md:p-6 shadow-2xl border border-slate-800 flex flex-col justify-between overflow-hidden group">
      {/* Ambient background glow */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-emerald-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-teal-500/15 rounded-full blur-3xl pointer-events-none" />

      {/* Product Top Header Bar */}
      <div>
        <div className="flex items-center justify-between pb-3.5 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 p-0.5 flex items-center justify-center shadow-md shadow-emerald-500/30">
              <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center">
                <Navigation className="w-4 h-4 text-emerald-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  {trip.destination.toUpperCase()} · {trip.duration} DAYS
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span className="text-[11px] text-slate-400">{trip.pacing} Pace</span>
              </div>
              <h3 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
                {currentDay.dayTitle}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              aria-label="Bookmark"
              className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              <Bookmark className="w-4 h-4" />
            </button>
            <button
              aria-label="Share itinerary"
              className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Day Selector Pills & Trip Progress */}
        <div className="flex items-center justify-between my-3.5 gap-2">
          <div className="flex items-center gap-1.5 overflow-x-auto py-1 no-scrollbar">
            {trip.days.map((day, idx) => (
              <button
                key={day.dayNumber}
                type="button"
                onClick={() => setSelectedDayIndex(idx)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedDayIndex === idx
                    ? 'bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-500/25'
                    : 'bg-slate-800/70 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                Day 0{day.dayNumber}
              </button>
            ))}
          </div>

          {/* Weather Pill */}
          <div className="flex items-center gap-1.5 bg-slate-800/80 border border-slate-700/60 px-2.5 py-1.5 rounded-lg text-xs shrink-0">
            <Sun className="w-3.5 h-3.5 text-amber-400" />
            <span className="font-semibold text-slate-200">{currentDay.weather.temp}</span>
            <span className="text-[11px] text-slate-400 hidden sm:inline">Sunny Ubud</span>
          </div>
        </div>

        {/* Mini Interactive Map & Route Preview */}
        <div className="relative h-28 w-full bg-slate-950/80 rounded-xl border border-slate-800/80 overflow-hidden mb-4 p-2">
          {/* Subtle stylized vector terrain lines */}
          <svg className="absolute inset-0 w-full h-full opacity-30 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-pattern" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-pattern)" />
            {/* Topographic organic contour curves */}
            <path d="M 0 30 Q 100 10, 200 45 T 400 30" fill="none" stroke="rgba(16,185,129,0.15)" strokeWidth="1.5" />
            <path d="M 0 70 Q 150 90, 250 60 T 450 80" fill="none" stroke="rgba(16,185,129,0.12)" strokeWidth="1.5" />
          </svg>

          {/* SVG Animated Route Line Connecting Activities */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 350 110" preserveAspectRatio="none">
            <path
              d="M 40 30 C 100 25, 140 70, 190 40 S 280 85, 310 50"
              fill="none"
              stroke="#10b981"
              strokeWidth="2.5"
              strokeDasharray="4 4"
              className="animate-pulse"
            />
          </svg>

          {/* Map Stops Coordinates */}
          <div className="absolute inset-0 flex items-center justify-between px-6 z-10">
            {currentDay.activities.map((act, i) => (
              <div key={act.id} className="relative group/pin flex flex-col items-center">
                <div className="w-6 h-6 rounded-full bg-emerald-500 text-slate-950 font-bold text-[10px] flex items-center justify-center ring-4 ring-emerald-500/20 shadow-md transition-transform group-hover/pin:scale-125">
                  {i + 1}
                </div>
                <span className="text-[10px] font-semibold text-slate-300 mt-1 max-w-[70px] truncate text-center">
                  {act.time}
                </span>
                {/* Mini tooltip */}
                <div className="absolute -top-8 bg-slate-800 text-white text-[10px] font-medium px-2 py-0.5 rounded shadow-lg opacity-0 group-hover/pin:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-slate-700">
                  {act.title}
                </div>
              </div>
            ))}
          </div>

          <div className="absolute bottom-1 right-2 z-10 text-[10px] text-emerald-400 font-mono flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            Route Optimized · 4 Stops
          </div>
        </div>

        {/* Timeline Activities List */}
        <div className="space-y-2.5">
          {currentDay.activities.map((act, index) => (
            <div
              key={act.id}
              className="flex items-start gap-3 p-2.5 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700/50 hover:border-emerald-500/40 transition-all duration-200"
            >
              <div className="flex flex-col items-center justify-center shrink-0 w-12 text-center">
                <span className="text-xs font-mono font-bold text-emerald-400">
                  {act.time}
                </span>
                <span className="text-[10px] text-slate-400">
                  {act.durationMinutes}m
                </span>
              </div>

              <div className="w-px h-8 bg-slate-700 self-center" />

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <h4 className="text-xs font-bold text-white truncate">
                    {act.title}
                  </h4>
                  {act.tag && (
                    <span className="text-[9px] font-medium bg-emerald-950/80 text-emerald-300 border border-emerald-800/80 px-1.5 py-0.5 rounded shrink-0">
                      {act.tag}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3 mt-1 text-[11px] text-slate-400">
                  <span className="flex items-center gap-1 truncate">
                    <MapPin className="w-3 h-3 text-slate-500 shrink-0" />
                    {act.location}
                  </span>
                  <span className="text-slate-300 font-medium shrink-0">
                    ₹{act.estimatedCost}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Spend & Dynamic Stats Footer */}
      <div className="mt-4 pt-3.5 border-t border-slate-800 flex items-center justify-between text-xs">
        <div className="flex items-center gap-3">
          <div>
            <div className="text-[10px] text-slate-400 uppercase tracking-wider">Est. Day Spend</div>
            <div className="text-sm font-extrabold text-white font-display">
              ₹{currentDay.totalEstimatedSpend.toLocaleString('en-IN')}
            </div>
          </div>
          <div className="h-6 w-px bg-slate-800" />
          <div>
            <div className="text-[10px] text-slate-400 uppercase tracking-wider">Trip Budget Track</div>
            <div className="flex items-center gap-1 text-emerald-400 font-semibold text-xs">
              <TrendingUp className="w-3.5 h-3.5" />
              On Track
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onFullPreviewClick}
          className="flex items-center gap-1 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-3 py-1.5 rounded-lg font-semibold text-xs transition-all group/btn"
        >
          <span>Explore Plan</span>
          <ChevronRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </div>
  );
};
