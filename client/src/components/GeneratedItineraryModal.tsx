import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  X, 
  MapPin, 
  Clock, 
  Calendar, 
  Wallet, 
  Users, 
  Sparkles, 
  Check, 
  Download, 
  Share2, 
  Sun,
  Navigation,
  ChevronRight,
  TrendingUp,
  Bookmark
} from 'lucide-react';
import { GeneratedTrip, DayPlan, Activity } from '../types';

interface GeneratedItineraryModalProps {
  isOpen: boolean;
  trip: GeneratedTrip | null;
  onClose: () => void;
}

export const GeneratedItineraryModal: React.FC<GeneratedItineraryModalProps> = ({
  isOpen,
  trip,
  onClose,
}) => {
  const [activeDayIdx, setActiveDayIdx] = useState(0);
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState<'itinerary' | 'budget' | 'map'>('itinerary');

  if (!isOpen || !trip) return null;

  const currentDay = trip.days[activeDayIdx] || trip.days[0];

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `Triply Itinerary - ${trip.destination}`,
        text: `Check out my ${trip.duration}-day travel plan to ${trip.destination} created with Triply!`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Itinerary link copied to clipboard!');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 20 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="relative w-full max-w-5xl bg-[#FAF9F6] border border-sand-300 rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col text-slate-900"
      >
        {/* Header Hero Banner */}
        <div className="relative bg-slate-900 text-white p-6 sm:p-8 shrink-0 overflow-hidden">
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-emerald-600/25 rounded-full blur-3xl pointer-events-none" />
          
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2.5 rounded-full bg-slate-800/80 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors z-20"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-flex items-center gap-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2.5 py-0.5 rounded-full text-xs font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  Triply Generated Plan
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  {trip.country} · {trip.pacing} Pacing
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-extrabold text-white tracking-tight">
                {trip.destination} · {trip.duration} Days
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
                {trip.vibe}
              </p>
            </div>

            {/* Quick Metrics & Actions */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="bg-slate-800/90 border border-slate-700/80 px-3.5 py-2 rounded-xl">
                <div className="text-[10px] text-slate-400 uppercase tracking-wider">Total Est. Budget</div>
                <div className="text-base font-bold text-emerald-400 font-display">
                  ₹{trip.totalBudget.toLocaleString('en-IN')}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleSave}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                    saved
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
                  }`}
                >
                  {saved ? <Check className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                  <span>{saved ? 'Saved!' : 'Save Plan'}</span>
                </button>
                <button
                  onClick={handleShare}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white border border-slate-700"
                  aria-label="Share"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Sub Navigation Tabs */}
          <div className="flex items-center gap-2 mt-6 pt-4 border-t border-slate-800/80">
            {(['itinerary', 'map', 'budget'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold capitalize transition-all ${
                  activeTab === tab
                    ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {activeTab === 'itinerary' && (
            <div className="space-y-6">
              {/* Day Selection Bar */}
              <div className="flex items-center justify-between gap-2 overflow-x-auto pb-2 border-b border-sand-200">
                <div className="flex items-center gap-2">
                  {trip.days.map((day, idx) => (
                    <button
                      key={day.dayNumber}
                      onClick={() => setActiveDayIdx(idx)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                        activeDayIdx === idx
                          ? 'bg-slate-900 text-white shadow-sm'
                          : 'bg-white text-slate-600 hover:bg-sand-200 border border-sand-200'
                      }`}
                    >
                      Day 0{day.dayNumber}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-200 text-amber-900 px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0">
                  <Sun className="w-3.5 h-3.5 text-amber-500" />
                  <span>{currentDay.weather.temp}</span>
                  <span className="text-amber-700 hidden sm:inline">· {currentDay.weather.condition}</span>
                </div>
              </div>

              {/* Current Day Title */}
              <div className="bg-white border border-sand-200 rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                    {currentDay.dateLabel || `Day 0${currentDay.dayNumber}`}
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-display">
                    {currentDay.dayTitle}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 max-w-2xl">
                    {currentDay.summary}
                  </p>
                </div>
                <div className="bg-sand-50 border border-sand-200 rounded-xl px-3.5 py-2 shrink-0">
                  <div className="text-[10px] text-slate-500 uppercase tracking-wider">Day Total Spend</div>
                  <div className="text-sm font-extrabold text-slate-900 font-display">
                    ₹{currentDay.totalEstimatedSpend.toLocaleString('en-IN')}
                  </div>
                </div>
              </div>

              {/* Hour by hour Timeline */}
              <div className="space-y-3">
                {currentDay.activities.map((activity, idx) => (
                  <div
                    key={activity.id}
                    className="bg-white border border-sand-200/90 rounded-2xl p-4 sm:p-5 hover:border-emerald-500/40 hover:shadow-subtle transition-all duration-200 flex flex-col sm:flex-row gap-4 items-start"
                  >
                    {/* Time pill */}
                    <div className="flex sm:flex-col items-center justify-center shrink-0 w-full sm:w-20 bg-sand-50 border border-sand-200 rounded-xl p-2 sm:py-3 text-center">
                      <Clock className="w-3.5 h-3.5 text-emerald-600 mb-1" />
                      <span className="text-xs font-bold font-mono text-slate-900">
                        {activity.time}
                      </span>
                      <span className="text-[10px] text-slate-500">
                        {activity.durationMinutes} mins
                      </span>
                    </div>

                    {/* Image if present */}
                    {activity.imageUrl && (
                      <div className="w-full sm:w-28 h-24 sm:h-20 rounded-xl overflow-hidden shrink-0 border border-sand-200">
                        <img
                          src={activity.imageUrl}
                          alt={activity.title}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </div>
                    )}

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-sm sm:text-base font-bold text-slate-900">
                          {activity.title}
                        </h4>
                        <div className="flex items-center gap-1.5">
                          {activity.tag && (
                            <span className="text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-md">
                              {activity.tag}
                            </span>
                          )}
                          <span className="text-xs font-extrabold text-slate-800 bg-sand-100 px-2 py-0.5 rounded-md font-mono">
                            ₹{activity.estimatedCost.toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>

                      <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                        {activity.description}
                      </p>

                      <div className="flex items-center gap-4 mt-2.5 text-[11px] text-slate-500">
                        <span className="flex items-center gap-1 text-slate-600">
                          <MapPin className="w-3 h-3 text-emerald-600" />
                          {activity.location}
                        </span>
                        <span>•</span>
                        <span className="text-slate-600 font-medium">
                          Category: {activity.category}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'map' && (
            <div className="space-y-4">
              <div className="bg-slate-900 text-white rounded-2xl p-6 relative overflow-hidden min-h-[360px] flex flex-col justify-between">
                <div className="flex items-center justify-between z-10 mb-4">
                  <div>
                    <h3 className="text-base font-bold text-white">Route Overview & Key Waypoints</h3>
                    <p className="text-xs text-slate-400">Interactive connected path for Day 0{activeDayIdx + 1}</p>
                  </div>
                  <span className="text-xs bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full border border-emerald-500/30 font-mono">
                    {currentDay.activities.length} Stops Configured
                  </span>
                </div>

                {/* SVG Route Visualization */}
                <div className="relative h-64 w-full bg-slate-950/80 rounded-xl border border-slate-800 p-4">
                  <svg className="w-full h-full" viewBox="0 0 400 200">
                    <path
                      d="M 50 140 C 120 60, 180 160, 260 80 S 340 130, 360 60"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="3"
                      strokeDasharray="6 6"
                    />
                    {currentDay.activities.map((act, i) => {
                      const positions = [
                        { x: 50, y: 140 },
                        { x: 160, y: 110 },
                        { x: 260, y: 80 },
                        { x: 360, y: 60 },
                      ];
                      const pos = positions[i % positions.length];
                      return (
                        <g key={act.id}>
                          <circle cx={pos.x} cy={pos.y} r="14" fill="#10b981" />
                          <circle cx={pos.x} cy={pos.y} r="20" fill="none" stroke="#10b981" strokeOpacity="0.3" strokeWidth="2" />
                          <text x={pos.x} y={pos.y + 4} fill="#090d16" fontSize="11" fontWeight="bold" textAnchor="middle">
                            {i + 1}
                          </text>
                          <text x={pos.x} y={pos.y - 14} fill="#ffffff" fontSize="10" fontWeight="600" textAnchor="middle">
                            {act.time}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 z-10 mt-4">
                  {currentDay.activities.map((act, i) => (
                    <div key={act.id} className="bg-slate-800/80 p-2.5 rounded-xl border border-slate-700 text-xs">
                      <div className="font-bold text-emerald-400">Stop {i + 1}: {act.time}</div>
                      <div className="text-white truncate font-medium mt-0.5">{act.title}</div>
                      <div className="text-[10px] text-slate-400 truncate">{act.location}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'budget' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white border border-sand-200 rounded-2xl p-4">
                  <span className="text-xs text-slate-500 font-semibold uppercase">Accommodation / Stays</span>
                  <div className="text-xl font-extrabold text-slate-900 font-display mt-1">
                    ₹{trip.budgetBreakdown.stays.toLocaleString('en-IN')}
                  </div>
                  <div className="text-xs text-emerald-700 mt-1">42% of total allocation</div>
                </div>

                <div className="bg-white border border-sand-200 rounded-2xl p-4">
                  <span className="text-xs text-slate-500 font-semibold uppercase">Food & Dining</span>
                  <div className="text-xl font-extrabold text-slate-900 font-display mt-1">
                    ₹{trip.budgetBreakdown.food.toLocaleString('en-IN')}
                  </div>
                  <div className="text-xs text-emerald-700 mt-1">25% of total allocation</div>
                </div>

                <div className="bg-white border border-sand-200 rounded-2xl p-4">
                  <span className="text-xs text-slate-500 font-semibold uppercase">Activities & Entries</span>
                  <div className="text-xl font-extrabold text-slate-900 font-display mt-1">
                    ₹{trip.budgetBreakdown.activities.toLocaleString('en-IN')}
                  </div>
                  <div className="text-xs text-emerald-700 mt-1">21% of total allocation</div>
                </div>

                <div className="bg-white border border-sand-200 rounded-2xl p-4">
                  <span className="text-xs text-slate-500 font-semibold uppercase">Local Transit & Transfers</span>
                  <div className="text-xl font-extrabold text-slate-900 font-display mt-1">
                    ₹{trip.budgetBreakdown.transit.toLocaleString('en-IN')}
                  </div>
                  <div className="text-xs text-emerald-700 mt-1">12% of total allocation</div>
                </div>
              </div>

              {/* Visual allocation bar */}
              <div className="bg-white border border-sand-200 rounded-2xl p-5">
                <h4 className="text-sm font-bold text-slate-900 mb-3">Budget Distribution Bar</h4>
                <div className="h-4 w-full bg-sand-100 rounded-full overflow-hidden flex">
                  <div style={{ width: '42%' }} className="bg-emerald-600" title="Stays 42%" />
                  <div style={{ width: '25%' }} className="bg-teal-500" title="Dining 25%" />
                  <div style={{ width: '21%' }} className="bg-amber-500" title="Activities 21%" />
                  <div style={{ width: '12%' }} className="bg-slate-700" title="Transit 12%" />
                </div>
                <div className="flex flex-wrap gap-4 mt-3 text-xs text-slate-600 font-medium">
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-600" /> Stays (42%)</span>
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-teal-500" /> Food & Dining (25%)</span>
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Experiences (21%)</span>
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-slate-700" /> Transit (12%)</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-sand-100/80 border-t border-sand-200 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-slate-600">
            <span>Tailored for {trip.travelers} travelers · {trip.travelStyles.join(', ')}</span>
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="flex-1 sm:flex-none px-4 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-white border border-sand-300 rounded-xl"
            >
              Close Itinerary
            </button>
            <button
              onClick={() => {
                alert('Itinerary PDF download initiated!');
              }}
              className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-xl shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export PDF</span>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
