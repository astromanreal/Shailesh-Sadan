export type PageId =
  | 'home'
  | 'rooms'
  | 'pricing'
  | 'amenities'
  | 'location'
  | 'policies'
  | 'contact';

export interface NavItem {
  id: PageId;
  label: string;
  fullLabel: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', fullLabel: 'Home' },
  { id: 'rooms', label: 'Rooms', fullLabel: 'Rooms & Hall' },
  { id: 'pricing', label: 'Pricing', fullLabel: 'Pricing' },
  { id: 'amenities', label: 'Amenities', fullLabel: 'Amenities' },
  { id: 'location', label: 'Location', fullLabel: 'Location & Nearby' },
  { id: 'policies', label: 'Policies', fullLabel: 'Policies' },
  { id: 'contact', label: 'Contact', fullLabel: 'Contact & Inquiry' },
];

export const IMAGES = {
  heroStay: '/src/assets/images/hero_parasnath_stay_1798562477871.jpg',
  standardDouble: '/src/assets/images/room_standard_double_1798562477424.jpg',
  familySuite: '/src/assets/images/room_family_suite_1798562477425.jpg',
  groupHall: '/src/assets/images/group_hall_space_1798562478706.jpg',
  parasnathFoothills: '/src/assets/images/parasnath_foothills_1798562479768.jpg',
} as const;

export const PROPERTY = {
  name: 'Shailesh Sadan',
  tagline: 'Peaceful budget hotel & pilgrim stay near Parasnath foothills',
  rating: '4.6',
  reviewCount: 54,
  phoneRaw: '09431337362',
  phoneIntl: '+91 9431337362',
  phoneDisplay: '+91 94313 37362',
  whatsappNumber: '919431337362',
  addressLine1: 'Near Thana, Madhuban, Birangara',
  addressLine2: 'Giridih, Jharkhand 825329',
  fullAddress: 'Shailesh Sadan, Near Thana, Madhuban, Birangara, Giridih, Jharkhand 825329',
  distanceFromFoothills: 'Approx. 600 m',
  startingRateNumeric: 1000,
  startingRateDisplay: '~₹1,000',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Shailesh+Sadan+Near+Thana+Madhuban+Birangara+Giridih+Jharkhand+825329',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Shailesh+Sadan+Madhuban+Birangara+Giridih+Jharkhand+825329&t=&z=15&ie=UTF8&iwloc=&output=embed',
  // Clearly marked placeholders pending owner confirmation
  emailPlaceholder: '[official-email@domain.com — Pending Confirmation]',
  socials: [
    { name: 'Instagram', handle: '@shaileshsadan (To be added)', url: '' },
    { name: 'Facebook', handle: 'Shailesh Sadan Madhuban (To be added)', url: '' },
    { name: 'YouTube', handle: 'Shailesh Sadan Channel (To be added)', url: '' },
  ],
} as const;

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${PROPERTY.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface RoomOption {
  id: string;
  category: 'room' | 'hall';
  name: string;
  shortName: string;
  capacityLabel: string;
  maxGuests: number;
  bedding: string;
  indicativeRate: string;
  rateNumeric: number;
  rateUnit: string;
  image: string;
  imageAlt: string;
  summary: string;
  bestFor: string;
  features: string[];
}

export const ACCOMMODATIONS: RoomOption[] = [
  {
    id: 'standard-double',
    category: 'room',
    name: 'Standard Double Room',
    shortName: 'Double Room',
    capacityLabel: '2–3 Guests',
    maxGuests: 3,
    bedding: '1 Double Bed (extra bedding on request)',
    indicativeRate: '~₹1,000',
    rateNumeric: 1000,
    rateUnit: 'per night (approx. starting rate)',
    image: IMAGES.standardDouble,
    imageAlt: 'Bright, spotless budget double room with crisp white bedding and morning daylight',
    summary:
      'A quiet, well-ventilated room prepared with fresh cotton bedding, attached washroom, and essential comforts for restful sleep before and after the Parasnath yatra.',
    bestFor: 'Solo pilgrims, couples, and small families',
    features: [
      'Clean white cotton bedding & extra pillows',
      '24-hour water supply with hot water facility',
      'Power backup for lights and fans',
      'Attached private bathroom',
      'Drinking water & luggage corner',
      'Peaceful atmosphere away from main-road noise',
    ],
  },
  {
    id: 'family-room',
    category: 'room',
    name: 'Family Four-Bed Room',
    shortName: 'Family Room',
    capacityLabel: '4–5 Guests',
    maxGuests: 5,
    bedding: '2 Double Beds (extra mattress on request)',
    indicativeRate: '~₹1,600 – ₹2,000',
    rateNumeric: 1800,
    rateUnit: 'per night (indicative — confirm directly)',
    image: IMAGES.familySuite,
    imageAlt: 'Spacious family room with two neatly made double beds and natural window light',
    summary:
      'Generously spaced for multi-generation families travelling together to Sammed Shikharji, offering easy storage for yatra packs, walking sticks, and luggage.',
    bestFor: 'Families & senior pilgrims travelling together',
    features: [
      'Two clean double beds with fresh linens',
      '24-hour water & hot water access',
      'Inverter / power backup support',
      'Space for family luggage & senior comfort',
      'Attached bathroom with basic essentials',
      'Local guidance for early-morning climb',
    ],
  },
  {
    id: 'group-hall',
    category: 'hall',
    name: 'Pilgrim Group Hall',
    shortName: 'Group Hall',
    capacityLabel: '10–30+ Guests',
    maxGuests: 30,
    bedding: 'Flexible floor bedding / mattresses arranged per group size',
    indicativeRate: 'Custom quote',
    rateNumeric: 0,
    rateUnit: 'based on group size & dates',
    image: IMAGES.groupHall,
    imageAlt: 'Clean, airy sunlit multipurpose hall with polished stone floor and neat white bedrolls',
    summary:
      'An open, airy multipurpose hall designed for pilgrim sanghas, extended families, and organized yatra batches looking to stay, rest, and plan together under one roof.',
    bestFor: 'Sanghas, spiritual groups, and large family yatras',
    features: [
      'Open polished floor with neat mattress & bedding setup',
      'Well-ventilated windows with multiple ceiling fans',
      'Dedicated luggage stacking zone',
      'Common washroom & hot water coordination',
      'Early check-in coordination for morning train arrivals',
      'Local assistance for transport & yatra scheduling',
    ],
  },
];

export interface PricingTier {
  id: string;
  title: string;
  guests: string;
  rate: string;
  basis: string;
  note: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'tier-standard',
    title: 'Standard Private Room',
    guests: '2–3 guests',
    rate: '~₹1,000',
    basis: 'per room / night',
    note: 'Approximate starting rate; varies by season & festival dates.',
  },
  {
    id: 'tier-family',
    title: 'Family Room (Two Beds)',
    guests: '4–5 guests',
    rate: '~₹1,600 – ₹2,000',
    basis: 'per room / night',
    note: 'Indicative range; confirm exact tariff before booking.',
  },
  {
    id: 'tier-extra',
    title: 'Extra Bedding / Mattress',
    guests: 'Per additional guest',
    rate: 'On request',
    basis: 'per person / night',
    note: 'Available in larger rooms subject to comfort and space.',
  },
  {
    id: 'tier-hall',
    title: 'Pilgrim Group Hall',
    guests: '10–30+ guests',
    rate: 'Custom quote',
    basis: 'per group / night',
    note: 'Tailored by headcount, stay duration, and bedding count.',
  },
];

