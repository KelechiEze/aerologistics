
import React from 'react';
import { 
  Plane, 
  Package, 
  Hotel, 
  MapPin, 
  FileCheck, 
  Car, 
  Truck, 
  GraduationCap 
} from 'lucide-react';
import { ServiceItem, Destination, Testimonial } from './types';

export const COLORS = {
  primary: '#0D1B2A',
  accent: '#F4C430',
  accentHover: '#D4AF37',
  white: '#FFFFFF',
};

export const LANDING_FAQS = [
  {
    id: 1,
    question: "Is Aerologistics & Travels Ltd IATA accredited?",
    answer: "Yes, we are a fully IATA-accredited travel agency. This means we adhere to the highest international standards for airline ticketing and safety, giving our clients global security and competitive pricing."
  },
  {
    id: 2,
    question: "Do you handle specialized cargo in your logistics wing?",
    answer: "Absolutely. Our aviation logistics department is equipped to handle everything from standard commercial freight to specialized, time-sensitive cargo and private aircraft ground handling across all major Nigerian airports."
  },
  {
    id: 3,
    question: "What is your specialty in pilgrimage tours?",
    answer: "We are officially licensed by the Nigerian Christian Pilgrim Commission (NCPC). We specialize in comprehensive 'Holy Land' tours to Jerusalem, Rome, and Greece, providing end-to-end guidance, documentation, and spiritual support."
  },
  {
    id: 4,
    question: "Can you assist with student visa documentation?",
    answer: "Our 'Study Abroad' consultants have a 95% success rate in admission and visa documentation for the UK, USA, Canada, and various European countries, helping students navigate the complex permits and admissions processes."
  }
];

