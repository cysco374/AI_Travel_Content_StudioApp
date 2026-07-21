// src/pages/api/generate.ts
import type { NextApiRequest, NextApiResponse } from 'next';

interface GenerateRequest {
  destination: string;
  options?: {
    destinationType?: string;
    targetAudience?: string;
    tone?: string;
    language?: string;
    platforms?: string[];
  };
}

// Content type interfaces
interface Thread {
  tweets: string[];
}
interface ReelScript {
  scenes: { time: string; description: string }[];
}
interface Storyboard {
  frames: { time: string; description: string }[];
}
interface Caption {
  instagram: string;
  tiktok: string;
  youtube: string;
  linkedin: string;
}
interface Hashtag {
  instagram: string[];
  tiktok: string[];
  twitter: string[];
}
interface VoiceOver {
  script: string;
  timing: { [key: string]: string };
}
interface ImagePrompt {
  prompts: string[];
}
interface VideoPrompt {
  brief: string;
  sceneBreakdown: string;
  visualElements: string[];
  musicRecommendations: string;
  productionNotes: string;
}

interface GenerateResponse {
  thread: Thread;
  reelScript: ReelScript;
  storyboard: Storyboard;
  caption: Caption;
  hashtag: Hashtag;
  voiceOver: VoiceOver;
  imagePrompt: ImagePrompt;
  videoPrompt: VideoPrompt;
  generatedAt: string;
  destination: string;
}

/**
 * Mock AI content generator - in production this would call actual AI models
 */
