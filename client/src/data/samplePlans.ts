import { DayPlan, GeneratedTrip, TravelStyle } from '../types';

export const BALI_SAMPLE_PLAN: GeneratedTrip = {
  destination: 'Bali',
  country: 'Indonesia',
  duration: 7,
  totalBudget: 80000,
  travelers: 2,
  travelStyles: ['Adventure', 'Relaxation', 'Culture', 'Food'],
  pacing: 'Balanced',
  vibe: 'Tropical Sanctuary & Cultural Immersion',
  budgetBreakdown: {
    stays: 34000,
    food: 19500,
    activities: 16500,
    transit: 10000,
  },
  days: [
    {
      dayNumber: 1,
      dayTitle: 'Ubud Sacred Valley & Ancient Temples',
      dateLabel: 'Day 01 · Cultural Heart',
      summary: 'Explore terraced emerald rice fields in the morning mist, followed by sacred spring purification and evening rainforest dining.',
      weather: {
        temp: '28°C',
        condition: 'Sunny with soft breeze',
        icon: 'Sun',
      },
      totalEstimatedSpend: 4800,
      activities: [
        {
          id: 'b1-1',
          time: '09:00',
          title: 'Tegallalang Rice Terrace',
          category: 'Culture',
          description: 'Walk across the UNESCO terraced valley, learn traditional Subak irrigation systems, and capture morning light over the palms.',
          durationMinutes: 120,
          estimatedCost: 800,
          location: 'North Ubud, Gianyar',
          coordinates: { x: 42, y: 28 },
          imageUrl: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=600&q=80',
          tag: 'UNESCO Cultural Landscape',
          highlight: true
        },
        {
          id: 'b1-2',
          time: '12:30',
          title: 'Local Balinese Lunch at Warung Bintang',
          category: 'Food',
          description: 'Authentic Nasi Campur, roasted duck (Bebek Betutu), and freshly cold-pressed lemongrass tea overlooking the river ridge.',
          durationMinutes: 75,
          estimatedCost: 1200,
          location: 'Campuhan Ridge, Ubud',
          coordinates: { x: 40, y: 45 },
          imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
          tag: 'Farm-to-table Balinese'
        },
        {
          id: 'b1-3',
          time: '15:00',
          title: 'Tirta Empul Temple Purification',
          category: 'Culture',
          description: 'Experience holy water spring purification ritual under the sacred fountains followed by temple courtyard walk.',
          durationMinutes: 90,
          estimatedCost: 600,
          location: 'Tampak Siring',
          coordinates: { x: 58, y: 32 },
          imageUrl: 'https://images.unsplash.com/photo-1555400038-63f5ba517a47?auto=format&fit=crop&w=600&q=80',
          tag: 'Sacred Water Heritage'
        },
        {
          id: 'b1-4',
          time: '19:00',
          title: 'Dinner in Ubud at Locavore NXT',
          category: 'Food',
          description: 'Seasonal multi-course tasting menu utilizing indigenous Indonesian spices and locally foraged rainforest botanical pairings.',
          durationMinutes: 120,
          estimatedCost: 2200,
          location: 'Jl. Dewisita, Central Ubud',
          coordinates: { x: 48, y: 62 },
          imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80',
          tag: 'Award-Winning Gastronomy'
        }
      ]
    },
    {
      dayNumber: 2,
      dayTitle: 'Mount Batur Sunrise & Hot Springs',
      dateLabel: 'Day 02 · Volcanic Sunrise',
      summary: 'Early 4WD or trek up the volcanic rim for sunrise above the clouds, followed by mineral thermal pools overlooking Lake Batur.',
      weather: {
        temp: '24°C',
        condition: 'Clear dawn, warm afternoon',
        icon: 'Sunrise',
      },
      totalEstimatedSpend: 6200,
      activities: [
        {
          id: 'b2-1',
          time: '05:30',
          title: 'Mount Batur Sunrise Caldera',
          category: 'Adventure',
          description: 'Witness the dawn break over Mount Agung and the crater rim with fresh steam-cooked eggs and Balinese Kintamani coffee.',
          durationMinutes: 180,
          estimatedCost: 3200,
          location: 'Kintamani Highlands',
          coordinates: { x: 65, y: 20 },
          imageUrl: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80',
          tag: 'Sunrise Volcanic Summit',
          highlight: true
        },
        {
          id: 'b2-2',
          time: '10:00',
          title: 'Toya Devasya Natural Hot Springs',
          category: 'Relaxation',
          description: 'Soothe muscles in geothermal lakeside infinity pools with sweeping views across tranquil Lake Batur.',
          durationMinutes: 120,
          estimatedCost: 1200,
          location: 'Lake Batur Shores',
          coordinates: { x: 70, y: 26 },
          imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
          tag: 'Geothermal Mineral Baths'
        },
        {
          id: 'b2-3',
          time: '14:30',
          title: 'Kanto Lampo Hidden Waterfall',
          category: 'Adventure',
          description: 'Step into the cool canyon riverbed to photograph dramatic stepped cascade curtains surrounded by jungle vines.',
          durationMinutes: 90,
          estimatedCost: 400,
          location: 'Beng Village, Gianyar',
          coordinates: { x: 52, y: 50 },
          imageUrl: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=600&q=80',
          tag: 'Lush Jungle Cascade'
        },
        {
          id: 'b2-4',
          time: '19:30',
          title: 'Sayan Valley Riverfront Dinner',
          category: 'Dining',
          description: 'Candlelit dining overlooking the Ayung River rapids with grilled jumbo prawns and sambal matah.',
          durationMinutes: 90,
          estimatedCost: 1400,
          location: 'Sayan Ridge',
          coordinates: { x: 38, y: 55 },
          imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
          tag: 'Riverfront Ambience'
        }
      ]
    },
    {
      dayNumber: 3,
      dayTitle: 'Uluwatu Sunset Cliffs & Kecak Dance',
      dateLabel: 'Day 03 · Coastal Wonder',
      summary: 'Head south to the Bukit Peninsula for white sand surf breaks, clifftop temple vistas, and rhythmic fire dance performances.',
      weather: {
        temp: '30°C',
        condition: 'Sunny with ocean trade winds',
        icon: 'Sun',
      },
      totalEstimatedSpend: 5400,
      activities: [
        {
          id: 'b3-1',
          time: '11:00',
          title: 'Padang Padang Beach Swim',
          category: 'Relaxation',
          description: 'Descend through stone cave steps onto turquoise sheltered cove waters for sunbathing and coconut water.',
          durationMinutes: 150,
          estimatedCost: 500,
          location: 'Pecatu, South Kuta',
          coordinates: { x: 25, y: 80 },
          imageUrl: 'https://images.unsplash.com/photo-1512100356356-de1b84283e18?auto=format&fit=crop&w=600&q=80',
          tag: 'Turquoise Cove'
        },
        {
          id: 'b3-2',
          time: '15:30',
          title: 'Single Fin Ocean Lounge',
          category: 'Food',
          description: 'Açaí smoothie bowls and cold dragonfruit sodas perched on wooden decks watching world-class reef break surfers.',
          durationMinutes: 90,
          estimatedCost: 1100,
          location: 'Uluwatu Cliff Edge',
          coordinates: { x: 20, y: 85 },
          imageUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80',
          tag: 'Panoramic Surf Deck'
        },
        {
          id: 'b3-3',
          time: '17:45',
          title: 'Uluwatu Clifftop Temple & Kecak Dance',
          category: 'Culture',
          description: 'Fifty chanting vocalists perform the Ramayana epic open-air as the sun sinks into the Indian Ocean below 70m limestone cliffs.',
          durationMinutes: 100,
          estimatedCost: 1600,
          location: 'Uluwatu Clifftop',
          coordinates: { x: 18, y: 90 },
          imageUrl: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80',
          tag: 'Sunset Fire Dance',
          highlight: true
        },
        {
          id: 'b3-4',
          time: '20:30',
          title: 'Jimbaran Bay Candlelight Seafood Feast',
          category: 'Dining',
          description: 'Fresh red snapper, buttered squid, and tiger prawns grilled over dried coconut husks right on the ocean sand.',
          durationMinutes: 90,
          estimatedCost: 2200,
          location: 'Jimbaran Beachfront',
          coordinates: { x: 30, y: 72 },
          imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80',
          tag: 'Beachfront Seafood'
        }
      ]
    }
  ]
};

