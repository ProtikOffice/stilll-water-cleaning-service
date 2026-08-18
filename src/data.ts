export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  description: string;
  iconName: 'home' | 'sparkles' | 'truck' | 'building' | 'calendar' | 'sliders';
  features: string[];
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  iconName: 'shield' | 'sparkles' | 'clock' | 'smile' | 'building2' | 'heartHandshake';
}

export interface GalleryItem {
  id: number;
  title: string;
  category: string;
  mapsUrl: string;
  directImageUrl: string;
  altText: string;
  description: string;
}

export const COMPANY_INFO = {
  name: 'Still Waters Cleaning Services, LLC',
  tagline: 'Professional Cleaning Services',
  headline: 'A Cleaner Space. A Calmer Life.',
  subheadline: 'Professional cleaning services you can trust for a fresh, spotless, and comfortable space.',
  aboutHeadline: 'Cleaning With Care, Service You Can Trust',
  heroMapsUrl: 'https://maps.app.goo.gl/ThbbxTb5azr1o3vS6',
  serviceAreaMapsUrl: 'https://maps.app.goo.gl/4grXkNZVirvHF8AZ9',
  serviceAreaText: 'Serving customers with dependable cleaning services in the surrounding Florida area.',
  phonePlaceholder: 'Add phone number',
  emailPlaceholder: 'Add business email',
  locationDisplay: 'Florida & Surrounding Areas',
  operatingHours: 'Monday – Saturday: Flexible Scheduling Available',
  year: '2026',
};