const commonFaqs = [
  { question: "How long does the processing take?", answer: "Timeline varies depending on the destination and specific requirements, but we typically offer expedited services for urgent needs." },
  { question: "Are your services available for individual travelers?", answer: "Yes, we serve both individual travelers and large corporate entities with the same level of dedication." },
  { question: "What documents are required?", answer: "Requirements vary by service. Our consultants will provide you with a comprehensive checklist upon inquiry." }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'flights',
    title: 'Airline Ticketing',
    description: 'Domestic and international flight bookings with seamless reservations.',
    longDescription: 'Our airline ticketing department utilizes advanced Global Distribution Systems (GDS) to secure the most competitive fares across thousands of routes worldwide. Whether you are traveling for business or leisure, we handle the complexities of multi-city itineraries, upgrades, and real-time flight tracking.',
    features: ['Real-time 24/7 Booking Support', 'Special Corporate Group Rates', 'Preferred Seating & Meal Requests', 'Seamless Multi-destination Itineraries'],
    image: 'https://images.unsplash.com/photo-1530521954074-e64f6810b32d?auto=format&fit=crop&w=800&q=80',
    icon: Plane,
    stats: [
      { label: 'Airlines Partnered', value: '150', suffix: '+' },
      { label: 'Flights Booked Yearly', value: '12', suffix: 'k+' },
      { label: 'Satisfaction Rate', value: '99', suffix: '%' }
    ],
    process: [
      { step: '01', title: 'Consultation', description: 'Discuss your travel dates, budget, and destination preferences.' },
      { step: '02', title: 'Comparison', description: 'We analyze thousands of routes to find the best value for money.' },
      { step: '03', title: 'Confirmation', description: 'Secure your booking with instant electronic ticketing.' }
    ],
    faqs: commonFaqs
  },
  {
    id: 'logistics',
    title: 'Aviation Logistics',
    description: 'Expert support for cargo, charter flights, and ground handling.',
    longDescription: 'Aerologistics & Travels Ltd specializes in high-stakes aviation support. We provide end-to-end logistics for aircraft charters, specialized cargo handling, and ground support services at major Nigerian airports.',
    features: ['Private Aircraft Chartering', 'Time-Sensitive Cargo Handling', 'Airport Ground Operations', 'Flight Planning and Permitting'],
    image: 'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=800&q=80',
    icon: Package,
    stats: [
      { label: 'Tons Handled', value: '500', suffix: 'k+' },
      { label: 'Active Airports', value: '25', suffix: '' },
      { label: 'On-time Delivery', value: '98', suffix: '%' }
    ],
    process: [
      { step: '01', title: 'Route Planning', description: 'Developing the most efficient logistics pathway for your cargo.' },
      { step: '02', title: 'Compliance', description: 'Ensuring all customs and aviation regulations are met.' },
      { step: '03', title: 'Execution', description: 'Precise handling and real-time monitoring of operations.' }
    ],
    faqs: commonFaqs
  },
  {
    id: 'hotels',
    title: 'Hotel Reservations',
    description: 'Worldwide accommodation booking at competitive corporate rates.',
    longDescription: 'Through our global network of hospitality partners, we offer exclusive access to premium accommodations from 5-star luxury resorts to corporate-friendly boutique hotels.',
    features: ['Exclusive Corporate Discounts', 'Last-minute Room Availability', 'Early Check-in/Late Check-out Options', 'Verified Safe Stay Properties'],
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    icon: Hotel,
    stats: [
      { label: 'Partner Hotels', value: '250', suffix: 'k+' },
      { label: 'Average Saving', value: '20', suffix: '%' },
      { label: 'Cities Covered', value: '180', suffix: '+' }
    ],
    process: [
      { step: '01', title: 'Preference Mapping', description: 'We identify hotels that match your specific corporate or leisure standards.' },
      { step: '02', title: 'Negotiation', description: 'Leveraging our network for the best possible rates.' },
      { step: '03', title: 'Vouchering', description: 'Instant confirmation vouchers for a smooth check-in.' }
    ],
    faqs: commonFaqs
  },
  {
    id: 'tours',
    title: 'Tours & Pilgrimages',
    description: 'Specialized religious pilgrimages and curated leisure tours.',
    longDescription: 'As an NCPC-licensed operator, we specialize in Holy Land pilgrimages to Jerusalem, Rome, and other religious landmarks. We also curate bespoke leisure tours across Africa, Europe, and Asia.',
    features: ['NCPC Licensed Pilgrimage Guides', 'Curated Cultural Experiences', 'Group & Solo Travel Packages', 'All-inclusive Meal & Transport Plans'],
    image: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1920&q=80',
    icon: MapPin,
    stats: [
      { label: 'Pilgrims Served', value: '5', suffix: 'k+' },
      { label: 'Curated Tours', value: '45', suffix: '' },
      { label: 'Tour Guides', value: '20', suffix: '+' }
    ],
    process: [
      { step: '01', title: 'Group Assembly', description: 'Organizing individuals or groups with shared interests.' },
      { step: '02', title: 'Itinerary Design', description: 'Crafting spiritual or cultural paths for maximum impact.' },
      { step: '03', title: 'Guidance', description: 'Expert local guides leading the journey every step.' }
    ],
    faqs: commonFaqs
  },
  {
    id: 'visas',
    title: 'Visa Assistance',
    description: 'Comprehensive documentation support for all global destinations.',
    longDescription: 'Navigating international visa requirements can be daunting. Our consultants provide professional guidance on documentation and submission processes worldwide.',
    features: ['Document Review & Verification', 'Mock Interview Sessions', 'Expedited Submission Tracking', 'Expert Consulting on Immigration Rules'],
    image: 'https://images.unsplash.com/photo-1585829365294-bb7c61f4feec?auto=format&fit=crop&w=1200&q=80',
    icon: FileCheck,
    stats: [
      { label: 'Success Rate', value: '95', suffix: '%' },
      { label: 'Countries Supported', value: '80', suffix: '+' },
      { label: 'Consultants', value: '15', suffix: '' }
    ],
    process: [
      { step: '01', title: 'Eligibility Assessment', description: 'Reviewing your profile against visa category requirements.' },
      { step: '02', title: 'Documentation', description: 'Compiling and verifying all necessary legal paperwork.' },
      { step: '03', title: 'Submission', description: 'Managing the application through official embassy channels.' }
    ],
    faqs: commonFaqs
  },
  {
    id: 'rentals',
    title: 'Car Rentals',
    description: 'Luxury and corporate car rentals with airport meet-and-assist.',
    longDescription: 'Move with style and safety. Our car rental service provides a fleet of well-maintained luxury sedans, SUVs, and armored vehicles.',
    features: ['Airport Meet-and-Assist Service', 'Armed Security Escorts (Optional)', 'Hourly or Daily Rental Packages', 'Executive Chauffeur Services'],
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80',
    icon: Car,
    stats: [
      { label: 'Fleet Size', value: '120', suffix: '+' },
      { label: 'Safety Rating', value: '5', suffix: '/5' },
      { label: 'Drivers', value: '60', suffix: '+' }
    ],
    process: [
      { step: '01', title: 'Selection', description: 'Choosing the right vehicle for your group size and security needs.' },
      { step: '02', title: 'Vetting', description: 'Rigorous safety checks of vehicle and driver profiling.' },
      { step: '03', title: 'Deployment', description: 'Punctual arrival at your specified pickup location.' }
    ],
    faqs: commonFaqs
  },
  {
    id: 'courier',
    title: 'Courier Services',
    description: 'Integrated DHL mail services for global document and parcel delivery.',
    longDescription: 'Leveraging our partnership with DHL, we provide secure and fast global delivery for critical documents and commercial parcels.',
    features: ['Global DHL Integration', 'Door-to-door Tracking', 'Express Document Delivery', 'Customs Documentation Support'],
    image: 'https://images.unsplash.com/photo-1586769852044-692d6e671c6e?auto=format&fit=crop&w=1200&q=80',
    icon: Truck,
    stats: [
      { label: 'Global Reach', value: '220', suffix: 'k+' },
      { label: 'Delivery Time', value: '24', suffix: 'hr' },
      { label: 'Tracking Accuracy', value: '100', suffix: '%' }
    ],
    process: [
      { step: '01', title: 'Pickup', description: 'Convenient scheduling for item collection from your location.' },
      { step: '02', title: 'Routing', description: 'Entry into the global DHL high-speed logistics network.' },
      { step: '03', title: 'Delivery', description: 'Direct handover with full signature verification.' }
    ],
    faqs: commonFaqs
  },
  {
    id: 'study',
    title: 'Study Abroad',
    description: 'Consultancy for overseas training and international admissions.',
    longDescription: 'We help students achieve their international education goals by providing professional advisory on university selections and admission applications.',
    features: ['University Placement Advisory', 'Scholarship Search Assistance', 'Student Visa Documentation', 'Pre-departure Orientation'],
    image: 'https://images.unsplash.com/photo-1523050338692-7b835a07973f?auto=format&fit=crop&w=1200&q=80',
    icon: GraduationCap,
    stats: [
      { label: 'Success Admissions', value: '800', suffix: '+' },
      { label: 'University Partners', value: '120', suffix: '+' },
      { label: 'Scholarships Won', value: '1.2', suffix: 'm$' }
    ],
    process: [
      { step: '01', title: 'Profiling', description: 'Evaluating academic history and future career aspirations.' },
      { step: '02', title: 'Application', description: 'Submission of compelling admission files to target institutions.' },
      { step: '03', title: 'Onboarding', description: 'Visa processing and settling into your new academic life.' }
    ],
    faqs: commonFaqs
  },
];

