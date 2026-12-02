export type Sector =
  | 'Healthcare'
  | 'Education'
  | 'Government'
  | 'Infrastructure'
  | 'Industrial & Banking'
  | 'Residential';

export interface ProjectWork {
  id: number;
  code: string;
  title: string;
  sector: Sector;
  scale: string;
  scaleNumeric?: number;
  unit?: string;
  location: string;
  scopeNote: string;
  image: string;
}

export interface ClientRecord {
  id: string;
  name: string;
  category: 'Research & Banking' | 'Cooperative Housing Society' | 'Residential Villa';
  address: string;
  microMarket: string;
  region: 'Mumbai' | 'Navi Mumbai';
  pinCode: string;
  mapCoords: { x: number; y: number }; // percentage on regional vector map
}

export interface RegionalHub {
  id: string;
  city: string;
  highlight: string;
  projectsCount: string;
  mapCoords: { x: number; y: number };
}

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  category: 'Institutional & RCC' | 'Industrial Steel' | 'Mumbai & Navi Mumbai CHS' | 'Residential Craft';
  caption: string;
}

export const COMPANY_INFO = {
  name: 'Sairaj Enterprises',
  tagline: 'Building a Legacy',
  founder: 'Er. Rajendra B Borse',
  email: 'enterprisessairaj72@gmail.com',
  phoneDisplay: '+91 73856 34097',
  phoneRaw: '7385634097',
  whatsappNumber: '917385634097',
  experienceYears: '25+',
  landmarkCount: 20,
  documentedSqFt: '3,96,000+',
  documentedRoadsKm: '25.5+',
  documentedWallsKm: '3.9',
};

