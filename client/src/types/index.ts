export type TravelStyle = 'Adventure' | 'Relaxation' | 'Culture' | 'Food' | 'Nightlife';

export interface TripPreferences {
  destination: string;
  duration: number; // in days
  budget: number; // in INR
  travelers: number;
  travelStyles: TravelStyle[];
}

export interface Activity {
  id: string;
  time: string;
  title: string;
  category: TravelStyle | 'Dining' | 'Sightseeing' | 'Nature' | 'Transport';
  description: string;
  durationMinutes: number;
  estimatedCost: number; // in INR
  location: string;
  coordinates?: { x: number; y: number }; // SVG map percentage coordinates
  imageUrl?: string;
  tag?: string;
  highlight?: boolean;
}

export interface DayPlan {
  dayNumber: number;
  dayTitle: string;
  dateLabel?: string;
  summary: string;
  weather: {
    temp: string;
    condition: string;
    icon: string;
  };
  totalEstimatedSpend: number;
  activities: Activity[];
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  tagline: string;
  description: string;
  imageUrl: string;
  badge?: string;
  recommendedDuration: number; // in days
  averageBudget: number; // for 2 travelers
  bestSeason: string;
  curatedStyles: TravelStyle[];
  highlights: string[];
}

export interface GeneratedTrip {
  destination: string;
  country: string;
  duration: number;
  totalBudget: number;
  travelers: number;
  travelStyles: TravelStyle[];
  pacing: 'Relaxed' | 'Balanced' | 'Fast-paced';
  vibe: string;
  days: DayPlan[];
  budgetBreakdown: {
    stays: number;
    food: number;
    activities: number;
    transit: number;
  };
}
