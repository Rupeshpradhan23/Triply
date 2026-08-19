import React, { useState } from 'react';
import { 
  Layers, 
  MapPin, 
  Calendar, 
  Wallet, 
  Clock, 
  Sun, 
  CheckCircle2, 
  Bookmark, 
  Share2, 
  Download, 
  Route, 
  Compass,
  ArrowUpRight,
  Sparkles,
  Luggage,
  ShieldCheck,
  Zap,
  Info
} from 'lucide-react';
import { BALI_SAMPLE_PLAN } from '../data/samplePlans';

type TabType = 'overview' | 'itinerary' | 'map' | 'budget';

export const ProductShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [activeDayIndex, setActiveDayIndex] = useState(0);
  const trip = BALI_SAMPLE_PLAN;
  const currentDay = trip.days[activeDayIndex] || trip.days[0];

  return (
    <section className="py-20 md:py-32 bg-[#FAF9F6] relative overflow-hidden" id="product-showcase">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-gradient-to-tr from-emerald-100/50 via-teal-50/40 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-800 border border-emerald-200 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Interactive Product Dashboard</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-slate-900 tracking-tight text-balance">
            From a blank page to a complete itinerary.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 font-normal max-w-2xl mx-auto leading-relaxed text-balance">
            Explore the full Triply dashboard experience with interactive day-by-day scheduling, synchronized route maps, budget analytics, and curated local insights.
          </p>
        </div>

        {/* Dashboard Frame Container */}
        <div className="max-w-5xl mx-auto bg-white rounded-3xl border border-sand-300/90 shadow-elevated overflow-hidden">
          {/* Dashboard Window Top Bar */}
          <div className="bg-slate-900 text-white px-5 sm:px-7 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800">
            {/* Left Info */}
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5 hidden sm:flex">
                <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
              </div>
              <div className="sm:border-l sm:border-slate-800 sm:pl-3">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-white">Triply Planner Workspace</span>
                  <span className="text-[11px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-md font-mono">
                    Live Demo
                  </span>
                </div>
                <div className="text-xs text-slate-400">
                  Bali, Indonesia · 7 Days · ₹80,000 Budget · 2 Travelers
                </div>
              </div>
            </div>

            {/* Functional Tabs */}
            <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800 self-start sm:self-auto overflow-x-auto max-w-full">
              {(
                [
                  { id: 'overview', label: 'Overview', icon: <Layers className="w-3.5 h-3.5" /> },
                  { id: 'itinerary', label: 'Itinerary', icon: <Calendar className="w-3.5 h-3.5" /> },
                  { id: 'map', label: 'Map', icon: <MapPin className="w-3.5 h-3.5" /> },
                  { id: 'budget', label: 'Budget', icon: <Wallet className="w-3.5 h-3.5" /> },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-emerald-500 text-slate-950 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Tab 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="p-6 sm:p-8 space-y-6 animate-in fade-in duration-200">
              {/* Trip Highlight Hero Box */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="md:col-span-2 bg-sand-50/90 border border-sand-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-800 mb-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      Trip Summary & Vibe
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold font-display text-slate-900">
                      Ubud Sacred Highlands & Uluwatu Cliffs
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                      A harmonized 7-day itinerary tailored for relaxation, lush jungle discovery, UNESCO temple heritage, and oceanfront dining along Bali's volcanic contours.
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-3 mt-6 pt-4 border-t border-sand-200">
                    <div>
                      <div className="text-[11px] text-slate-500">Pacing</div>
                      <div className="text-sm font-bold text-slate-900">Balanced (4 stops/day)</div>
                    </div>
                    <div>
                      <div className="text-[11px] text-slate-500">Weather</div>
                      <div className="text-sm font-bold text-slate-900">28°C · Sunny & Mild</div>
                    </div>
                    <div>
                      <div className="text-[11px] text-slate-500">Transfer Time</div>
                      <div className="text-sm font-bold text-slate-900">~45m / day avg</div>
                    </div>
                  </div>
                </div>

                {/* Right Card: Packing & Readiness */}
                <div className="bg-slate-900 text-white rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2">
                      <Luggage className="w-3.5 h-3.5" />
                      Curated Essentials
                    </div>
                    <h4 className="text-base font-bold text-white mb-3">
                      Bali Packing Highlights
                    </h4>
                    <ul className="space-y-2 text-xs text-slate-300">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        Temple Sarong & sash for Tirta Empul
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        Light trail shoes for Mount Batur trek
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        Reef-safe sunscreen & linen layers
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        Universal power adapter (Type C/F)
                      </li>
                    </ul>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                    <span>Readiness: 100% Complete</span>
                    <span className="text-emerald-400 font-bold">Ready to Fly</span>
                  </div>
                </div>
              </div>

              {/* Day Breakdown Preview Carousel */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                    7-Day Visual Arc
                  </h4>
                  <span className="text-xs text-slate-500">Click to preview schedule</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {trip.days.map((day, idx) => (
                    <div
                      key={day.dayNumber}
                      onClick={() => {
                        setActiveDayIndex(idx);
                        setActiveTab('itinerary');
                      }}
                      className="group bg-white border border-sand-200 hover:border-emerald-500/50 rounded-xl p-4 cursor-pointer hover:shadow-subtle transition-all duration-200"
                    >
                      <div className="flex items-center justify-between text-xs font-bold text-emerald-700 mb-1">
                        <span>Day 0{day.dayNumber}</span>
                        <span className="text-slate-500 font-normal font-mono">₹{day.totalEstimatedSpend}</span>
                      </div>
                      <h5 className="text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors truncate">
                        {day.dayTitle}
                      </h5>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                        {day.summary}
                      </p>
                      <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400 font-medium">
                        <span>{day.activities.length} Stops planned</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-600 transition-colors" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: ITINERARY */}
          {activeTab === 'itinerary' && (
            <div className="p-6 sm:p-8 space-y-6 animate-in fade-in duration-200">
              {/* Day Pill Buttons */}
              <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-sand-200">
                {trip.days.map((day, idx) => (
                  <button
                    key={day.dayNumber}
                    onClick={() => setActiveDayIndex(idx)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                      activeDayIndex === idx
                        ? 'bg-slate-900 text-white shadow-sm'
                        : 'bg-sand-100/70 text-slate-700 hover:bg-sand-200'
                    }`}
                  >
                    Day 0{day.dayNumber} — {day.dayTitle.split('&')[0]}
                  </button>
                ))}
              </div>

              {/* Day Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-emerald-50/60 border border-emerald-100 rounded-2xl p-4 sm:p-5">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                    Day 0{currentDay.dayNumber} Plan
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold font-display text-slate-900 mt-0.5">
                    {currentDay.dayTitle}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 max-w-2xl">
                    {currentDay.summary}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <div className="bg-white border border-emerald-200 px-3 py-1.5 rounded-xl text-xs">
                    <span className="text-slate-500 block text-[10px]">Est. Day Spend</span>
                    <span className="font-extrabold text-slate-900 font-display">₹{currentDay.totalEstimatedSpend.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>

              {/* Activity Cards List */}
              <div className="space-y-3.5">
                {currentDay.activities.map((act, i) => (
                  <div
                    key={act.id}
                    className="bg-white border border-sand-200 hover:border-emerald-500/40 rounded-2xl p-4 sm:p-5 hover:shadow-subtle transition-all duration-200 flex flex-col sm:flex-row items-start gap-4"
                  >
                    {/* Time node */}
                    <div className="flex sm:flex-col items-center justify-center shrink-0 w-full sm:w-20 bg-sand-50 border border-sand-200 rounded-xl p-2.5 text-center">
                      <Clock className="w-3.5 h-3.5 text-emerald-600 mb-0.5" />
                      <span className="text-xs font-bold font-mono text-slate-900">
                        {act.time}
                      </span>
                      <span className="text-[10px] text-slate-500">
                        {act.durationMinutes}m
                      </span>
                    </div>

                    {/* Image if exists */}
                    {act.imageUrl && (
                      <div className="w-full sm:w-28 h-28 sm:h-20 rounded-xl overflow-hidden shrink-0 border border-sand-200">
                        <img
                          src={act.imageUrl}
                          alt={act.title}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </div>
                    )}

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-sm sm:text-base font-bold text-slate-900">
                          {act.title}
                        </h4>
                        <div className="flex items-center gap-2">
                          {act.tag && (
                            <span className="text-[10px] font-semibold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md">
                              {act.tag}
                            </span>
                          )}
                          <span className="text-xs font-mono font-bold text-slate-800 bg-sand-100 px-2 py-0.5 rounded-md">
                            ₹{act.estimatedCost.toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>

                      <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                        {act.description}
                      </p>

                      <div className="flex items-center gap-3 mt-2 text-[11px] text-slate-500">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-emerald-600" />
                          {act.location}
                        </span>
                        <span>•</span>
                        <span>Category: {act.category}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 3: MAP */}
          {activeTab === 'map' && (
            <div className="p-6 sm:p-8 space-y-6 animate-in fade-in duration-200">
              <div className="bg-slate-900 text-white rounded-2xl p-6 relative overflow-hidden">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-base font-bold text-white">Full Regional Route Coordination</h3>
                    <p className="text-xs text-slate-400">Day 0{activeDayIndex + 1} Waypoints & Travel Distances</p>
                  </div>
                  <div className="text-xs font-mono text-emerald-400 bg-emerald-950/80 border border-emerald-800 px-3 py-1 rounded-full">
                    GPS Coordinates Active
                  </div>
                </div>

                {/* SVG Visual Interactive Map */}
                <div className="relative h-72 w-full bg-slate-950 rounded-xl border border-slate-800 p-4 flex items-center justify-center">
                  <svg className="w-full h-full" viewBox="0 0 500 240">
                    <defs>
                      <linearGradient id="mapGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#10b981" />
                        <stop offset="100%" stopColor="#14b8a6" />
                      </linearGradient>
                    </defs>
                    {/* Path line */}
                    <path
                      d="M 60 180 C 140 80, 220 200, 320 90 S 420 150, 440 80"
                      fill="none"
                      stroke="url(#mapGradient)"
                      strokeWidth="3.5"
                      strokeDasharray="6 6"
                    />

                    {/* Nodes */}
                    {[
                      { x: 60, y: 180, label: '09:00 Tegallalang', num: 1 },
                      { x: 200, y: 140, label: '12:30 Warung Lunch', num: 2 },
                      { x: 320, y: 90, label: '15:00 Tirta Empul', num: 3 },
                      { x: 440, y: 80, label: '19:00 Ubud Dinner', num: 4 },
                    ].map((pt) => (
                      <g key={pt.num} className="cursor-pointer">
                        <circle cx={pt.x} cy={pt.y} r="16" fill="#10b981" />
                        <circle cx={pt.x} cy={pt.y} r="22" fill="none" stroke="#10b981" strokeOpacity="0.4" strokeWidth="2" />
                        <text x={pt.x} y={pt.y + 4} fill="#090d16" fontSize="11" fontWeight="bold" textAnchor="middle">
                          {pt.num}
                        </text>
                        <text x={pt.x} y={pt.y - 18} fill="#ffffff" fontSize="11" fontWeight="600" textAnchor="middle">
                          {pt.label}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 mt-4">
                  <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700 text-xs">
                    <span className="text-emerald-400 font-bold">Stop 1</span>
                    <p className="text-white font-medium truncate">Tegallalang Terraces</p>
                    <span className="text-[10px] text-slate-400">20 mins transfer</span>
                  </div>
                  <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700 text-xs">
                    <span className="text-emerald-400 font-bold">Stop 2</span>
                    <p className="text-white font-medium truncate">Campuhan Ridge</p>
                    <span className="text-[10px] text-slate-400">15 mins transfer</span>
                  </div>
                  <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700 text-xs">
                    <span className="text-emerald-400 font-bold">Stop 3</span>
                    <p className="text-white font-medium truncate">Tirta Empul Water</p>
                    <span className="text-[10px] text-slate-400">25 mins transfer</span>
                  </div>
                  <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700 text-xs">
                    <span className="text-emerald-400 font-bold">Stop 4</span>
                    <p className="text-white font-medium truncate">Locavore NXT Ubud</p>
                    <span className="text-[10px] text-slate-400">10 mins transfer</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 4: BUDGET */}
          {activeTab === 'budget' && (
            <div className="p-6 sm:p-8 space-y-6 animate-in fade-in duration-200">
              {/* Total Budget Headline */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-sand-50 border border-sand-200 rounded-2xl p-5">
                <div>
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Allocated Budget</span>
                  <div className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900">
                    ₹{trip.totalBudget.toLocaleString('en-IN')}
                  </div>
                  <div className="text-xs text-emerald-700 mt-0.5">Optimized for 2 Travelers across 7 Days</div>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-500 block">Avg. Daily Spend</span>
                  <span className="text-lg font-bold text-slate-900 font-display">
                    ₹{Math.round(trip.totalBudget / trip.duration).toLocaleString('en-IN')} / day
                  </span>
                </div>
              </div>

              {/* 4 Category Breakdowns */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white border border-sand-200 rounded-2xl p-4">
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                    <span>Stays (42%)</span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
                  </div>
                  <div className="text-lg font-extrabold text-slate-900 font-display">
                    ₹{trip.budgetBreakdown.stays.toLocaleString('en-IN')}
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">Boutique Ubud eco-villas & clifftop suites</p>
                </div>

                <div className="bg-white border border-sand-200 rounded-2xl p-4">
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                    <span>Food & Dining (25%)</span>
                    <span className="w-2.5 h-2.5 rounded-full bg-teal-500" />
                  </div>
                  <div className="text-lg font-extrabold text-slate-900 font-display">
                    ₹{trip.budgetBreakdown.food.toLocaleString('en-IN')}
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">Warungs, cafe brunches & tasting dinner</p>
                </div>

                <div className="bg-white border border-sand-200 rounded-2xl p-4">
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                    <span>Activities (21%)</span>
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  </div>
                  <div className="text-lg font-extrabold text-slate-900 font-display">
                    ₹{trip.budgetBreakdown.activities.toLocaleString('en-IN')}
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">Temple passes, hot springs, sunrise guide</p>
                </div>

                <div className="bg-white border border-sand-200 rounded-2xl p-4">
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                    <span>Transit (12%)</span>
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                  </div>
                  <div className="text-lg font-extrabold text-slate-900 font-display">
                    ₹{trip.budgetBreakdown.transit.toLocaleString('en-IN')}
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">Private driver hire & airport transfers</p>
                </div>
              </div>

              {/* Visual Multi-Colored Budget Bar */}
              <div className="bg-white border border-sand-200 rounded-2xl p-5">
                <div className="h-3 w-full bg-sand-100 rounded-full overflow-hidden flex mb-3">
                  <div style={{ width: '42%' }} className="bg-emerald-600" />
                  <div style={{ width: '25%' }} className="bg-teal-500" />
                  <div style={{ width: '21%' }} className="bg-amber-500" />
                  <div style={{ width: '12%' }} className="bg-slate-700" />
                </div>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>₹0</span>
                  <span className="font-semibold text-emerald-800">100% Fully Balanced Allocation</span>
                  <span>₹80,000</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