export interface AmenityItem {
  id: string;
  title: string;
  category: 'comfort' | 'yatra' | 'group';
  description: string;
}

export const AMENITIES: AmenityItem[] = [
  {
    id: 'water-24h',
    title: '24-Hour Water Supply',
    category: 'comfort',
    description:
      'Reliable running water throughout the day and night, especially valued by pilgrims returning late evening or departing before dawn.',
  },
  {
    id: 'hot-water',
    title: 'Hot Water Facility',
    category: 'comfort',
    description:
      'Warm bathing water available for refreshing rest after the long Shikharji climb and during crisp winter mornings in Madhuban.',
  },
  {
    id: 'power-backup',
    title: 'Power Backup',
    category: 'comfort',
    description:
      'Essential backup electricity to keep room lighting, fans, and phone charging running smoothly during local power interruptions.',
  },
  {
    id: 'clean-bedding',
    title: 'Clean Bedding & Linens',
    category: 'comfort',
    description:
      'Freshly laundered cotton bedsheets, pillow covers, and blankets prepared neatly before every guest check-in.',
  },
  {
    id: 'luggage-storage',
    title: 'Luggage Storage',
    category: 'yatra',
    description:
      'Convenient bag-drop assistance so you can leave heavy suitcases securely while completing the hilltop pilgrimage.',
  },
  {
    id: 'parking-assist',
    title: 'Parking Assistance',
    category: 'yatra',
    description:
      'Guidance for cars, SUVs, and traveller vans arriving via Madhuban main road, with practical local parking support nearby.',
  },
  {
    id: 'group-hall-amenity',
    title: 'Dedicated Group Hall',
    category: 'group',
    description:
      'Spacious communal hall available for pilgrim groups, bhajan gatherings, briefings, or shared mattress accommodations.',
  },
  {
    id: 'yatra-guidance',
    title: 'Local Yatra & Travel Guidance',
    category: 'yatra',
    description:
      'Straightforward local help with Parasnath foothill directions, early departure timings, doli/transport contacts, and railway station transfers.',
  },
];

