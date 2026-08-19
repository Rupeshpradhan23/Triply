import React from 'react';
import { Compass, Sparkles, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#FAF9F6] border-t border-sand-200 py-12 md:py-16 text-slate-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-sand-200">
          {/* Left Brand */}
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-sm">
                <Compass className="w-5 h-5" />
              </div>
              <div className="flex items-center gap-1.5">
                <span className="font-display font-bold text-2xl tracking-tight text-slate-900">
                  Triply
                </span>
                <span className="text-[10px] font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200 px-1.5 py-0.5 rounded-full">
                  AI
                </span>
              </div>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">
              Travel planning, simplified. High-fidelity itineraries customized around your exact time, budget, and travel preferences.
            </p>
          </div>

          {/* Navigation & Legal Links */}
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm font-medium text-slate-600">
            <a href="#destinations" className="hover:text-emerald-700 transition-colors">
              Discover
            </a>
            <a href="#how-it-works" className="hover:text-emerald-700 transition-colors">
              How it works
            </a>
            <a href="#destinations" className="hover:text-emerald-700 transition-colors">
              Destinations
            </a>
            <a
              href="#privacy"
              onClick={(e) => {
                e.preventDefault();
                alert('Triply respects your privacy. No personal data is sold or shared.');
              }}
              className="hover:text-emerald-700 transition-colors"
            >
              Privacy
            </a>
            <a
              href="#terms"
              onClick={(e) => {
                e.preventDefault();
                alert('Triply Terms of Service: Sample itineraries provided for educational and exploration purposes.');
              }}
              className="hover:text-emerald-700 transition-colors"
            >
              Terms
            </a>
          </div>
        </div>

        {/* Bottom copyright and design notes */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} Triply Inc. All sample itinerary data is curated for demonstration.
          </div>
          <div className="flex items-center gap-1">
            <span>Built for modern travelers with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
            <span>and AI precision.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
