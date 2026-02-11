export interface BusinessType {
  id: string;
  name: string;
  icon: string;
  category: string;
  description: string;
  promptTemplate: string;
  suggestedStyles: string[];
}

export const BUSINESS_TYPES: BusinessType[] = [
  {
    id: "lawn-care",
    name: "Lawn Care",
    icon: "",
    category: "Home Services",
    description: "Landscaping, mowing, and garden maintenance",
    promptTemplate:
      "A single professional lawn care worker standing confidently in a beautifully maintained garden, looking directly at the camera with a warm smile. They wear a clean work apron and hold gardening tools. Behind them, vibrant green plants, trimmed hedges, and freshly mowed grass patterns are visible.",
    suggestedStyles: ["natural", "vibrant", "professional"],
  },
  {
    id: "plumbing",
    name: "Plumbing",
    icon: "",
    category: "Home Services",
    description: "Pipe repair, installation, and maintenance",
    promptTemplate:
      "A single friendly plumber standing in a clean modern bathroom, looking directly at the camera with a confident smile. They hold professional tools and wear a neat uniform. Pristine copper pipes and modern fixtures are visible in the background, conveying trustworthiness and skill.",
    suggestedStyles: ["professional", "clean", "trustworthy"],
  },
  {
    id: "wellness",
    name: "Wellness & Spa",
    icon: "",
    category: "Health & Wellness",
    description: "Spa treatments, meditation, and holistic health",
    promptTemplate:
      "A single wellness professional standing in a serene spa environment, looking directly at the camera with a calm, welcoming expression. Soft ambient lighting, natural stone elements, candles, and lush green plants surround them. Warm earth tones and a tranquil atmosphere evoke rejuvenation.",
    suggestedStyles: ["serene", "luxurious", "minimal"],
  },
  {
    id: "personal-trainer",
    name: "Personal Trainer",
    icon: "",
    category: "Health & Wellness",
    description: "Fitness coaching and personal training",
    promptTemplate:
      "A single personal trainer standing confidently in a modern gym, looking directly at the camera with an energetic, motivating expression. They wear professional athletic attire and have a fit physique. Professional fitness equipment and dramatic lighting convey strength and dedication in the background.",
    suggestedStyles: ["dynamic", "energetic", "motivational"],
  },
  {
    id: "restaurant",
    name: "Restaurant",
    icon: "",
    category: "Food & Drink",
    description: "Dining establishments and food service",
    promptTemplate:
      "A single skilled chef standing in a professional restaurant kitchen, looking directly at the camera with a proud, passionate expression. They wear a crisp white chef coat and hat. A beautifully plated gourmet dish is in front of them, with warm ambient kitchen lighting in the background.",
    suggestedStyles: ["warm", "elegant", "appetizing"],
  },
  {
    id: "bakery",
    name: "Bakery",
    icon: "",
    category: "Food & Drink",
    description: "Fresh baked goods, pastries, and cakes",
    promptTemplate:
      "A single friendly baker standing behind a counter in a charming artisan bakery, looking directly at the camera with a warm smile. They wear a flour-dusted apron. Golden-brown freshly baked bread, colorful pastries, and decorated cakes surround them in a cozy, rustic interior.",
    suggestedStyles: ["warm", "rustic", "artisan"],
  },
  {
    id: "real-estate",
    name: "Real Estate",
    icon: "",
    category: "Professional Services",
    description: "Property sales, rentals, and management",
    promptTemplate:
      "A single confident real estate agent standing in front of a stunning luxury home, looking directly at the camera with a professional, welcoming smile. They wear sharp business attire and hold a folder. Beautiful landscaping, modern architecture, and a bright blue sky are visible behind them.",
    suggestedStyles: ["luxurious", "professional", "aspirational"],
  },
  {
    id: "auto-repair",
    name: "Auto Repair",
    icon: "",
    category: "Automotive",
    description: "Vehicle maintenance and repair services",
    promptTemplate:
      "A single skilled mechanic standing in a clean, well-organized auto repair shop, looking directly at the camera with a confident, trustworthy expression. They wear professional work clothes and hold a wrench. Organized tool walls and a vehicle on a lift are visible in the background.",
    suggestedStyles: ["professional", "industrial", "trustworthy"],
  },
  {
    id: "photography",
    name: "Photography",
    icon: "",
    category: "Creative Services",
    description: "Professional photography services",
    promptTemplate:
      "A single professional photographer standing in a well-lit studio, looking directly at the camera with a creative, confident expression. They hold a professional camera. Elegant lighting setups, creative backdrops, and studio equipment are visible behind them, showcasing professional artistry.",
    suggestedStyles: ["artistic", "dramatic", "creative"],
  },
  {
    id: "cleaning",
    name: "Cleaning Service",
    icon: "",
    category: "Home Services",
    description: "Residential and commercial cleaning",
    promptTemplate:
      "A single professional cleaner standing in a sparkling modern home, looking directly at the camera with a friendly, approachable smile. They wear a clean uniform and hold cleaning supplies. The bright, airy room behind them conveys freshness, cleanliness, and meticulous attention to detail.",
    suggestedStyles: ["clean", "bright", "fresh"],
  },
  {
    id: "salon",
    name: "Hair Salon",
    icon: "",
    category: "Beauty",
    description: "Hair styling, cuts, and treatments",
    promptTemplate:
      "A single skilled hairstylist standing in a modern, upscale salon, looking directly at the camera with a stylish, confident expression. They hold professional styling tools. Stylish mirrors, salon chairs, and elegant decor are visible behind them, conveying beauty, style, and expertise.",
    suggestedStyles: ["stylish", "modern", "glamorous"],
  },
  {
    id: "dental",
    name: "Dental Practice",
    icon: "",
    category: "Healthcare",
    description: "Dental care and oral health services",
    promptTemplate:
      "A single friendly dentist standing in a modern, welcoming dental office, looking directly at the camera with a warm, reassuring smile. They wear a white coat and have a stethoscope. State-of-the-art dental equipment and a clean, bright environment are visible behind them.",
    suggestedStyles: ["clean", "professional", "welcoming"],
  },
  {
    id: "pet-care",
    name: "Pet Care",
    icon: "",
    category: "Animal Services",
    description: "Pet grooming, sitting, and veterinary care",
    promptTemplate:
      "A single caring pet groomer standing in a bright, clean facility, looking directly at the camera with a warm, loving smile. They hold a happy, well-groomed dog in their arms. Grooming tools and colorful pet supplies are visible in the background, conveying love for animals.",
    suggestedStyles: ["friendly", "colorful", "warm"],
  },
  {
    id: "yoga",
    name: "Yoga Studio",
    icon: "",
    category: "Health & Wellness",
    description: "Yoga classes and mindfulness sessions",
    promptTemplate:
      "A single yoga instructor standing peacefully in a serene studio, looking directly at the camera with a calm, centered expression. Natural light streams through large windows behind them. Wooden floors, plants, yoga mats, and soft earth tones convey mindfulness and inner peace.",
    suggestedStyles: ["peaceful", "minimal", "natural"],
  },
  {
    id: "accounting",
    name: "Accounting",
    icon: "",
    category: "Professional Services",
    description: "Financial services and tax preparation",
    promptTemplate:
      "A single professional accountant standing at a modern desk, looking directly at the camera with a confident, trustworthy expression. They wear sharp business attire. Organized documents, financial charts on screens, and a clean workspace are visible behind them, conveying precision and expertise.",
    suggestedStyles: ["professional", "clean", "corporate"],
  },
  {
    id: "florist",
    name: "Florist",
    icon: "",
    category: "Retail",
    description: "Flower arrangements and floral design",
    promptTemplate:
      "A single talented florist standing in a beautiful flower shop, looking directly at the camera with a joyful, creative expression. They hold a vibrant bouquet of colorful roses and tulips. Natural light, buckets of fresh flowers, and a charming interior convey beauty and creativity.",
    suggestedStyles: ["vibrant", "romantic", "natural"],
  },
  {
    id: "construction",
    name: "Construction",
    icon: "",
    category: "Building & Trade",
    description: "Building, renovation, and contracting",
    promptTemplate:
      "A single confident construction foreman standing at a building site, looking directly at the camera with a strong, capable expression. They wear a hard hat and safety vest and hold blueprints. A modern structure under construction is visible behind them, conveying expertise and leadership.",
    suggestedStyles: ["industrial", "professional", "strong"],
  },
  {
    id: "tutoring",
    name: "Tutoring & Education",
    icon: "",
    category: "Education",
    description: "Academic tutoring and educational services",
    promptTemplate:
      "A single friendly tutor standing in a bright, welcoming study room, looking directly at the camera with an encouraging, warm smile. They hold a book or point at a whiteboard. Books, learning materials, and an inviting educational environment are visible behind them.",
    suggestedStyles: ["bright", "inspiring", "academic"],
  },
];

