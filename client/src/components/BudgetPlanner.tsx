import React, { useState } from 'react';
import { Wallet, Sparkles, Building, UtensilsCrossed, Compass, Car, CheckCircle2, ArrowRight } from 'lucide-react';

interface BudgetPlannerProps {
  onApplyBudget?: (budget: number) => void;
}

export const BudgetPlanner: React.FC<BudgetPlannerProps> = ({ onApplyBudget }) => {
  const [budget, setBudget] = useState<number>(80000);

  // Dynamic recommendation logic based on budget level
  const getRecommendation = (val: number) => {
    if (val < 55000) {
      return {
        tier: 'Value Explorer',
        headline: 'Authentic Stays · Local Warungs · High-Energy Itinerary',
        tagline: 'Ideal for backpackers, boutique hostels, and self-guided cultural trails.',
        staysDesc: 'Charming guest houses, boutique bamboo pods & private homestays',
        diningDesc: 'Authentic local warungs, street food markets & independent roasteries',
        activityDesc: 'Self-guided temple walks, shared sunrise group treks & beach days',
        transitDesc: 'Scooter rentals, shared minivans & local ride-hail passes',
        badgeColor: 'bg-teal-50 text-teal-800 border-teal-200',
      };
    } else if (val < 100000) {
      return {
        tier: 'Comfort & Balance',
        headline: 'Comfortable stays · Local experiences · Balanced itinerary',
        tagline: 'The sweet spot for couples and pairs seeking comfort without excess.',
        staysDesc: '4-star boutique jungle eco-resorts with infinity plunge pools',
        diningDesc: 'Mix of authentic family eateries, beach club lunches & cafe brunches',
        activityDesc: 'Curated private temple tours, thermal hot springs & cooking classes',
        transitDesc: 'Dedicated air-conditioned private driver for half & full day trips',
        badgeColor: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      };
    } else {
      return {
        tier: 'Premium Luxury',
        headline: 'Premium stays · Private experiences · More flexibility',
        tagline: 'Uncompromising luxury, private guided excursions, and Michelin dining.',
        staysDesc: '5-star cliffside ocean villas with dedicated butler & private pool',
        diningDesc: 'Michelin multi-course tasting menus, private beachfront seafood feasts',
        activityDesc: 'Private chartered sunrise speedboats, VIP cultural access & spa days',
        transitDesc: 'Premium SUV transfers with chauffeur at your beck and call 24/7',
        badgeColor: 'bg-amber-50 text-amber-900 border-amber-200',
      };
    }
  };

  const currentRec = getRecommendation(budget);

  // Calculated category allocations
  const stays = Math.round(budget * 0.42);
  const food = Math.round(budget * 0.25);
  const activities = Math.round(budget * 0.21);
  const transit = budget - (stays + food + activities);

  const presets = [40000, 60000, 80000, 120000, 150000];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <section className="py-20 md:py-28 bg-sand-100/40 relative overflow-hidden" id="budget-planner">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-900 border border-emerald-200 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <Wallet className="w-3.5 h-3.5 text-emerald-700" />
            <span>Interactive Budget Calculator</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-slate-900 tracking-tight">
            Plan around your budget.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 font-normal max-w-xl mx-auto leading-relaxed">
            Drag the slider to see how Triply adapts hotel tiers, dining experiences, and activity inclusions to your exact spending target.
          </p>
        </div>

        {/* Interactive Budget Card Container */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-sand-300 shadow-elevated p-6 sm:p-10">
          {/* Slider Controls */}
          <div className="mb-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4">
              <div>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Target Trip Budget
                </span>
                <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-display mt-0.5">
                  {formatCurrency(budget)}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500">Quick presets:</span>
                <div className="flex gap-1.5">
                  {presets.map((p) => (
                    <button
                      key={p}
                      onClick={() => setBudget(p)}
                      className={`text-xs font-semibold px-2.5 py-1 rounded-lg border transition-all ${
                        budget === p
                          ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                          : 'bg-sand-50 text-slate-600 border-sand-200 hover:bg-sand-100'
                      }`}
                    >
                      {p >= 100000 ? `₹${p / 100000}L` : `₹${p / 1000}k`}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Range Slider Track */}
            <div className="relative pt-2">
              <input
                type="range"
                min="40000"
                max="150000"
                step="5000"
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="w-full h-3 bg-sand-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                aria-label="Adjust trip budget"
              />
              <div className="flex justify-between text-xs font-mono text-slate-400 mt-2 font-medium">
                <span>₹40,000 (Value)</span>
                <span>₹80,000 (Balanced)</span>
                <span>₹1,50,000 (Luxury)</span>
              </div>
            </div>
          </div>

          {/* Dynamic Reactive Recommendation Box */}
          <div className="bg-sand-50 border border-sand-200/90 rounded-2xl p-6 mb-8 transition-all duration-300">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider border ${currentRec.badgeColor}`}>
                <Sparkles className="w-3 h-3" />
                {currentRec.tier}
              </span>
              <span className="text-xs font-mono text-slate-500">
                Sample 7-Day Simulation
              </span>
            </div>

            <h3 className="text-lg sm:text-xl font-bold font-display text-slate-900">
              {currentRec.headline}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              {currentRec.tagline}
            </p>

            {/* 4 Feature Columns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 pt-5 border-t border-sand-200">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                  <Building className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">
                    Stays (~{formatCurrency(stays)})
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{currentRec.staysDesc}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-teal-100 text-teal-800 flex items-center justify-center shrink-0">
                  <UtensilsCrossed className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">
                    Dining (~{formatCurrency(food)})
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{currentRec.diningDesc}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                  <Compass className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">
                    Activities (~{formatCurrency(activities)})
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{currentRec.activityDesc}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-slate-200 text-slate-800 flex items-center justify-center shrink-0">
                  <Car className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">
                    Transit (~{formatCurrency(transit)})
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{currentRec.transitDesc}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Action */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Real-time dynamic cost estimation with 0 hidden markups</span>
            </div>
            <a
              href="#trip-planner-card"
              onClick={() => onApplyBudget?.(budget)}
              className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs sm:text-sm px-5 py-2.5 rounded-full transition-colors shadow-sm"
            >
              <span>Set this budget in planner</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
