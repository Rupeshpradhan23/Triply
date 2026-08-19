import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  Compass, 
  MapPin, 
  Route, 
  Layers, 
  CheckCircle2, 
  ArrowRight,
  X
} from 'lucide-react';
import { TripPreferences } from '../types';

interface GenerationModalProps {
  isOpen: boolean;
  preferences: TripPreferences | null;
  onComplete: () => void;
  onClose: () => void;
}

const STEPS = [
  {
    id: 1,
    title: 'Understanding your preferences...',
    subtitle: 'Analyzing travel style, duration & budget parameters',
    icon: Compass,
    durationMs: 700,
  },
  {
    id: 2,
    title: 'Finding the best experiences...',
    subtitle: 'Filtering top-rated local landmarks, cafes & secret spots',
    icon: Sparkles,
    durationMs: 800,
  },
  {
    id: 3,
    title: 'Optimizing your route...',
    subtitle: 'Minimizing transit friction & grouping nearby clusters',
    icon: Route,
    durationMs: 800,
  },
  {
    id: 4,
    title: 'Building your itinerary...',
    subtitle: 'Assembling hour-by-hour timeline, spend estimates & maps',
    icon: Layers,
    durationMs: 700,
  },
];

export const GenerationModal: React.FC<GenerationModalProps> = ({
  isOpen,
  preferences,
  onComplete,
  onClose,
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isOpen) {
      setCurrentStepIndex(0);
      setProgress(0);
      return;
    }

    // Step progression timer
    let stepTimer: ReturnType<typeof setTimeout>;
    let progressInterval: ReturnType<typeof setInterval>;

    const totalSteps = STEPS.length;
    let currentStep = 0;

    const advanceStep = () => {
      if (currentStep < totalSteps - 1) {
        currentStep++;
        setCurrentStepIndex(currentStep);
        stepTimer = setTimeout(advanceStep, STEPS[currentStep].durationMs);
      } else {
        // Finished
        setTimeout(() => {
          onComplete();
        }, 500);
      }
    };

    stepTimer = setTimeout(advanceStep, STEPS[0].durationMs);

    // Smooth progress bar update
    const startTime = Date.now();
    const totalDuration = STEPS.reduce((sum, s) => sum + s.durationMs, 0);

    progressInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.round((elapsed / totalDuration) * 100));
      setProgress(pct);
    }, 40);

    return () => {
      clearTimeout(stepTimer);
      clearInterval(progressInterval);
    };
  }, [isOpen, onComplete]);

  if (!isOpen) return null;

  const currentStepData = STEPS[currentStepIndex] || STEPS[0];
  const StepIcon = currentStepData.icon;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 text-white shadow-2xl overflow-hidden"
      >
        {/* Ambient background aura */}
        <div className="absolute -top-32 -right-32 w-80 h-80 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-teal-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Close / Skip button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-full hover:bg-slate-800 transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header with destination badge */}
        <div className="text-center mb-7">
          <div className="inline-flex items-center gap-2 bg-emerald-950/80 border border-emerald-800/80 text-emerald-400 text-xs font-semibold px-3 py-1 rounded-full mb-3">
            <Sparkles className="w-3.5 h-3.5 animate-spin" />
            <span>AI Itinerary Synthesis</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight">
            Planning your trip to {preferences?.destination || 'your destination'}
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            {preferences?.duration || 7} Days · {preferences?.travelers || 2} Travelers · ₹{(preferences?.budget || 80000).toLocaleString('en-IN')} Budget
          </p>
        </div>

        {/* Animated Active Step Card */}
        <div className="relative bg-slate-800/70 border border-slate-700/80 rounded-2xl p-5 mb-6 shadow-inner">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shrink-0 shadow-lg shadow-emerald-500/30">
              <StepIcon className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStepData.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                >
                  <h4 className="text-base font-bold text-white">
                    {currentStepData.title}
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {currentStepData.subtitle}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Glowing Progress bar */}
          <div className="mt-4">
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
              <span>Step {currentStepIndex + 1} of {STEPS.length}</span>
              <span className="text-emerald-400 font-bold">{progress}%</span>
            </div>
            <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-800">
              <motion.div
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut', duration: 0.1 }}
              />
            </div>
          </div>
        </div>

        {/* Step checklist */}
        <div className="space-y-2.5 mb-6">
          {STEPS.map((step, idx) => {
            const isDone = idx < currentStepIndex;
            const isCurrent = idx === currentStepIndex;

            return (
              <div
                key={step.id}
                className={`flex items-center justify-between px-3.5 py-2 rounded-xl text-xs transition-all ${
                  isCurrent
                    ? 'bg-slate-800 border border-emerald-500/40 text-white font-medium'
                    : isDone
                    ? 'bg-slate-900/50 text-slate-400'
                    : 'bg-transparent text-slate-600'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {isDone ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : isCurrent ? (
                    <div className="w-4 h-4 rounded-full border-2 border-emerald-400 border-t-transparent animate-spin shrink-0" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border border-slate-700 shrink-0" />
                  )}
                  <span className={isCurrent ? 'text-white' : ''}>{step.title}</span>
                </div>
                {isDone && <span className="text-[10px] text-emerald-400 font-mono">Ready</span>}
              </div>
            );
          })}
        </div>

        {/* Instant Skip / Finish early button */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs">
          <span className="text-slate-500">Generating in real-time</span>
          <button
            onClick={onComplete}
            className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-semibold px-2 py-1 rounded transition-colors"
          >
            <span>Skip animation</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};