export const PHOTO_CATEGORIES = [
  {
    id: "headshot",
    name: "Headshot",
    category: "Photo Type",
    description: "Close-up, shoulders up",
    promptModifier: "Close-up headshot portrait, framed from the shoulders up. Looking directly at the camera with confident eye contact. Shallow depth of field, softly blurred background.",
  },
  {
    id: "upper-body",
    name: "Upper Body",
    category: "Photo Type",
    description: "Waist up, natural posture",
    promptModifier: "Upper body portrait framed from the waist up with a natural, relaxed posture. Confident stance, slightly angled toward the camera. Work environment visible in the background.",
  },
  {
    id: "corporate",
    name: "Corporate",
    category: "Photo Type",
    description: "Clean background, formal studio lighting",
    promptModifier: "Corporate portrait with a clean, neutral background and formal studio lighting. Professional attire, looking directly at the camera with a confident, approachable expression.",
  },
  {
    id: "casual-professional",
    name: "Casual Professional",
    category: "Photo Type",
    description: "Relaxed, modern office vibe",
    promptModifier: "Casual professional portrait with a relaxed but polished feel. Smart-casual attire, in a modern office or co-working space. Approachable and contemporary.",
  },
  {
    id: "candid",
    name: "Candid",
    category: "Photo Type",
    description: "Natural, unposed moment",
    promptModifier: "Candid portrait capturing a natural, unposed moment. Authentic, spontaneous expression — laughing, thinking, or mid-conversation. Feels real and unscripted.",
  },
  {
    id: "at-work",
    name: "At Work",
    category: "Photo Type",
    description: "Hands-on, mid-task action",
    promptModifier: "Action shot actively performing work, hands-on and engaged in the craft. Captured mid-action with dynamic energy. Natural glance toward the camera.",
  },
  {
    id: "lifestyle",
    name: "Lifestyle",
    category: "Photo Type",
    description: "Real-world setting, storytelling",
    promptModifier: "Lifestyle portrait in a real-world environment. Natural, everyday setting that tells a story. Warm, authentic, and relatable.",
  },
  {
    id: "outdoor",
    name: "Outdoor",
    category: "Photo Type",
    description: "Nature, parks, urban street",
    promptModifier: "Outdoor portrait in a natural or urban setting — park, street, garden, or open space. Surrounded by the environment with soft, natural light. Fresh and organic.",
  },
  {
    id: "editorial",
    name: "Editorial",
    category: "Photo Type",
    description: "Magazine-quality, fashion-forward",
    promptModifier: "Editorial-style portrait with magazine-quality composition. Deliberate, fashion-forward posing. Dramatic lighting, strong composition, and polished styling.",
  },
  {
    id: "cinematic",
    name: "Cinematic",
    category: "Photo Type",
    description: "Film lighting, moody, dramatic",
    promptModifier: "Cinematic portrait with film-quality lighting and shallow depth of field. Dramatic, directional light. Letterbox-friendly composition evoking a movie still.",
  },
];