export const LANDMARK_WORKS: ProjectWork[] = [
  {
    id: 1,
    code: 'SE-01',
    title: 'Hire Medical College Nurses Hostel Buildings – 2 Nos',
    sector: 'Healthcare',
    scale: '90,000 sq. ft',
    scaleNumeric: 90000,
    unit: 'sq. ft',
    location: 'Medical Campus',
    scopeNote: 'Twin multi-storey institutional hostel blocks executed with full RCC framing, residential quarters, utilities, and campus finishes.',
    image: '/assets/projects/institutional-rcc.jpg',
  },
  {
    id: 2,
    code: 'SE-02',
    title: 'MHADA – Building Construction',
    sector: 'Government',
    scale: '70,000 sq. ft',
    scaleNumeric: 70000,
    unit: 'sq. ft',
    location: 'Maharashtra Housing Board',
    scopeNote: 'Large-scale public housing construction meeting strict Maharashtra Housing and Area Development Authority structural standards.',
    image: '/assets/projects/highrise-elevation.jpg',
  },
  {
    id: 3,
    code: 'SE-03',
    title: 'Administrative Building of Forest Department (Van-Bhavan)',
    sector: 'Government',
    scale: '80,000 sq. ft',
    scaleNumeric: 80000,
    unit: 'sq. ft',
    location: 'State Forest Dept.',
    scopeNote: 'Landmark civic administrative headquarters engineered for institutional durability, civic reception halls, and departmental offices.',
    image: '/assets/projects/institutional-campus.jpg',
  },
  {
    id: 4,
    code: 'SE-04',
    title: 'Residential Apartments',
    sector: 'Residential',
    scale: '27,000 sq. ft',
    scaleNumeric: 27000,
    unit: 'sq. ft',
    location: 'Urban Residential Zone',
    scopeNote: 'Multi-family residential apartment block featuring precision brickwork, weatherproof plastering, and turnkey elevation finishing.',
    image: '/assets/projects/chs-tower-1.jpg',
  },
  {
    id: 5,
    code: 'SE-05',
    title: 'Construction of Gramin Hospital',
    sector: 'Healthcare',
    scale: '45,000 sq. ft',
    scaleNumeric: 45000,
    unit: 'sq. ft',
    location: 'Regional Healthcare Grid',
    scopeNote: 'Public rural hospital complex designed for sterile clinical workflows, patient wards, OPD blocks, and emergency access.',
    image: '/assets/projects/scaffolding-commercial.jpg',
  },
  {
    id: 6,
    code: 'SE-06',
    title: 'Construction of Hasti Bank Main Building',
    sector: 'Industrial & Banking',
    scale: '25,000 sq. ft',
    scaleNumeric: 25000,
    unit: 'sq. ft',
    location: 'Banking Headquarters',
    scopeNote: 'Reinforced banking headquarters engineered with high-security vault zones, customer halls, and modern commercial facade.',
    image: '/assets/projects/commercial-complex.jpg',
  },
  {
    id: 7,
    code: 'SE-07',
    title: 'Construction of Civil Hospital – Left Wing',
    sector: 'Healthcare',
    scale: '32,000 sq. ft',
    scaleNumeric: 32000,
    unit: 'sq. ft',
    location: 'District Civil Hospital',
    scopeNote: 'Major structural wing expansion delivered under active hospital campus conditions with zero disruption to critical care operations.',
    image: '/assets/projects/institutional-rcc.jpg',
  },
  {
    id: 8,
    code: 'SE-08',
    title: 'Bituminous Road',
    sector: 'Infrastructure',
    scale: '3.5 km long',
    scaleNumeric: 3.5,
    unit: 'km',
    location: 'Regional Corridor',
    scopeNote: 'Heavy-duty bituminous road carriageway engineered for multi-axle loads, camber drainage, and long-term surface integrity.',
    image: '/assets/projects/industrial-shed-sunset.jpg',
  },
  {
    id: 9,
    code: 'SE-09',
    title: 'W.B. & Bituminous Road',
    sector: 'Infrastructure',
    scale: 'Civil Infra',
    location: 'Public Works Corridor',
    scopeNote: 'Water Bound Macadam (WBM) sub-base stabilization and multi-layer bituminous surfacing for all-weather rural & semi-urban connectivity.',
    image: '/assets/projects/industrial-shed-sunset.jpg',
  },
  {
    id: 10,
    code: 'SE-10',
    title: 'Concrete Road at Campus of Mahatma Gandhi Antarrashtriya Hindi Vishwavidyalaya',
    sector: 'Education',
    scale: '22 km',
    scaleNumeric: 22,
    unit: 'km',
    location: 'Wardha, Maharashtra',
    scopeNote: '22-kilometre rigid pavement concrete road network spanning the entire central university campus with kerbside storm drainage.',
    image: '/assets/projects/institutional-campus.jpg',
  },
  {
    id: 11,
    code: 'SE-11',
    title: 'Administrative Building at Mahatma Gandhi Antarrashtriya Hindi Vishwavidyalaya',
    sector: 'Education',
    scale: 'Institutional',
    location: 'Wardha, Maharashtra',
    scopeNote: 'Central university governance & administrative complex executed with high-grade RCC framing and academic civic architecture.',
    image: '/assets/projects/institutional-rcc.jpg',
  },
  {
    id: 12,
    code: 'SE-12',
    title: "Construction of Boys' Hostel & Girls' Hostel at Mahatma Gandhi Antarrashtriya Hindi Vishwavidyalaya",
    sector: 'Education',
    scale: 'Dual Hostels',
    location: 'Wardha, Maharashtra',
    scopeNote: 'Dedicated residential student hostel complexes engineered for high-occupancy campus life, ventilation, and structural longevity.',
    image: '/assets/projects/chs-courtyard.jpg',
  },
  {
    id: 13,
    code: 'SE-13',
    title: 'Construction of School Building at Nagan-Dam Rehabilitation',
    sector: 'Education',
    scale: 'Civic Rehab',
    location: 'Nagan-Dam Zone',
    scopeNote: 'Community rehabilitation school campus constructed to restore educational infrastructure for project-affected families.',
    image: '/assets/projects/scaffolding-commercial.jpg',
  },
  {
    id: 14,
    code: 'SE-14',
    title: 'Construction of Mechanical Shed for Nagan-Dam',
    sector: 'Infrastructure',
    scale: 'Heavy Civil',
    location: 'Nagan-Dam Zone',
    scopeNote: 'Structural steel mechanical workshop and equipment bay supporting dam maintenance and heavy machinery operations.',
    image: '/assets/projects/industrial-steel-truss.jpg',
  },
  {
    id: 15,
    code: 'SE-15',
    title: 'Construction of Low Level Bridge',
    sector: 'Infrastructure',
    scale: 'River Crossing',
    location: 'Hydraulic Works',
    scopeNote: 'Submersible RCC low-level causeway bridge designed to withstand monsoon hydraulic forces and maintain vital transport links.',
    image: '/assets/projects/industrial-shed-sunset.jpg',
  },
  {
    id: 16,
    code: 'SE-16',
    title: 'Construction of Industrial Shed-Building for Bramha-Cotfed Pvt. Ltd.',
    sector: 'Industrial & Banking',
    scale: 'Industrial PEB',
    location: 'Industrial Estate',
    scopeNote: 'Wide-span structural steel truss industrial shed and ancillary processing building engineered for high-volume manufacturing.',
    image: '/assets/projects/industrial-steel-truss.jpg',
  },
  {
    id: 17,
    code: 'SE-17',
    title: 'Construction of Residential Apartment Building at Ozar, Nashik',
    sector: 'Residential',
    scale: '27,000 sq. ft',
    scaleNumeric: 27000,
    unit: 'sq. ft',
    location: 'Ozar, Nashik',
    scopeNote: 'Turnkey 27,000 sq. ft residential apartment complex featuring contemporary elevations, seismic-compliant RCC frame, and modern finishes.',
    image: '/assets/projects/residential-rcc.jpg',
  },
  {
    id: 18,
    code: 'SE-18',
    title: 'Construction of Rainwater Filtration Tank at Vipassana Kendra',
    sector: 'Government',
    scale: 'Water Infra',
    location: 'Igatpuri, Nashik',
    scopeNote: 'Precision waterproofed RCC rainwater harvesting and multi-stage filtration reservoir serving the global meditation campus.',
    image: '/assets/projects/before-duplex-2.jpg',
  },
  {
    id: 19,
    code: 'SE-19',
    title: 'Construction of Retaining Wall at Vipassana Kendra',
    sector: 'Infrastructure',
    scale: '900 m long',
    scaleNumeric: 900,
    unit: 'm',
    location: 'Igatpuri, Nashik',
    scopeNote: '900-metre engineered stone and RCC hill-slope retaining wall stabilizing steep Sahyadri terrain against monsoon erosion.',
    image: '/assets/projects/facade-painting.jpg',
  },
  {
    id: 20,
    code: 'SE-20',
    title: 'Compound Wall at Navodaya Vidyalaya',
    sector: 'Education',
    scale: '3 km × 1.50 m',
    scaleNumeric: 3,
    unit: 'km',
    location: 'JNV Campus',
    scopeNote: '3-kilometre perimeter security compound wall (1.50 m height) with structural pillars and expansion joints enclosing the school campus.',
    image: '/assets/projects/after-villa-1.jpg',
  },
];