function generateMockContent(destination: string): GenerateResponse {
  const now = new Date().toISOString();

  return {
    generatedAt: now,
    destination,
    thread: {
      tweets: [
        `🧵 Hidden gem alert: ${destination} is calling your name! This place has secrets most travelers never discover...`,
        `Did you know? ${destination} has been a well-kept secret for centuries. The local culture here is absolutely magical.`,
        `From sunrise hikes to hidden waterfalls, every corner of ${destination} tells a story worth sharing.`,
        `Pro tip: Visit during golden hour for the most stunning photos. The light here is absolutely perfect!`,
        `Food alert: You haven't truly experienced ${destination} until you've tried the local cuisine. Trust me!`,
        `Adventure seekers rejoice! ${destination} offers activities for every skill level - from relaxing to extreme.`,
        `Photography paradise: Whether you're using a phone or professional gear, ${destination} delivers incredible shots.`,
        `Connect with locals and learn about traditions that have been passed down for generations.`,
        `Pack light but bring an open mind - ${destination} will change how you see the world.`,
        `👇 Who's ready to experience ${destination}? Tag your travel buddy below! #Travel #${destination.replace(/\s+/g, '')}`
      ]
    },
    reelScript: {
      scenes: [
        { time: '[0-3s]', description: `Aerial shot of ${destination} at sunrise - breathtaking landscape` },
        { time: '[3-8s]', description: `Close-up of local hands crafting traditional items - cultural immersion` },
        { time: '[8-15s]', description: `Adventure activity footage - hiking, water sports, or exploration` },
        { time: '[15-22s]', description: `Local food preparation and tasting - culinary journey` },
        { time: '[22-30s]', description: `Sunset over ${destination} with text: "Experience the magic. Visit today!"` }
      ]
    },
    storyboard: {
      frames: [
        { time: '[0-5s]', description: `Drone shot establishing ${destination} - wide landscape view` },
        { time: '[5-10s]', description: `Ground level shot of iconic landmark or natural feature` },
        { time: '[10-15s]', description: `Close-up detail showing texture, pattern, or cultural element` },
        { time: '[15-20s]', description: `Action shot of people engaging in local activity` },
        { time: '[20-25s]', description: `Food close-up showing local dish being prepared or served` },
        { time: '[25-30s]', description: `Wide shot at sunset with silhouettes - peaceful conclusion` }
      ]
    },
    caption: {
      instagram: `Discover the hidden wonders of ${destination}! 🌍 From breathtaking landscapes to rich cultural experiences, this destination has it all. ✨\n\n📍 Location: ${destination}\n📅 Best time to visit: [Season]\n🎒 Packing tips: [Items]\n\nWhich part of ${destination} are you most excited to explore? Comment below!\n\n#Travel #${destination.replace(/\s+/g, '')} #Wanderlust #Adventure`,
      tiktok: `Exploring ${destination} in my top travel destinations! Trust me, you need to see this. 😍 #Travel #${destination.replace(/\s+/g, '')} #TravelTips`,
      youtube: `[Video Title]: The Complete Guide to ${destination} - Everything You Need to Know\n\n[Video Description]\nHey travelers! Welcome back to the channel. Today we're exploring one of my absolute favorite destinations: ${destination}! In this comprehensive guide, I'll cover everything you need to know for an amazing trip.\n\n📍 Location Overview\n⏰ Best Time to Visit\n🏨 Accommodation Recommendations\n🍽️ Must-Try Local Foods\n🚗 Getting Around\n📸 Best Photo Spots\n⚠️ Safety Tips\n💰 Budget Breakdown\n\nTimestamps:\n0:00 - Introduction\n0:45 - Getting There\n2:30 - Where to Stay\n4:15 - Food Guide\n6:30 - Activities\n9:00 - Photography Spots\n11:45 - Budget Tips\n13:30 - Final Thoughts\n\nHave you been to ${destination}? Share your experience in the comments! Don't forget to like, subscribe, and hit the notification bell for more travel guides.\n\n#TravelGuide #${destination.replace(/\s+/g, '')} #TravelTips`,
      linkedin: `Exploring business opportunities and cultural insights in ${destination}\n\nRecently had the opportunity to explore ${destination} and was impressed by the unique blend of traditional culture and modern innovation. This destination offers valuable lessons for professionals looking to expand their global perspective.\n\nKey takeaways:\n1. Rich cultural heritage that informs business practices\n2. Growing entrepreneurial ecosystem\n3. Sustainable tourism initiatives\n4. Unique culinary experiences reflecting local traditions\n\nAs professionals, understanding diverse cultural contexts is crucial for success in today's global marketplace. Destinations like ${destination} remind us that business isn't just about transactions - it's about relationships and understanding.\n\nWhat cultural insights have you gained from your travels that have impacted your professional approach? Share below!\n\n#Travel #Business #CulturalIntelligence #${destination.replace(/\s+/g, '')} #GlobalMindset`
    },
    hashtag: {
      instagram: [
        `#Travel`, `#${destination.replace(/\s+/g, '')}`, `#Wanderlust`, `#AdventureTravel`, `#TravelPhotography`,
        `#Explore`, `#Travelgram`, `#InstaTravel`, `#TravelDiary`, `#TravelMore`, `#TravelAddict`,
        `#Globetrotter`, `#TravelCommunity`, `#TravelBlog`, `#TravelPics`, `#TravelCouple`,
        `#TravelFamily`, `#TravelSolo`, `#TravelDeals`, `#TravelInspiration`
      ],
      tiktok: [
        `#Travel`, `#${destination.replace(/\s+/g, '')}`, `#TravelTok`, `#Wanderlust`, `#Adventure`,
        `#TravelTips`, `#TravelGuide`, `#TravelHacks`, `#TravelLife`, `#TravelVibes`,
        `#TravelCommunity`, `#TravelLife`, `#TravelDiaries`, `#TravelMoments`, `#TravelDreams`
      ],
      twitter: [
        `#Travel`, `#${destination.replace(/\s+/g, '')}`, `#TravelNews`, `#AdventureTravel`, `#Wanderlust`,
        `#TravelBlog`, `#TravelPhoto`, `#TravelVideo`, `#TravelGuide`
      ]
    },
    voiceOver: {
      script: `Welcome to ${destination}! This hidden gem offers breathtaking landscapes, rich cultural experiences, and unforgettable adventures. From sunrise hikes to local culinary delights, every moment here tells a story. Discover why ${destination} should be your next travel destination!`,
      timing: {
        'intro': '[0-3s]',
        'description': '[3-10s]',
        'highlights': '[10-20s]',
        'callToAction': '[20-30s]'
      }
    },
    imagePrompt: {
      prompts: [
        `A sweeping cinematic view of ${destination}, golden hour lighting, vibrant colors, dramatic sky, wide-angle lens, professional travel photography, stunning composition, 4K resolution`,
        `Detailed macro shot of local elements in ${destination}, warm natural lighting, shallow depth of field, bokeh background, intimate feel, cultural authenticity, shot on 85mm lens`,
        `Vintage film photography of ${destination}, faded colors, film grain, 1970s aesthetic, nostalgic mood, soft focus, travel postcard style, natural sunlight`,
        `Aerial drone shot of ${destination}, bird's eye view, geometric patterns, morning mist, warm sunlight, landscape photography, stunning vista, cinematic composition`,
        `Happy travelers enjoying local activities at ${destination}, golden hour, warm lighting, candid moments, authentic interactions, travel lifestyle, professional photography`
      ]
    },
    videoPrompt: {
      brief: `A 30-60 second cinematic travel video showcasing the beauty, culture, and experiences of ${destination}.`,
      sceneBreakdown: `SCENE 1 (0-5s): Establishing shot - Aerial view of ${destination} at sunrise\nSCENE 2 (5-15s): Cultural immersion - Local markets, traditions, and daily life\nSCENE 3 (15-25s): Adventure and exploration - Activities and natural wonders\nSCENE 4 (25-30s): Culinary journey - Local food preparation and enjoyment\nSCENE 5 (30-35s): Relaxation and reflection - Peaceful moments and scenic views\nSCENE 6 (35-45s): Connection with locals - Authentic interactions and experiences\nSCENE 7 (45-55s): Sunset conclusion - Breathtaking views and final thoughts\nSCENE 8 (55-60s): Call to action - Visit ${destination} today!`,
      visualElements: [
        'Sunrise/sunset golden hour shots',
        'Cultural landmarks and traditions',
        'Local cuisine and food preparation',
        'Adventure activities and natural wonders',
        'Scenic landscapes and panoramic views',
        'Local people and authentic interactions',
        'Architectural details and historical sites',
        'Wildlife and natural ecosystems (if applicable)'
      ],
      musicRecommendations: `Uplifting, cinematic instrumental with gradual build-up. Start soft and mysterious, building to an energetic peak during adventure scenes, then resolving to a peaceful, hopeful conclusion. Suggested tempo: 100-120 BPM.`,
      productionNotes: `Location: Specific sites within ${destination} that showcase diversity\nBest Time: Golden hour (first hour after sunrise, last hour before sunset)\nEquipment: Gimbal stabilizer, ND filters, external microphone\nPermissions: Check if any permits needed for commercial filming\nColor Grading: Warm, saturated, cinematic look with slight teal-orange split toning`
    }
  };
}

export default function handler(req: NextApiRequest, res: NextApiResponse<GenerateResponse | { error: string }>) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { destination } = req.body as GenerateRequest;

  if (!destination || typeof destination !== 'string') {
    return res.status(400).json({ error: 'Destination is required' });
  }

  try {
    // Simulate processing delay
    // In real implementation, this would call AI APIs
    const content = generateMockContent(destination);
    
    res.status(200).json(content);
  } catch (error) {
    console.error('Generation error:', error);
    res.status(500).json({ error: 'Failed to generate content' });
  }
}