export const CAMERA_COMPOSITIONS = [
  { id: "auto", name: "Auto", description: "Let the AI choose the best framing", promptModifier: "" },
  { id: "wide-angle", name: "Wide Angle", description: "Expansive field of view", promptModifier: "Wide-angle shot with an expansive field of view. Exaggerated perspective with the environment stretching behind the subject. Dynamic, immersive, and bold." },
  { id: "close-crop", name: "Close Crop", description: "Tight framing on face", promptModifier: "Close-cropped with tight framing on the face. Extreme detail visible — skin texture, eyes, expression. Intimate and impactful." },
  { id: "centered-composition", name: "Centered", description: "Subject dead center", promptModifier: "Centered composition with the subject placed dead center in the frame. Symmetrical framing. Clean, intentional, and balanced." },
  { id: "rule-of-thirds", name: "Rule of Thirds", description: "Off-center balanced framing", promptModifier: "Composed using the rule of thirds. Subject placed off-center for a balanced, dynamic composition. Negative space used intentionally to create visual interest." },
  { id: "dutch-angle", name: "Dutch Angle", description: "Tilted, dynamic perspective", promptModifier: "Dutch angle with a tilted camera perspective. Captured at a diagonal angle. Creates tension, energy, and a creative, unconventional look." },
  { id: "shallow-dof", name: "Shallow DOF", description: "Sharp subject, blurred background", promptModifier: "Extremely shallow depth of field. Subject tack-sharp in focus with everything else beautifully blurred. Creamy bokeh, professional lens quality." },
  { id: "ultra-sharp-studio", name: "Ultra-Sharp Studio", description: "Crisp detail, studio precision", promptModifier: "Ultra-sharp studio shot with precise, controlled lighting. Captured with extreme clarity and detail. Clean backdrop, professional-grade sharpness throughout." },
];

