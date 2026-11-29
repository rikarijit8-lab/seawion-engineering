export const HERO_MEDIA = {
  videoSrc: './videos/hero-timelapse.mp4',
  hudLabel: 'INTERACTIVE 3D ARCHITECTURAL VIEW',
};

export const CORE_SERVICES = [
  {
    id: 'industrial',
    title: 'Industrial Construction',
    shortTitle: 'Industrial',
    tagline: 'PEB Facilities, Steel Trusses & Logistics Hubs',
    description:
      'High-load pre-engineered buildings (PEB), wide-span steel-truss manufacturing bays, overhead gantry crane girders, industrial tremix flooring, and utility infrastructure.',
    specs: ['IS-800 Steel Standards', 'Heavy Structural Load', 'Turnkey Civil Execution'],
    metric: 'Up to 45m Clear Span',
    videoSrc: './videos/industrial.mp4',
    fallbackMode: 'blueprint',
  },
  {
    id: 'residential',
    title: 'Residential Construction',
    shortTitle: 'Residential',
    tagline: 'Modern Apartment Complexes & Turnkey Housing',
    description:
      'Seismic-compliant multi-story residential towers, cantilevered glass balconies, landscaped podiums, and refined turnkey interior & MEP execution.',
    specs: ['IS-1893 Seismic Safe', 'Turnkey Civil Execution', 'Architectural Finishing'],
    metric: 'Turnkey G+12 Ready',
    videoSrc: './videos/residential.mp4',
    fallbackMode: 'blueprint',
  },
  {
    id: 'building',
    title: 'Building Construction',
    shortTitle: 'Building',
    tagline: 'Corporate Complexes & Multi-Story RCC Structures',
    description:
      'Grade-A commercial buildings, institutional campuses, and composite RCC-steel structures engineered with curtain glazing and accelerated 14-day slab cycles.',
    specs: ['IS-456 / IS-800 Standards', 'Composite RCC & Steel', 'Fast-Track Formwork'],
    metric: '14-Day Slab Cycle',
    videoSrc: './videos/building.mp4', // Auto-activates when dropped into public/videos/
    fallbackMode: 'building-render',
  },
  {
    id: 'machine',
    title: 'Machine Foundation',
    shortTitle: 'Machine Base',
    tagline: 'Vibration-Isolated Inertia Blocks & Anchor Grids',
    description:
      'Deep reinforced concrete inertia blocks, elastomeric vibration-isolation pads, M45 mass pours, and laser-leveled anchor bolt pockets for CNCs, presses, and turbines.',
    specs: ['IS-2974 Dynamic Design', 'Vibration-Isolated Foundations', '±0.5mm Anchor Precision'],
    metric: 'M45 Mass Concrete',
    videoSrc: './videos/machine-foundation.mp4', // Auto-activates when dropped into public/videos/
    fallbackMode: 'machine-cutaway',
  },
];

export const TRUST_PILLARS = [
  {
    id: 'quality',
    title: 'Quality Construction',
    description:
      'Strict IS-456 & IS-800 structural standards, cube-crushing & rebar lab testing, and multi-stage QA sign-offs.',
    code: 'IS-456 / QA',
  },
  {
    id: 'timely',
    title: 'Timely Delivery',
    description:
      'Milestone-driven project scheduling, parallel formwork planning, and zero-delay material procurement.',
    code: 'ON-SCHEDULE',
  },
  {
    id: 'team',
    title: 'Professional Team',
    description:
      'Experienced civil engineers, structural designers, architects, and dedicated site supervisors.',
    code: 'EXPERT CREW',
  },
  {
    id: 'cost',
    title: 'Cost Effective Solutions',
    description:
      'Value-engineered structural detailing and 100% transparent BOQ pricing with zero hidden extras.',
    code: 'TRANSPARENT BOQ',
  },
];