export const SATISFIED_CLIENTS: ClientRecord[] = [
  {
    id: 'tifr',
    name: 'Tata Institute of Fundamental Research (TIFR)',
    category: 'Research & Banking',
    address: 'Panini & Parashara Building, Homi Bhabha Road, Navy Nagar, Colaba, Mumbai-400005',
    microMarket: 'Colaba, South Mumbai',
    region: 'Mumbai',
    pinCode: '400005',
    mapCoords: { x: 24, y: 82 },
  },
  {
    id: 'mscb',
    name: 'The Maharashtra State Co-Op. Bank Ltd.',
    category: 'Research & Banking',
    address: 'Plot No. 177B, D.K. Sandu Marg, Chembur, Mumbai-400071',
    microMarket: 'Chembur, Mumbai',
    region: 'Mumbai',
    pinCode: '400071',
    mapCoords: { x: 40, y: 54 },
  },
  {
    id: 'btra',
    name: 'The Bombay Textile Research Association (BTRA)',
    category: 'Research & Banking',
    address: 'Near R-City Mall, Ghatkopar West, Mumbai-400086',
    microMarket: 'Ghatkopar West, Mumbai',
    region: 'Mumbai',
    pinCode: '400086',
    mapCoords: { x: 41, y: 40 },
  },
  {
    id: 'blue-bird',
    name: 'Blue Bird CHS',
    category: 'Cooperative Housing Society',
    address: 'Opposite Rizvi College, Bandra West, Mumbai-400050',
    microMarket: 'Bandra West, Mumbai',
    region: 'Mumbai',
    pinCode: '400050',
    mapCoords: { x: 25, y: 53 },
  },
  {
    id: 'padmavati',
    name: 'Padmavati CHS Ltd.',
    category: 'Cooperative Housing Society',
    address: 'T.H. Kataria Road, Matunga West, Mumbai-400016',
    microMarket: 'Matunga West, Mumbai',
    region: 'Mumbai',
    pinCode: '400016',
    mapCoords: { x: 27, y: 63 },
  },
  {
    id: 'anasuya',
    name: 'Anasuya CHS Ltd.',
    category: 'Cooperative Housing Society',
    address: 'Vaithara Nagar, Nahur Village Road, Mulund West-400080',
    microMarket: 'Mulund West, Mumbai',
    region: 'Mumbai',
    pinCode: '400080',
    mapCoords: { x: 47, y: 26 },
  },
  {
    id: 'muskan-villa',
    name: 'Muskan Villa',
    category: 'Residential Villa',
    address: 'Plot No. 35, Sector-12, Vashi, Navi Mumbai-400705',
    microMarket: 'Sector-12, Vashi',
    region: 'Navi Mumbai',
    pinCode: '400705',
    mapCoords: { x: 63, y: 51 },
  },
  {
    id: 'midland',
    name: 'Midland CHS Ltd.',
    category: 'Cooperative Housing Society',
    address: 'Plot No. 17, Sector-09, Vashi, Navi Mumbai-400703',
    microMarket: 'Sector-09, Vashi',
    region: 'Navi Mumbai',
    pinCode: '400703',
    mapCoords: { x: 66, y: 57 },
  },
  {
    id: 'vighanahar',
    name: 'Vighanahar CHS Ltd.',
    category: 'Cooperative Housing Society',
    address: 'Plot No. D-61, Sector-09, Diva Gaon, Airoli, Navi Mumbai-400708',
    microMarket: 'Airoli, Navi Mumbai',
    region: 'Navi Mumbai',
    pinCode: '400708',
    mapCoords: { x: 62, y: 31 },
  },
  {
    id: 'shiv-arpan',
    name: 'Shiv Arpan CHS Ltd.',
    category: 'Cooperative Housing Society',
    address: 'Plot No. 15, Sector-5, Ghansoli, Navi Mumbai-400701',
    microMarket: 'Ghansoli, Navi Mumbai',
    region: 'Navi Mumbai',
    pinCode: '400701',
    mapCoords: { x: 64, y: 41 },
  },
  {
    id: 'indradev',
    name: 'Indradev CHS Ltd.',
    category: 'Cooperative Housing Society',
    address: 'Plot No. 29, Sector-12, Kamothe, Navi Mumbai, Panvel-410209',
    microMarket: 'Kamothe, Panvel',
    region: 'Navi Mumbai',
    pinCode: '410209',
    mapCoords: { x: 80, y: 69 },
  },
  {
    id: 'maple-carniva',
    name: 'Maple Carniva',
    category: 'Cooperative Housing Society',
    address: 'Plot No. 30, Sector-17, Kharkopar, Ulwe, Navi Mumbai-410206',
    microMarket: 'Ulwe, Navi Mumbai',
    region: 'Navi Mumbai',
    pinCode: '410206',
    mapCoords: { x: 69, y: 79 },
  },
];