export interface NearbyPlace {
  name: string;
  distance: string;
  travelNote: string;
  detail: string;
}

export const NEARBY_PLACES: NearbyPlace[] = [
  {
    name: 'Parasnath (Shikharji) Foothills',
    distance: '~600 m',
    travelNote: '8–10 min walk',
    detail: 'Quick early-morning access to the base area for the sacred hilltop ascent.',
  },
  {
    name: 'Madhuban Thana & Local Market',
    distance: 'Nearby',
    travelNote: '2–5 min walk',
    detail: 'Steps away from everyday essentials, vegetarian eateries, pharmacies, and autos.',
  },
  {
    name: 'Main Madhuban Temple Cluster',
    distance: '~0.6 – 1.2 km',
    travelNote: 'Short walk / e-rickshaw',
    detail: 'Conveniently situated for evening darshan and quiet strolls through Birangara.',
  },
  {
    name: 'Parasnath Railway Station (PNME)',
    distance: '~22 – 25 km',
    travelNote: '40–50 min drive',
    detail: 'Nearest major railhead on the Howrah–Delhi Grand Chord line with regular cabs.',
  },
  {
    name: 'Giridih Town & Railway Station',
    distance: '~28 – 30 km',
    travelNote: '50–60 min drive',
    detail: 'District headquarters connected by state highways and frequent buses.',
  },
];

export interface TimingPreset {
  id: string;
  label: string;
  checkIn: string;
  checkOut: string;
  note: string;
}

export const TIMING_PRESETS: TimingPreset[] = [
  {
    id: 'standard',
    label: 'Standard Stay',
    checkIn: '12:00 PM',
    checkOut: '11:00 AM',
    note: 'Common hotel-style window (subject to owner confirmation).',
  },
  {
    id: 'early-yatra',
    label: 'Early Yatra Arrival',
    checkIn: '06:00 AM',
    checkOut: '08:00 AM',
    note: 'Ideal for pilgrims arriving on dawn trains at Parasnath Station.',
  },
  {
    id: 'midday-flex',
    label: '24-Hour Cycle',
    checkIn: '09:00 AM',
    checkOut: '09:00 AM',
    note: 'Flexible 24-hour check-out option when rooms are available.',
  },
  {
    id: 'custom',
    label: 'Custom Timing',
    checkIn: '10:00 AM',
    checkOut: '10:00 AM',
    note: 'Pick preferred hours below to include in your booking inquiry.',
  },
];

export const HOUSE_RULES = [
  {
    title: '01. Valid Government ID Proof',
    description:
      'All adult guests must present a valid government-issued photo ID (Aadhaar Card, Passport, Voter ID, or Driving Licence) at the time of check-in as required by local regulations.',
  },
  {
    title: '02. Advance Booking Confirmation',
    description:
      'Rates shown on this website are indicative starting estimates. Rooms and the group hall are confirmed only after direct confirmation by phone or WhatsApp on +91 9431337362.',
  },
  {
    title: '03. Pilgrim-Friendly Atmosphere',
    description:
      'Shailesh Sadan welcomes families, senior citizens, and spiritual yatris. Guests are requested to maintain a calm, respectful environment and observe quiet hours during late evening and early morning.',
  },
  {
    title: '04. Vegetarian & Substance Guidelines',
    description:
      'In keeping with the sanctity of Madhuban and Sammed Shikharji, alcohol, smoking indoors, and non-vegetarian food are strictly discouraged on the premises.',
  },
  {
    title: '05. Check-In, Early Arrival & Extensions',
    description:
      'Exact check-in and check-out hours are flexible for demo purposes and can be tailored by the property owner. Early-morning arrivals and late departures depend on room availability.',
  },
  {
    title: '06. Group & Festival Bookings',
    description:
      'During peak pilgrimage seasons, weekends, and Jain festivals, please confirm headcount, bedding requirements, and hall arrangements well in advance.',
  },
];

export const REVIEW_THEMES = [
  {
    title: 'Close to the Foothills',
    detail:
      'Frequently appreciated for its convenient location near Thana, roughly 600 metres from the Parasnath (Shikharji) ascent.',
  },
  {
    title: 'Simple, Clean & Restful',
    detail:
      'Guests value straightforward, budget-friendly rooms kept tidy with dependable water supply and essential comforts.',
  },
  {
    title: 'Warm Pilgrim Hospitality',
    detail:
      'Rated 4.6 out of 5 across 54 reviews for supportive assistance with arrivals, luggage, and local yatra guidance.',
  },
];
