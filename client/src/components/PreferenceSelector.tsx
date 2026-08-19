import React, { useState } from 'react';
import { 
  Compass, 
  Palmtree, 
  Landmark, 
  Utensils, 
  Check, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { TravelStyle } from '../types';

interface PreferenceItem {
  id: TravelStyle;
  title: string;
  subfeatures: string;
  description: string;
  icon: React.ReactNode;
  imageUrl: string;
  sampleActivity: string;
}

const PREFERENCES: PreferenceItem[] = [
  {
    id: 'Adventure',
    title: 'Adventure',
    subfeatures: 'Hiking · Surfing · Exploration',
    description: 'High-energy trails, hidden volcanic waterfalls, sunrise climbs, and exhilarating ocean surf breaks.',
    icon: <Compass className="w-5 h-5" />,
    imageUrl: 'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=600&q=80',
    sampleActivity: 'Mount Batur Sunrise Caldera Trek'
  },
  {
    id: 'Relaxation',
    title: 'Relaxation',
    subfeatures: 'Beaches · Resorts · Wellness',
    description: 'Serene clifftop infinity pools, ancient holistic Ayurvedic massages, tranquil yoga pavilions, and golden sunsets.',
    icon: <Palmtree className="w-5 h-5" />,
    imageUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80',
    sampleActivity: 'Toya Devasya Geothermal Lakeside Baths'
  },
  {
    id: 'Culture',
    title: 'Culture',
    subfeatures: 'Museums · History · Local experiences',
    description: 'Centuries-old heritage shrines, traditional purification blessings, craft artisan guilds, and sacred fire dances.',
    icon: <Landmark className="w-5 h-5" />,
    imageUrl: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=600&q=80',
    sampleActivity: 'Tirta Empul Holy Water Temple Purification'
  },
  {
    id: 'Food',
    title: 'Food',
    subfeatures: 'Markets · Restaurants · Local cuisine',
    description: 'Atmospheric night street food alleys, farm-to-table organic estates, local cooking workshops, and Michelin dining.',
    icon: <Utensils className="w-5 h-5" />,
    imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80',
    sampleActivity: 'Locavore Rainforest Botanical Tasting Menu'
  },
];

interface PreferenceSelectorProps {
  onSelectPreference?: (style: TravelStyle) => void;
}

export const PreferenceSelector: React.FC<PreferenceSelectorProps> = ({ onSelectPreference }) => {
  const [selectedStyles, setSelectedStyles] = useState<TravelStyle[]>(['Adventure', 'Culture']);

  const toggleStyle = (style: TravelStyle) => {
    let next: TravelStyle[];
    if (selectedStyles.includes(style)) {
      if (selectedStyles.length > 1) {
        next = selectedStyles.filter((s) => s !== style);
      } else {
        next = selectedStyles;
      }
    } else {
      next = [...selectedStyles, style];
    }
    setSelectedStyles(next);
    if (onSelectPreference) {
      onSelectPreference(style);
    }
  };

  return (
    <section className="py-20 md:py-28 bg-sand-100/50 relative overflow-hidden" id="travel-your-way">
      {/* Background aesthetics */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 bg-emerald-100/80 text-emerald-900 border border-emerald-200/80 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
            <span>Tailored Travel DNA</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-slate-900 tracking-tight">
            A trip that feels like yours.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 font-normal max-w-xl mx-auto leading-relaxed">
            Select what excites you. Triply algorithmically balances pacing, activity intensity, and daily vibe around your personal travel tastes.
          </p>
        </div>

        {/* 4 Interactive Preference Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PREFERENCES.map((pref) => {
            const isSelected = selectedStyles.includes(pref.id);

            return (
              <div
                key={pref.id}
                onClick={() => toggleStyle(pref.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleStyle(pref.id);
                  }
                }}
                className={`group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 transform select-none ${
                  isSelected
                    ? 'ring-2 ring-emerald-600 shadow-xl scale-[1.02] bg-white'
                    : 'border border-sand-200 bg-white/80 hover:bg-white hover:shadow-md hover:-translate-y-1'
                }`}
              >
                {/* Image Header with Aspect Ratio */}
                <div className="relative h-44 w-full overflow-hidden">
                  <img
                    src={pref.imageUrl}
                    alt={pref.title}
                    className={`w-full h-full object-cover transition-transform duration-700 ${
                      isSelected ? 'scale-105' : 'group-hover:scale-105 opacity-90'
                    }`}
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

                  {/* Selection Checkmark Badge */}
                  <div className="absolute top-3 right-3 z-10">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                        isSelected
                          ? 'bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-500/40 scale-105'
                          : 'bg-black/40 text-white/70 backdrop-blur-md border border-white/20'
                      }`}
                    >
                      {isSelected ? <Check className="w-4 h-4 stroke-[3]" /> : <span className="text-xs">+</span>}
                    </div>
                  </div>

                  {/* Icon and Category Title on Image */}
                  <div className="absolute bottom-3 left-3 right-3 z-10 text-white">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-7 h-7 rounded-lg bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                        {pref.icon}
                      </div>
                      <h3 className="text-lg font-bold font-display">{pref.title}</h3>
                    </div>
                    <div className="text-xs font-semibold text-emerald-300 tracking-wide">
                      {pref.subfeatures}
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-4 sm:p-5 flex flex-col justify-between">
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {pref.description}
                  </p>

                  <div className="pt-3 border-t border-sand-100">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                      Sample Curated Stop
                    </div>
                    <div className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                      <span className="truncate">{pref.sampleActivity}</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Active Status Glow Line */}
                <div
                  className={`h-1 w-full transition-all duration-300 ${
                    isSelected ? 'bg-gradient-to-r from-emerald-500 to-teal-500' : 'bg-transparent'
                  }`}
                />
              </div>
            );
          })}
        </div>

        {/* Dynamic Selected Summary Bar */}
        <div className="mt-10 max-w-2xl mx-auto bg-white/90 border border-sand-200 rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-800 shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900">
                {selectedStyles.length} Travel Interests Active
              </div>
              <div className="text-[11px] text-slate-500">
                {selectedStyles.join(' + ')} curated blend
              </div>
            </div>
          </div>

          <a
            href="#trip-planner-card"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-3.5 py-2 rounded-xl transition-colors"
          >
            <span>Apply to Planner</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