export const DESTINATIONS: Destination[] = [
  { id: 1, name: 'Lagos, NG', image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=400&q=80' },
  { id: 2, name: 'Jerusalem, IL', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=400&q=80' },
  { id: 3, name: 'London, UK', image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=400&q=80' },
  { id: 4, name: 'Dubai, UAE', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=400&q=80' },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    author: 'Chief Emeka Okafor',
    role: 'Managing Director, Horizon Group',
    content: 'Aerologistics has handled our corporate travel for 5 years. Their reliability in aviation logistics is unmatched in West Africa.',
    avatar: 'https://i.pravatar.cc/150?u=emeka',
  },
  {
    id: 2,
    author: 'Sarah Johnson',
    role: 'Academic Researcher',
    content: 'The visa assistance for my PhD program in the UK was seamless. They truly understand the "Study Abroad" process.',
    avatar: 'https://i.pravatar.cc/150?u=sarah',
  },
  {
    id: 3,
    author: 'Pastor John Ademola',
    role: 'Tours Coordinator',
    content: 'Our Holy Land pilgrimage was spiritually uplifting and logistically perfect thanks to their specialized tour planning.',
    avatar: 'https://i.pravatar.cc/150?u=john',
  },
];

export const ORG_REVEALS = [
  {
    id: 'mission',
    title: 'Our Core Mission',
    revealTitle: 'To bridge the world.',
    content: 'We aim to provide seamless, secure, and sophisticated travel and logistics solutions that empower individuals and organizations to reach their global destinations without borders.'
  },
  {
    id: 'vision',
    title: 'Strategic Vision',
    revealTitle: 'Leader in West Africa.',
    content: 'To be the most trusted and sought-after aviation support and travel logistics firm in West Africa, known for integrity and excellence.'
  },
  {
    id: 'values',
    title: 'Core Values',
    revealTitle: 'Integrity Above All.',
    content: 'Professionalism, reliability, innovation, and a deep commitment to our clients form the foundation of everything we do at Aerologistics.'
  },
  {
    id: 'heritage',
    title: 'Our Heritage',
    revealTitle: 'Since 2006.',
    content: 'Incorporated in Nigeria, we have spent nearly two decades refining the art of travel logistics and aviation support.'
  }
];

export const SERVICE_TESTIMONIALS = [
  {
    id: 1,
    content: "The level of professionalism in their aviation logistics is simply top-tier. Highly recommended for corporate needs.",
    author: "Mr. Tunde Bakare",
    role: "Logistics Manager"
  },
  {
    id: 2,
    content: "Their pilgrimage tours are perfectly organized. Every detail from hotel to local transport was flawless.",
    author: "Deaconess Ruth",
    role: "Church Coordinator"
  },
  {
    id: 3,
    content: "I got my study visa to Canada through their guidance. They are honest and extremely helpful with documentation.",
    author: "Chidi Nnamdi",
    role: "Student"
  }
];
