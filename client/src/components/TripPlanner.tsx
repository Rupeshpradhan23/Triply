import React, { useState } from 'react';
import { 
  MapPin, 
  Calendar, 
  Wallet, 
  Users, 
  Sparkles, 
  Compass, 
  Palmtree, 
  Landmark, 
  Utensils, 
  Moon,
  Plus,
  Minus
} from 'lucide-react';
import { TravelStyle, TripPreferences } from '../types';

interface TripPlannerProps {
  initialDestination?: string;
  onGenerate: (preferences: TripPreferences) => void;
  className?: string;
}

const STYLE_OPTIONS: { id: TravelStyle; label: string; icon: React.ReactNode; desc: string }[] = [
  { id: 'Adventure', label: 'Adventure', icon: <Compass className="w-3.5 h-3.5" />, desc: 'Hikes & trails' },
  { id: 'Relaxation', label: 'Relaxation', icon: <Palmtree className="w-3.5 h-3.5" />, desc: 'Beaches & spas' },
  { id: 'Culture', label: 'Culture', icon: <Landmark className="w-3.5 h-3.5" />, desc: 'Temples & arts' },
  { id: 'Food', label: 'Food', icon: <Utensils className="w-3.5 h-3.5" />, desc: 'Markets & fine dining' },
  { id: 'Nightlife', label: 'Nightlife', icon: <Moon className="w-3.5 h-3.5" />, desc: 'Bars & clubs' },
];

const SUGGESTIONS = ['Bali, Indonesia', 'Kyoto, Japan', 'Santorini, Greece', 'Dubai, UAE', 'Manali, India', 'Singapore'];

const BUDGET_PRESETS = [
  { label: '₹45k', value: 45000 },
  { label: '₹80k', value: 80000 },
  { label: '₹1.2L', value: 120000 },
  { label: '₹1.8L', value: 180000 },
];

