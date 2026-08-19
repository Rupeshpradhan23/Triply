import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PreferenceSelector } from './components/PreferenceSelector';
import { ProductShowcase } from './components/ProductShowcase';
import { BudgetPlanner } from './components/BudgetPlanner';
import { DestinationExplorer } from './components/DestinationExplorer';
import { HowItWorks } from './components/HowItWorks';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { GenerationModal } from './components/GenerationModal';
import { GeneratedItineraryModal } from './components/GeneratedItineraryModal';
import { TripPreferences, GeneratedTrip, TravelStyle } from './types';
import { generateDynamicTrip, BALI_SAMPLE_PLAN } from './data/samplePlans';

export const App: React.FC = () => {
  const [selectedDestination, setSelectedDestination] = useState<string>('Bali, Indonesia');
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentPreferences, setCurrentPreferences] = useState<TripPreferences | null>(null);
  const [generatedTrip, setGeneratedTrip] = useState<GeneratedTrip | null>(null);
  const [isGeneratedModalOpen, setIsGeneratedModalOpen] = useState(false);

  const handleStartPlanning = () => {
    const el = document.getElementById('trip-planner-card');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExploreDestinations = () => {
    const el = document.getElementById('destinations');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectDestinationFromCard = (destName: string) => {
    setSelectedDestination(destName);
    const el = document.getElementById('trip-planner-card');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleGenerate = (preferences: TripPreferences) => {
    setCurrentPreferences(preferences);
    setIsGenerating(true);
  };

  const handleGenerationComplete = () => {
    if (currentPreferences) {
      const trip = generateDynamicTrip(
        currentPreferences.destination,
        currentPreferences.duration,
        currentPreferences.budget,
        currentPreferences.travelers,
        currentPreferences.travelStyles
      );
      setGeneratedTrip(trip);
    } else {
      setGeneratedTrip(BALI_SAMPLE_PLAN);
    }

    setIsGenerating(false);
    setIsGeneratedModalOpen(true);

    // Launch celebratory confetti
    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#10b981', '#14b8a6', '#059669', '#34d399', '#f59e0b'],
      });
    } catch {
      // ignore
    }
  };

  const handleOpenSampleFullPreview = () => {
    setGeneratedTrip(BALI_SAMPLE_PLAN);
    setIsGeneratedModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-900 flex flex-col font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* Sticky Header Navbar */}
      <Navbar onStartPlanning={handleStartPlanning} />

      {/* Main Content Area */}
      <main className="flex-grow">
        {/* Hero Section with Planner & Itinerary Preview */}
        <Hero
          onGenerate={handleGenerate}
          onExploreDestinations={handleExploreDestinations}
          selectedDestination={selectedDestination}
          onFullPreviewClick={handleOpenSampleFullPreview}
        />

        {/* Travel Your Way / Preference Selector */}
        <PreferenceSelector />

        {/* Full Product Dashboard Showcase (Overview, Itinerary, Map, Budget tabs) */}
        <ProductShowcase />

        {/* Interactive Budget Calculator */}
        <BudgetPlanner
          onApplyBudget={(b) => {
            const el = document.getElementById('trip-planner-card');
            if (el) {
              el.scrollIntoView({ behavior: 'smooth' });
            }
          }}
        />

        {/* Destination Explorer (Bali, Kyoto, Dubai, Santorini, Manali, Singapore) */}
        <DestinationExplorer onSelectDestination={handleSelectDestinationFromCard} />

        {/* How It Works (Dream -> Plan -> Explore) */}
        <HowItWorks />

        {/* Final High-Conversion CTA */}
        <FinalCTA onStartPlanning={handleStartPlanning} />
      </main>

      {/* Footer */}
      <Footer />

      {/* 4-Step Animated AI Generation Sequence Modal */}
      <GenerationModal
        isOpen={isGenerating}
        preferences={currentPreferences}
        onComplete={handleGenerationComplete}
        onClose={() => setIsGenerating(false)}
      />

      {/* Generated Itinerary Detailed Modal */}
      <GeneratedItineraryModal
        isOpen={isGeneratedModalOpen}
        trip={generatedTrip}
        onClose={() => setIsGeneratedModalOpen(false)}
      />
    </div>
  );
};