export const REGIONAL_HUBS: RegionalHub[] = [
  {
    id: 'mmr',
    city: 'Mumbai & Navi Mumbai',
    highlight: 'TIFR Colaba, MSC Bank Chembur, BTRA Ghatkopar & 9+ CHS Landmarks',
    projectsCount: '12+ Clients',
    mapCoords: { x: 18, y: 62 },
  },
  {
    id: 'igatpuri',
    city: 'Igatpuri',
    highlight: '900 m Retaining Wall & Rainwater Filtration Tank at Vipassana Kendra',
    projectsCount: '2 Major Works',
    mapCoords: { x: 32, y: 48 },
  },
  {
    id: 'nashik',
    city: 'Ozar, Nashik',
    highlight: '27,000 sq. ft Residential Apartment Building & Civil Works',
    projectsCount: '27,000+ sq. ft',
    mapCoords: { x: 40, y: 36 },
  },
  {
    id: 'wardha',
    city: 'Wardha',
    highlight: '22 km Concrete Road, Admin Building & Dual Hostels at MGAHV University',
    projectsCount: '4 Campus Works',
    mapCoords: { x: 82, y: 34 },
  },
];

export const BEFORE_AFTER_PAIRS = [
  {
    id: 'villa-transformation',
    title: 'Independent Residence — Structural Shell to Turnkey Handover',
    location: 'Maharashtra Residential Execution',
    beforeLabel: 'Stage 01 · Raw Masonry & RCC Frame',
    afterLabel: 'Stage 04 · Finished Elevation & Weathercoat',
    beforeImg: '/assets/projects/before-villa-1.jpg',
    afterImg: '/assets/projects/after-villa-1.jpg',
    specs: ['Load-Bearing & RCC Column Grid', 'Double-Coat Sand-Faced Plaster', 'Exterior Weather-Shield Emulsion'],
  },
  {
    id: 'duplex-transformation',
    title: 'Contemporary Duplex — Grey Shell to Architectural Facade',
    location: 'Turnkey Villa Delivery',
    beforeLabel: 'Stage 02 · Plastered RCC Envelope',
    afterLabel: 'Stage 04 · Cladding, Glass & Lighting',
    beforeImg: '/assets/projects/before-duplex-2.jpg',
    afterImg: '/assets/projects/after-duplex-2.jpg',
    specs: ['Cantilevered Slab Formwork', 'Stone Cladding & MS Balustrades', 'Architectural Glazing & Site Paving'],
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'g1',
    src: '/assets/projects/institutional-rcc.jpg',
    title: 'Multi-Storey Institutional RCC Structure',
    category: 'Institutional & RCC',
    caption: 'Heavy RCC column-beam framework executed for large-footprint educational and medical facilities.',
  },
  {
    id: 'g2',
    src: '/assets/projects/industrial-shed-sunset.jpg',
    title: 'Industrial Steel Shed — Dusk Site Panorama',
    category: 'Industrial Steel',
    caption: 'Wide-span structural steel bay erected for industrial & dam mechanical facilities.',
  },
  {
    id: 'g3',
    src: '/assets/projects/industrial-steel-truss.jpg',
    title: 'Clear-Span Truss & Purlin Erection',
    category: 'Industrial Steel',
    caption: 'Precision steel truss assembly and wall-cladding framing for Bramha-Cotfed Pvt. Ltd.',
  },
  {
    id: 'g4',
    src: '/assets/projects/highrise-elevation.jpg',
    title: 'High-Rise Residential Tower Elevation',
    category: 'Mumbai & Navi Mumbai CHS',
    caption: 'Completed multi-wing residential tower facade delivered with full structural compliance.',
  },
  {
    id: 'g5',
    src: '/assets/projects/highrise-chs-entrance.jpg',
    title: 'Cooperative Housing Society Tower & Gatehouse',
    category: 'Mumbai & Navi Mumbai CHS',
    caption: 'Turnkey high-rise residential complex and monumental society entrance portal.',
  },
  {
    id: 'g6',
    src: '/assets/projects/institutional-campus.jpg',
    title: 'Institutional Campus Building & Grounds',
    category: 'Institutional & RCC',
    caption: 'Completed institutional building block surrounded by landscaped campus grounds.',
  },
  {
    id: 'g7',
    src: '/assets/projects/chs-tower-1.jpg',
    title: 'Urban Residential CHS Facade',
    category: 'Mumbai & Navi Mumbai CHS',
    caption: 'Multi-storey cooperative housing tower in Mumbai / Navi Mumbai metropolitan belt.',
  },
  {
    id: 'g8',
    src: '/assets/projects/chs-courtyard.jpg',
    title: 'Landscaped Society Campus & Driveway',
    category: 'Mumbai & Navi Mumbai CHS',
    caption: 'Completed housing society courtyard, internal concrete driveways, and facade restoration.',
  },
  {
    id: 'g9',
    src: '/assets/projects/scaffolding-commercial.jpg',
    title: 'Active Commercial & Institutional Scaffolding',
    category: 'Institutional & RCC',
    caption: 'Multi-tier structural scaffolding during facade and masonry execution.',
  },
  {
    id: 'g10',
    src: '/assets/projects/residential-rcc.jpg',
    title: 'Duplex Structural RCC & Cantilever Work',
    category: 'Residential Craft',
    caption: 'Precision shuttering and smooth plaster work on private residential builds.',
  },
  {
    id: 'g11',
    src: '/assets/projects/completed-townhouse.jpg',
    title: 'Finished Modern Townhouse Elevation',
    category: 'Residential Craft',
    caption: 'Completed multi-level residential elevation with glass balconies and custom stonework.',
  },
  {
    id: 'g12',
    src: '/assets/projects/commercial-complex.jpg',
    title: 'Commercial & Retail Arcade Building',
    category: 'Mumbai & Navi Mumbai CHS',
    caption: 'Mixed-use commercial ground frontage and residential upper floors.',
  },
];