export const ABOUT_FEATURES = [
  {
    id: 'reliable',
    title: 'Reliable Service',
    description: 'Punctual, consistent, and dependable cleaning teams you can count on for every scheduled visit.',
    icon: 'clock-check',
  },
  {
    id: 'detail',
    title: 'Attention to Detail',
    description: 'Meticulous care in every corner, ensuring high-touch areas, surfaces, and spaces are thoroughly refreshed.',
    icon: 'search-check',
  },
  {
    id: 'satisfaction',
    title: 'Customer Satisfaction',
    description: 'Dedicated to providing welcoming, friendly communication and results that bring genuine peace of mind.',
    icon: 'smile-check',
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'residential',
    title: 'Residential Cleaning',
    shortDesc: 'Comprehensive home cleaning for bedrooms, living areas, bathrooms, and kitchens.',
    description: 'Designed to keep your home fresh, tidy, and welcoming with thorough surface dusting, floor care, sanitizing, and room-by-room attention.',
    iconName: 'home',
    features: ['Living rooms & bedrooms', 'Bathrooms & kitchen surfaces', 'Dusting, vacuuming & mopping'],
  },
  {
    id: 'deep-cleaning',
    title: 'Deep Cleaning',
    shortDesc: 'Intensive, top-to-bottom refresh targeting built-up grime, baseboards, and hard-to-reach areas.',
    description: 'An intensive cleaning treatment that addresses detailed areas, behind appliances, interior trims, fixtures, and corners for a truly renewed atmosphere.',
    iconName: 'sparkles',
    features: ['Baseboards & door frames', 'Detailed tile & grout care', 'High-dusting & deep sanitization'],
  },
  {
    id: 'move-in-out',
    title: 'Move-In / Move-Out Cleaning',
    shortDesc: 'Complete vacancy cleaning ensuring properties are spotless for new owners or rental handovers.',
    description: 'Thorough cleaning for tenants, homeowners, realtors, and property managers needing an immaculate space before move-in or after moving out.',
    iconName: 'truck',
    features: ['Empty cabinet & drawer cleaning', 'Inside closet wiping', 'Full appliance surface cleaning'],
  },
  {
    id: 'commercial',
    title: 'Commercial Cleaning',
    shortDesc: 'Professional upkeep for offices, retail spaces, studios, and small business environments.',
    description: 'Create a clean, healthy, and impressive environment for employees and clients with dependable commercial maintenance.',
    iconName: 'building',
    features: ['Office workstations & desks', 'Common areas & conference rooms', 'Restroom sanitation & trash removal'],
  },
  {
    id: 'maintenance',
    title: 'Regular Maintenance Cleaning',
    shortDesc: 'Scheduled recurring cleaning to maintain enduring freshness on a weekly, bi-weekly, or monthly cadence.',
    description: 'Consistent, hassle-free upkeep customized to your routine, ensuring your space never loses its clean, calming ambiance.',
    iconName: 'calendar',
    features: ['Flexible weekly or bi-weekly visits', 'Priority schedule reservation', 'Consistent cleaning standards'],
  },
  {
    id: 'customized',
    title: 'Customized Cleaning Services',
    shortDesc: 'Tailored cleaning plans curated specifically to meet your unique layout and priority preferences.',
    description: 'Every property is unique. We collaborate with you to create custom cleaning checklists focused strictly on your personal priorities.',
    iconName: 'sliders',
    features: ['Custom task prioritization', 'Event prep & post-gathering tidy', 'Specialty room focus'],
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'professional',
    title: 'Professional & Reliable',
    description: 'Respectful, trustworthy service with consistent timing, careful handling, and dedicated staff.',
    iconName: 'shield',
  },
  {
    id: 'detailed',
    title: 'Detailed Cleaning',
    description: 'Focused approach addressing both high-traffic surfaces and hidden dust for pristine results.',
    iconName: 'sparkles',
  },
  {
    id: 'flexible',
    title: 'Flexible Cleaning Options',
    description: 'Customizable frequencies and timing to seamlessly align with your family or business schedule.',
    iconName: 'clock',
  },
  {
    id: 'friendly',
    title: 'Friendly Service',
    description: 'Courteous, approachable, and transparent communication from the initial inquiry to job completion.',
    iconName: 'smile',
  },
  {
    id: 'residential-commercial',
    title: 'Residential & Commercial',
    description: 'Equipped and experienced in handling both cozy private residences and bustling commercial workplaces.',
    iconName: 'building2',
  },
  {
    id: 'customer-focused',
    title: 'Customer-Focused Approach',
    description: 'Your priorities and comfort remain at the center of every cleaning checklist we complete.',
    iconName: 'heartHandshake',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1,
    title: 'Spotless Kitchen & Countertops',
    category: 'Residential',
    mapsUrl: 'https://maps.app.goo.gl/McbDrPZbCHc4Y85p8',
    directImageUrl: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
    altText: 'Gleaming, clean modern kitchen with sanitized countertops and polished fixtures',
    description: 'Detailed surface disinfection, sink polishing, and immaculate countertop presentation.',
  },
  {
    id: 2,
    title: 'Pristine Living Room Space',
    category: 'Residential',
    mapsUrl: 'https://maps.app.goo.gl/6ssU2UNE72b8QXfG7',
    directImageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    altText: 'Bright, airy living space with freshly vacuumed carpets and dusted furnishings',
    description: 'Freshly aired room with organized furnishings, floor care, and allergen dust removal.',
  },
  {
    id: 3,
    title: 'Sanitized Modern Bathroom',
    category: 'Deep Cleaning',
    mapsUrl: 'https://maps.app.goo.gl/rYPweusLmKQcrpRu5',
    directImageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
    altText: 'Sparkling clean bathroom with shining tiles, clean glass, and sanitized fixtures',
    description: 'Grout care, streak-free mirrors, descaled faucets, and sanitary hygiene treatment.',
  },
  {
    id: 4,
    title: 'Fresh & Welcoming Bedroom',
    category: 'Maintenance',
    mapsUrl: 'https://maps.app.goo.gl/EhfLDDSn4fUZgU2x7',
    directImageUrl: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
    altText: 'Neat, tidy bedroom with clean linens, dusted surfaces, and tidy floor space',
    description: 'Calm, clutter-free sanctuary with detailed dusting and crisp, fresh air quality.',
  },
  {
    id: 5,
    title: 'Commercial Office & Workspace',
    category: 'Commercial',
    mapsUrl: 'https://maps.app.goo.gl/g7srb2uNi28PxhvM9',
    directImageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    altText: 'Organized and clean commercial office workspace ready for productive business days',
    description: 'Disinfected desks, spotless conference tables, and hygienic shared workstations.',
  },
];
