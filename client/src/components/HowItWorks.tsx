import React from 'react';
import { Sliders, Sparkles, Map, Compass, ArrowRight } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      number: '01',
      stage: 'Dream',
      title: 'Tell us what you want',
      description: 'Choose your destination, budget, duration and interests in seconds.',
      details: 'Set duration from quick weekend getaways to multi-week journeys, pinpoint travel styles, and set target budgets.',
      icon: <Sliders className="w-5 h-5" />,
      accentColor: 'from-emerald-500 to-teal-400',
    },
    {
      number: '02',
      stage: 'Plan',
      title: 'Triply builds your plan',
      description: 'Triply organizes destinations, activities and routes into a balanced daily schedule.',
      details: 'Clusters nearby sights geographically to reduce wasted transit, checks open hours, and allocates realistic budgets.',
      icon: <Sparkles className="w-5 h-5" />,
      accentColor: 'from-teal-500 to-emerald-600',
    },
    {
      number: '03',
      stage: 'Explore',
      title: 'Start exploring',
      description: 'Save your itinerary, customize stops on the fly, and start your journey.',
      details: 'Access your full route offline, view interactive maps, export printable PDFs, or share with fellow travelers.',
      icon: <Map className="w-5 h-5" />,
      accentColor: 'from-emerald-600 to-slate-800',
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-white relative overflow-hidden" id="how-it-works">
      {/* Background glow */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-emerald-50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-20">
          {/* Visual Progression Pill */}
          <div className="inline-flex items-center gap-2 bg-sand-100 border border-sand-200 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-slate-800 mb-4">
            <span className="text-emerald-700 font-extrabold">Dream</span>
            <span className="text-slate-400">→</span>
            <span className="text-teal-700 font-extrabold">Plan</span>
            <span className="text-slate-400">→</span>
            <span className="text-slate-900 font-extrabold">Explore</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-slate-900 tracking-tight">
            How Triply Works
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 font-normal max-w-xl mx-auto leading-relaxed">
            Eliminate hours of fragmented bookmarking, conflicting blog guides, and manual map pinning.
          </p>
        </div>

        {/* 3 Steps Horizontal Progression Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connecting Line on Desktop */}
          <div className="hidden md:block absolute top-1/3 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-emerald-200 via-teal-200 to-slate-200 -z-0" />

          {steps.map((step, index) => (
            <div
              key={step.number}
              className="relative z-10 bg-[#FAF9F6] border border-sand-200/90 rounded-3xl p-7 sm:p-8 hover:shadow-elevated hover:border-emerald-500/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Step Top Bar with Number & Icon */}
                <div className="flex items-center justify-between mb-6">
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${step.accentColor} flex items-center justify-center text-white shadow-md`}
                  >
                    {step.icon}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100/70 px-2.5 py-0.5 rounded-full">
                      {step.stage}
                    </span>
                    <span className="text-2xl font-display font-extrabold text-sand-300">
                      {step.number}
                    </span>
                  </div>
                </div>

                <h3 className="text-xl font-bold font-display text-slate-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm font-semibold text-emerald-900/80 mb-3">
                  {step.description}
                </p>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {step.details}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-sand-200/80 flex items-center gap-1.5 text-xs font-bold text-slate-700">
                <span>Step {index + 1} of 3</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
