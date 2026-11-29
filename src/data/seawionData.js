export const HERO_MEDIA = {
  videoSrc: './videos/hero-timelapse.mp4',
  hudLabel: 'INTERACTIVE 3D ARCHITECTURAL VIEW',
};

export const CORE_SERVICES = [
  {
    id: 'industrial',
    step: '01',
    title: 'Industrial Construction',
    shortTitle: 'Industrial',
    tagline: 'PEB & Logistics Hubs',
    description:
      'High-load pre-engineered buildings (PEB), wide-span steel-truss manufacturing bays, overhead gantry crane girders, and industrial tremix flooring built for continuous heavy operations.',
    points: [
      'IS-800 Steel Standards',
      'Up to 45m Clear Span',
      'PEB & Logistics Hubs',
    ],
    videoSrc: './videos/industrial.mp4',
    fallbackType: 'hero-video',
  },
  {
    id: 'residential',
    step: '02',
    title: 'Residential Construction',
    shortTitle: 'Residential',
    tagline: 'Modern Apartment Complexes',
    description:
      'Multi-story residential developments, earthquake-resistant RCC framed housing, landscaped podiums, and turnkey apartment execution with refined architectural finishes.',
    points: [
      'Turnkey G+12 Ready',
      'Modern Apartment Complexes',
      'Seismic-Compliant RCC',
    ],
    videoSrc: './videos/residential.mp4',
    fallbackType: 'hero-video',
  },
  {
    id: 'building',
    step: '03',
    title: 'Building Construction',
    shortTitle: 'Building',
    tagline: 'Corporate Glass & RCC Towers',
    description:
      'Grade-A commercial complexes, institutional campuses, and composite RCC-steel towers engineered with curtain glazing and accelerated 14-day slab cycles.',
    points: [
      '14-Day Slab Cycle',
      'Corporate Glass & RCC Towers',
      'Turnkey Execution',
    ],
    videoSrc: './videos/building.mp4',
    fallbackType: 'hero-video', // Seamless full-bleed hero-timelapse fallback until building.mp4 is added
  },
  {
    id: 'machine',
    step: '04',
    title: 'Machine Foundation',
    shortTitle: 'Machine Foundation',
    tagline: 'Vibration-Isolated Inertia Blocks',
    description:
      'Deep reinforced concrete inertia blocks, elastomeric vibration-isolation pads, M45 mass pours, and laser-leveled anchor bolt grids for heavy industrial machinery.',
    points: [
      'M45 Mass Concrete',
      'Vibration-Isolated Inertia Blocks',
      'Precision Anchor Bolt Grids',
    ],
    videoSrc: './videos/machine-foundation.mp4',
    fallbackType: 'machine-cutaway', // Seamless full-bleed architectural cutaway fallback until machine-foundation.mp4 is added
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
