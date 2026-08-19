import { Destination } from '../types';

export const CURATED_DESTINATIONS: Destination[] = [
  {
    id: 'bali',
    name: 'Bali',
    country: 'Indonesia',
    tagline: 'Emerald terraced valleys, sacred temples & tropical serenity',
    description: 'A sanctuary of lush jungle sanctuaries in Ubud, world-class beach clubs in Canggu, and spiritual sunrise treks at Mount Batur.',
    imageUrl: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
    badge: 'Trending Sanctuary',
    recommendedDuration: 7,
    averageBudget: 80000,
    bestSeason: 'Apr – Oct',
    curatedStyles: ['Relaxation', 'Culture', 'Adventure', 'Food'],
    highlights: ['Tegallalang Terraces', 'Tirta Empul Water Temple', 'Uluwatu Sunset Cliffs', 'Ubud Artisanal Markets']
  },
  {
    id: 'kyoto',
    name: 'Kyoto',
    country: 'Japan',
    tagline: 'Centuries of zen gardens, tea rituals & bamboo pathways',
    description: 'Immerse yourself in imperial heritage, whisper-quiet Arashiyama bamboo groves, traditional ryokans, and Michelin-rated kaiseki dinners.',
    imageUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80',
    badge: 'Cultural Masterpiece',
    recommendedDuration: 6,
    averageBudget: 125000,
    bestSeason: 'Mar – May & Oct – Nov',
    curatedStyles: ['Culture', 'Food', 'Relaxation'],
    highlights: ['Fushimi Inari Taisha', 'Arashiyama Bamboo Forest', 'Kinkaku-ji Golden Pavilion', 'Gion Historic District']
  },
  {
    id: 'dubai',
    name: 'Dubai',
    country: 'UAE',
    tagline: 'Futuristic skylines, desert dunes & hyper-luxury',
    description: 'Experience awe-inspiring modern architecture, golden desert glamping under the stars, Michelin gastronomy, and ultra-luxe waterfront marinas.',
    imageUrl: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
    badge: 'Modern Marvel',
    recommendedDuration: 5,
    averageBudget: 110000,
    bestSeason: 'Nov – Mar',
    curatedStyles: ['Adventure', 'Nightlife', 'Food'],
    highlights: ['Burj Khalifa Observation', 'Arabian Desert Safari', 'Museum of the Future', 'Dubai Marina Cruise']
  },
  {
    id: 'santorini',
    name: 'Santorini',
    country: 'Greece',
    tagline: 'Cobalt Aegean seas, whitewashed cliffs & golden sunsets',
    description: 'Perched along volcanic calderas, wander through iconic cobblestone alleys of Oia, taste volcanic Assyrtiko wines, and sail into crimson sunsets.',
    imageUrl: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80',
    badge: 'Cycladic Romance',
    recommendedDuration: 5,
    averageBudget: 140000,
    bestSeason: 'May – Oct',
    curatedStyles: ['Relaxation', 'Food', 'Culture'],
    highlights: ['Oia Caldera Sunset', 'Red Sand Beach & Sailing', 'Akrotiri Prehistoric City', 'Pyrgos Village']
  },
  {
    id: 'manali',
    name: 'Manali',
    country: 'India',
    tagline: 'Snow-dusted Himalayan peaks, pine forests & mountain streams',
    description: 'Nestled in the Beas Valley, explore crisp mountain trails in Solang, rustic cafes in Old Manali, sacred hot springs, and high-altitude mountain passes.',
    imageUrl: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80',
    badge: 'Himalayan Escape',
    recommendedDuration: 5,
    averageBudget: 45000,
    bestSeason: 'Oct – Jun',
    curatedStyles: ['Adventure', 'Relaxation', 'Culture'],
    highlights: ['Solang Valley Gliding', 'Old Manali Apple Orchards', 'Atal Tunnel & Sissu Falls', 'Hadimba Temple']
  },
  {
    id: 'singapore',
    name: 'Singapore',
    country: 'Singapore',
    tagline: 'Garden city architecture, hawker feasts & vibrant nightlife',
    description: 'A futuristic botanical metropolis featuring the iconic Gardens by the Bay supertrees, UNESCO hawker street food, and vibrant cultural enclaves.',
    imageUrl: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1200&q=80',
    badge: 'Urban Oasis',
    recommendedDuration: 4,
    averageBudget: 95000,
    bestSeason: 'All Year Round',
    curatedStyles: ['Food', 'Nightlife', 'Culture'],
    highlights: ['Gardens by the Bay Supertrees', 'Marina Bay Sands SkyPark', 'Chinatown & Maxwell Food Centre', 'Jewel Changi Rain Vortex']
  }
];