export const TripPlanner: React.FC<TripPlannerProps> = ({
  initialDestination = 'Bali, Indonesia',
  onGenerate,
  className = '',
}) => {
  const [destination, setDestination] = useState(initialDestination);
  const [duration, setDuration] = useState<number>(7);
  const [budget, setBudget] = useState<number>(80000);
  const [travelers, setTravelers] = useState<number>(2);
  const [selectedStyles, setSelectedStyles] = useState<TravelStyle[]>(['Adventure', 'Relaxation', 'Culture', 'Food']);
  const [isFocused, setIsFocused] = useState(false);

  // Sync if initialDestination prop changes
  React.useEffect(() => {
    if (initialDestination) {
      setDestination(initialDestination);
    }
  }, [initialDestination]);

  const toggleStyle = (style: TravelStyle) => {
    if (selectedStyles.includes(style)) {
      if (selectedStyles.length > 1) {
        setSelectedStyles(selectedStyles.filter((s) => s !== style));
      }
    } else {
      setSelectedStyles([...selectedStyles, style]);
    }
  };

  const handleBudgetChange = (amount: number) => {
    setBudget(amount);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate({
      destination: destination.trim() || 'Bali, Indonesia',
      duration,
      budget,
      travelers,
      travelStyles: selectedStyles,
    });
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div
      className={`relative bg-white/95 backdrop-blur-xl border border-sand-200/90 rounded-2xl md:rounded-3xl p-5 md:p-7 shadow-elevated ${className}`}
      id="trip-planner-card"
    >
      {/* Decorative top accent badge */}
      <div className="flex items-center justify-between pb-4 mb-5 border-b border-sand-100">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Interactive Trip Planner
          </span>
        </div>
        <span className="text-xs text-emerald-700 font-medium bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
          AI Powered · Real-time
        </span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Destination Field */}
        <div>
          <label htmlFor="destination-input" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center justify-between">
            <span>Destination</span>
            <span className="text-[11px] font-normal text-slate-400">Popular: Bali, Kyoto, Dubai</span>
          </label>
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-emerald-600">
              <MapPin className="w-5 h-5" />
            </div>
            <input
              id="destination-input"
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              onFocus={() => setIsFocused(true)}
              placeholder="📍 Where do you want to go?"
              className="w-full pl-11 pr-4 py-3 bg-sand-50/80 hover:bg-sand-50 border border-sand-200 focus:border-emerald-500 focus:bg-white rounded-xl text-slate-900 font-medium placeholder-slate-400 text-sm md:text-base outline-none transition-all shadow-sm focus:ring-2 focus:ring-emerald-500/20"
              required
            />
          </div>

          {/* Quick pills */}
          <div className="flex flex-wrap gap-1.5 mt-2">
            {SUGGESTIONS.slice(0, 4).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setDestination(s)}
                className={`text-[11px] px-2.5 py-1 rounded-lg transition-all ${
                  destination.toLowerCase().includes(s.split(',')[0].toLowerCase())
                    ? 'bg-emerald-100 text-emerald-900 font-semibold border border-emerald-300'
                    : 'bg-sand-100/70 text-slate-600 hover:bg-sand-200 hover:text-slate-800'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Duration & Travelers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {/* Duration */}
          <div className="bg-sand-50/70 border border-sand-200/80 rounded-xl p-3">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                Duration
              </span>
              <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                {duration} {duration === 1 ? 'Day' : 'Days'}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 mt-2">
              <button
                type="button"
                onClick={() => setDuration((d) => Math.max(1, d - 1))}
                aria-label="Decrease duration"
                className="w-8 h-8 rounded-lg bg-white border border-sand-200 text-slate-700 hover:bg-sand-100 flex items-center justify-center transition-colors disabled:opacity-40"
                disabled={duration <= 1}
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <input
                type="range"
                min="1"
                max="14"
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="w-full accent-emerald-600 h-1.5 bg-sand-200 rounded-lg cursor-pointer"
                aria-label="Trip duration in days"
              />
              <button
                type="button"
                onClick={() => setDuration((d) => Math.min(14, d + 1))}
                aria-label="Increase duration"
                className="w-8 h-8 rounded-lg bg-white border border-sand-200 text-slate-700 hover:bg-sand-100 flex items-center justify-center transition-colors disabled:opacity-40"
                disabled={duration >= 14}
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Travelers */}
          <div className="bg-sand-50/70 border border-sand-200/80 rounded-xl p-3">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-emerald-600" />
                Travelers
              </span>
              <span className="text-xs font-extrabold text-slate-800 bg-white px-2 py-0.5 rounded-md border border-sand-200">
                {travelers} {travelers === 1 ? 'Traveler' : 'Travelers'}
              </span>
            </div>
            <div className="flex gap-1 mt-2">
              {[1, 2, 4, 6].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setTravelers(num)}
                  className={`flex-1 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                    travelers === num
                      ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                      : 'bg-white text-slate-600 border-sand-200 hover:bg-sand-100'
                  }`}
                >
                  {num === 1 ? '1' : num === 2 ? '2' : num === 4 ? '3-4' : '5+'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Budget Section */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="budget-input" className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <Wallet className="w-3.5 h-3.5 text-emerald-600" />
              Estimated Budget (INR)
            </label>
            <span className="text-sm font-extrabold text-slate-900 font-display">
              {formatCurrency(budget)}
            </span>
          </div>

          <div className="flex items-center gap-2 mb-2">
            <div className="relative flex-1">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 text-sm font-semibold">
                ₹
              </span>
              <input
                id="budget-input"
                type="number"
                step="5000"
                min="20000"
                max="500000"
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value) || 20000)}
                className="w-full pl-7 pr-3 py-2 bg-sand-50/70 border border-sand-200 rounded-xl text-sm font-semibold text-slate-900 focus:bg-white focus:border-emerald-500 outline-none"
              />
            </div>
            <div className="flex gap-1">
              {BUDGET_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => handleBudgetChange(preset.value)}
                  className={`text-xs px-2.5 py-2 rounded-lg border font-semibold transition-all ${
                    budget === preset.value
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-white text-slate-600 border-sand-200 hover:bg-sand-100'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Travel Style Selector */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            Travel Style & Interests (Select multiple)
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {STYLE_OPTIONS.map((style) => {
              const isSelected = selectedStyles.includes(style.id);
              return (
                <button
                  key={style.id}
                  type="button"
                  onClick={() => toggleStyle(style.id)}
                  className={`flex items-center gap-2 p-2 rounded-xl text-left border transition-all ${
                    isSelected
                      ? 'bg-emerald-50/80 border-emerald-500 text-emerald-950 font-semibold shadow-xs ring-1 ring-emerald-500/20'
                      : 'bg-sand-50/50 border-sand-200 text-slate-600 hover:border-slate-300 hover:bg-sand-100/60'
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-lg flex items-center justify-center transition-colors ${
                      isSelected ? 'bg-emerald-600 text-white' : 'bg-sand-200 text-slate-600'
                    }`}
                  >
                    {style.icon}
                  </div>
                  <div>
                    <div className="text-xs font-bold leading-none">{style.label}</div>
                    <div className="text-[10px] text-slate-500 mt-0.5 leading-none">{style.desc}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Primary CTA Button */}
        <div className="pt-2">
          <button
            type="submit"
            id="create-itinerary-btn"
            className="w-full group relative overflow-hidden flex items-center justify-center gap-2.5 bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 hover:from-emerald-700 hover:via-emerald-600 hover:to-teal-600 text-white font-display font-semibold text-base py-3.5 px-6 rounded-xl shadow-elevated transition-all duration-300 hover:shadow-glow active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
          >
            <div className="absolute inset-0 w-1/2 h-full bg-white/10 skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000" />
            <Sparkles className="w-5 h-5 text-emerald-400 group-hover:text-white transition-colors animate-pulse" />
            <span>✨ Create my itinerary</span>
          </button>
          <div className="flex items-center justify-center gap-4 mt-2.5 text-[11px] text-slate-400">
            <span>⚡ Instant 4-step generation</span>
            <span>•</span>
            <span>📍 Dynamic route mapping</span>
            <span>•</span>
            <span>100% Free preview</span>
          </div>
        </div>
      </form>
    </div>
  );
};