export const IMAGE_STYLES = [
  { id: "photorealistic", name: "Photorealistic", description: "Realistic, high-quality photography look" },
  { id: "illustration", name: "Illustration", description: "Hand-drawn, artistic illustration style" },
  { id: "minimalist", name: "Minimalist", description: "Clean, simple, and modern aesthetic" },
  { id: "vintage", name: "Vintage", description: "Retro, nostalgic feel with warm tones" },
  { id: "corporate", name: "Corporate", description: "Professional, polished business imagery" },
  { id: "vibrant", name: "Vibrant & Bold", description: "Bright colors and high energy" },
];

export const IMAGE_MOODS = [
  { id: "professional", name: "Professional" },
  { id: "friendly", name: "Friendly & Warm" },
  { id: "luxurious", name: "Luxurious" },
  { id: "energetic", name: "Energetic" },
  { id: "calm", name: "Calm & Serene" },
  { id: "trustworthy", name: "Trustworthy" },
];

export const IMAGE_MODELS = [
  { id: "gpt-image-1", label: "GPT" },
  { id: "nano-banana-pro", label: "Nano" },
] as const;

export type ImageModel = (typeof IMAGE_MODELS)[number]["id"];

export const SUBJECT_TYPES = [
  { id: "male", label: "Male" },
  { id: "female", label: "Female" },
  { id: "mixed", label: "Mixed" },
] as const;

export type SubjectType = (typeof SUBJECT_TYPES)[number]["id"];

export const PERSON_COUNTS = [
  { id: "1", label: "1" },
  { id: "2", label: "2" },
  { id: "3", label: "3" },
  { id: "4+", label: "4+" },
] as const;

export type PersonCount = (typeof PERSON_COUNTS)[number]["id"];

export function buildPrompt(
  businessType: BusinessType,
  style: string,
  mood: string,
  categoryModifier: string,
  compositionModifier: string,
  subject: SubjectType,
  personCount: PersonCount,
  customDetails?: string
): string {
  // Replace generic "person" references with the chosen subject
  const subjectMap: Record<SubjectType, { singular: string; plural: string; modifier: string; pluralModifier: string }> = {
    male: { singular: "man", plural: "men", modifier: "a male subject", pluralModifier: "male subjects" },
    female: { singular: "woman", plural: "women", modifier: "a female subject", pluralModifier: "female subjects" },
    mixed: { singular: "person", plural: "people", modifier: "a person (either male or female)", pluralModifier: "a mix of male and female subjects" },
  };

  const subjectInfo = subjectMap[subject];

  let prompt = businessType.promptTemplate;

  prompt += ` ${categoryModifier}`;

  // Adjust subject description based on person count
  if (personCount === "1") {
    prompt += ` The subject is ${subjectInfo.modifier}.`;
  } else if (personCount === "2") {
    prompt += ` There are exactly 2 ${subjectInfo.plural} as ${subjectInfo.pluralModifier}. Both should be clearly visible and well-composed in the frame.`;
  } else if (personCount === "3") {
    prompt += ` There are exactly 3 ${subjectInfo.plural} as ${subjectInfo.pluralModifier}. All three should be clearly visible and well-composed in the frame.`;
  } else {
    prompt += ` There are 4 or more ${subjectInfo.plural} as ${subjectInfo.pluralModifier}. The group should be clearly visible and well-composed in the frame.`;
  }

  if (compositionModifier) {
    prompt += ` ${compositionModifier}`;
  }

  prompt += ` Style: ${style}. Mood: ${mood}.`;

  if (customDetails?.trim()) {
    prompt += ` Additional details: ${customDetails.trim()}.`;
  }

  prompt += " High quality, professional composition, excellent lighting, suitable for business marketing and website use.";

  return prompt;
}