// Generator helper function that produces dynamic personalized trips based on preferences
export function generateDynamicTrip(
  destinationName: string,
  duration: number,
  budget: number,
  travelers: number,
  styles: TravelStyle[]
): GeneratedTrip {
  // If destination is Bali, use enhanced sample with adjusted duration/budget
  const destLower = destinationName.toLowerCase().trim();
  
  let baseVibe = 'Curated Cultural & Scenic Discovery';
  let country = 'Global';
  let defaultDays = BALI_SAMPLE_PLAN.days;

  if (destLower.includes('kyoto') || destLower.includes('japan')) {
    country = 'Japan';
    baseVibe = 'Ancient Zen Gardens, Culinary Mastery & Heritage Alleys';
    defaultDays = [
      {
        dayNumber: 1,
        dayTitle: 'Fushimi Inari Torii Gates & Higashiyama',
        dateLabel: 'Day 01 · Sacred Shrines',
        summary: 'Walk thousands of vermilion shrine gates at dawn followed by traditional tea ceremony in historic timber preserved lanes.',
        weather: { temp: '19°C', condition: 'Crisp morning & mild sun', icon: 'Sun' },
        totalEstimatedSpend: Math.round(budget / duration * 0.9),
        activities: [
          {
            id: 'k1',
            time: '07:30',
            title: 'Fushimi Inari Taisha Pilgrimage',
            category: 'Culture',
            description: 'Climb through the mountain mountain path lined by 10,000 glowing vermilion torii gates in quiet morning serenity.',
            durationMinutes: 150,
            estimatedCost: 500,
            location: 'Fushimi Ward',
            coordinates: { x: 62, y: 75 },
            imageUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80',
            tag: 'Iconic Shinto Heritage',
            highlight: true
          },
          {
            id: 'k2',
            time: '12:00',
            title: 'Nishiki Market Culinary Tour',
            category: 'Food',
            description: 'Taste dashi-rolled tamagoyaki, matcha warabi mochi, and fresh sashimi skewers across Kyoto’s 400-year-old kitchen.',
            durationMinutes: 90,
            estimatedCost: 1800,
            location: 'Nakagyo Ward',
            coordinates: { x: 45, y: 48 },
            imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
            tag: '400-Year Heritage Market'
          },
          {
            id: 'k3',
            time: '15:30',
            title: 'Kiyomizu-dera Wooden Stage & Sannenzaka',
            category: 'Culture',
            description: 'Visit the 1,200-year-old temple perched on cliffside stilts overlooking Kyoto with panoramic valley views.',
            durationMinutes: 120,
            estimatedCost: 800,
            location: 'Higashiyama',
            coordinates: { x: 58, y: 52 },
            imageUrl: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80',
            tag: 'Historic UNESCO Sanctuary'
          },
          {
            id: 'k4',
            time: '19:00',
            title: 'Gion Geisha District Kaiseki Dinner',
            category: 'Food',
            description: 'Exquisite 9-course seasonal tasting dinner in an authentic centuries-old machiya townhouse along the Shirakawa canal.',
            durationMinutes: 120,
            estimatedCost: 3600,
            location: 'Gion Shirakawa',
            coordinates: { x: 50, y: 42 },
            imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80',
            tag: 'Kyoto Machiya Kaiseki'
          }
        ]
      },
      {
        dayNumber: 2,
        dayTitle: 'Arashiyama Bamboo Grove & Tenryu-ji',
        dateLabel: 'Day 02 · Bamboo & Zen',
        summary: 'Early morning stroll through whispering bamboo stalks, traditional temple dragon paintings, and scenic river barge ride.',
        weather: { temp: '21°C', condition: 'Sunny and peaceful', icon: 'Sun' },
        totalEstimatedSpend: Math.round(budget / duration * 1.1),
        activities: [
          {
            id: 'k5',
            time: '08:00',
            title: 'Arashiyama Bamboo Forest & Tenryu-ji',
            category: 'Relaxation',
            description: 'Walk through soaring green bamboo stalks and contemplate the 14th-century Zen garden with mountain reflection ponds.',
            durationMinutes: 120,
            estimatedCost: 900,
            location: 'Western Kyoto',
            coordinates: { x: 22, y: 35 },
            imageUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80',
            tag: 'Zen Garden & Forest'
          },
          {
            id: 'k6',
            time: '13:00',
            title: 'Kinkaku-ji Golden Pavilion',
            category: 'Culture',
            description: 'Marvel at the top two floors completely covered in pure gold leaf shimmering over the tranquil Mirror Pond.',
            durationMinutes: 75,
            estimatedCost: 600,
            location: 'Kita Ward',
            coordinates: { x: 35, y: 22 },
            imageUrl: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80',
            tag: 'Golden Pavilion Heritage'
          },
          {
            id: 'k7',
            time: '18:30',
            title: 'Pontocho Alley Riverfront Dining',
            category: 'Nightlife',
            description: 'Dine on wooden Kawayuka river balconies over the Kamogawa river, sipping local craft sake under red lanterns.',
            durationMinutes: 100,
            estimatedCost: 2800,
            location: 'Pontocho-dori',
            coordinates: { x: 48, y: 46 },
            imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80',
            tag: 'Atmospheric Lantern Alleys'
          }
        ]
      }
    ];
  } else if (destLower.includes('dubai') || destLower.includes('uae')) {
    country = 'UAE';
    baseVibe = 'High-Tech Architecture, Golden Desert Dunes & Coastal Opulence';
    defaultDays = [
      {
        dayNumber: 1,
        dayTitle: 'Skyline Heights & Desert Dunes Sunset',
        dateLabel: 'Day 01 · Modern & Golden Horizon',
        summary: 'Gaze over futuristic skylines from the 124th floor, followed by sunset dune bashing and private Bedouin campfire dinner.',
        weather: { temp: '31°C', condition: 'Golden sunshine', icon: 'Sun' },
        totalEstimatedSpend: Math.round(budget / duration),
        activities: [
          {
            id: 'd1',
            time: '09:30',
            title: 'Burj Khalifa Observation Deck',
            category: 'Sightseeing',
            description: 'Ascend to the highest observation deck on earth with 360-degree views stretching across the Arabian Gulf.',
            durationMinutes: 90,
            estimatedCost: 3500,
            location: 'Downtown Dubai',
            coordinates: { x: 48, y: 40 },
            imageUrl: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=600&q=80',
            tag: 'World Record Skyscraper',
            highlight: true
          },
          {
            id: 'd2',
            time: '15:30',
            title: 'Arabian Desert 4x4 Safari & Sandboarding',
            category: 'Adventure',
            description: 'Thrilling ride across crimson sand dunes, camel riding, and sand surfing followed by golden hour photography.',
            durationMinutes: 240,
            estimatedCost: 4200,
            location: 'Lahbab Red Dunes',
            coordinates: { x: 75, y: 65 },
            imageUrl: 'https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?auto=format&fit=crop&w=600&q=80',
            tag: 'Red Dune Adventure'
          },
          {
            id: 'd3',
            time: '20:00',
            title: 'Bedouin Feast & Fire Performance',
            category: 'Food',
            description: 'Traditional grilled skewers, fresh hummus, saffron rice, and dates under the star-lit desert sky.',
            durationMinutes: 120,
            estimatedCost: 2000,
            location: 'Al Marmoom Reserve',
            coordinates: { x: 70, y: 70 },
            imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80',
            tag: 'Desert Culinary Show'
          }
        ]
      }
    ];
  } else if (destLower.includes('manali') || destLower.includes('himalaya') || destLower.includes('india')) {
    country = 'India';
    baseVibe = 'Crisp Mountain Air, Cedar Pine Forests & Alpine Trails';
    defaultDays = [
      {
        dayNumber: 1,
        dayTitle: 'Solang Valley Heights & Old Manali Cafes',
        dateLabel: 'Day 01 · Alpine Wonder',
        summary: 'Snow-capped peaks, paragliding over pine-covered valleys, and artisanal cinnamon rolls in wooden riverside cafes.',
        weather: { temp: '16°C', condition: 'Crisp mountain breeze', icon: 'Sun' },
        totalEstimatedSpend: Math.round(budget / duration),
        activities: [
          {
            id: 'm1',
            time: '09:00',
            title: 'Solang Valley Paragliding & Ropeway',
            category: 'Adventure',
            description: 'Soar above alpine meadows with unobstructed views of snow-dusted Himalayan peaks and glaciers.',
            durationMinutes: 150,
            estimatedCost: 2500,
            location: 'Solang Valley',
            coordinates: { x: 45, y: 30 },
            imageUrl: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=600&q=80',
            tag: 'Himalayan Flight'
          },
          {
            id: 'm2',
            time: '14:00',
            title: 'Hadimba Wooden Temple & Cedar Sanctuary',
            category: 'Culture',
            description: 'Explore the 16th-century pagoda-style wooden temple nestled within towering giant deodar cedar trees.',
            durationMinutes: 75,
            estimatedCost: 200,
            location: 'Dhungri Forest',
            coordinates: { x: 50, y: 45 },
            imageUrl: 'https://images.unsplash.com/photo-1596761611086-5d13d74023cc?auto=format&fit=crop&w=600&q=80',
            tag: 'Ancient Deodar Sanctuary'
          },
          {
            id: 'm3',
            time: '18:00',
            title: 'Old Manali Apple Orchard Cafe Trail',
            category: 'Relaxation',
            description: 'Live acoustic guitar music, fresh trout curry, and wood-fired pizza beside bubbling mountain streams.',
            durationMinutes: 120,
            estimatedCost: 1100,
            location: 'Old Manali Village',
            coordinates: { x: 52, y: 55 },
            imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
            tag: 'Artisan Cafe Trail'
          }
        ]
      }
    ];
  } else {
    country = 'Global Destination';
    baseVibe = `${styles.join(' · ')} Curated Journey`;
  }

  // Calculate budget proportions
  const stays = Math.round(budget * 0.42);
  const food = Math.round(budget * 0.25);
  const activities = Math.round(budget * 0.21);
  const transit = budget - (stays + food + activities);

  return {
    destination: destinationName || 'Bali',
    country: country,
    duration: duration,
    totalBudget: budget,
    travelers: travelers,
    travelStyles: styles.length > 0 ? styles : ['Relaxation', 'Culture'],
    pacing: duration > 7 ? 'Relaxed' : duration > 4 ? 'Balanced' : 'Fast-paced',
    vibe: baseVibe,
    budgetBreakdown: {
      stays,
      food,
      activities,
      transit,
    },
    days: defaultDays
  };
}
