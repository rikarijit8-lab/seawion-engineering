export const CONSTRUCTION_STAGES = [
  {
    id: 'foundation',
    label: '01 Foundation',
    shortLabel: 'Foundation',
    progress: 0.24,
    summary: 'Deep excavation, reinforced concrete footing, steel rebar cages & anchor bolts',
  },
  {
    id: 'structure',
    label: '02 Steel Frame',
    shortLabel: 'Steel Frame',
    progress: 0.54,
    summary: 'Structural steel I-beams & RCC columns snapping into place with active welding',
  },
  {
    id: 'elevation',
    label: '03 Glass Facade',
    shortLabel: 'Glass Facade',
    progress: 0.80,
    summary: 'Reflective emerald glass curtain walls & warm architectural LED strips',
  },
  {
    id: 'complete',
    label: '04 Full Elevation',
    shortLabel: 'Full Elevation',
    progress: 1.0,
    summary: 'Rotating lattice tower crane hoisting beams & landscaped podium completion',
  },
];

export const CORE_SERVICES = [
  {
    id: 'industrial',
    title: 'Industrial Construction',
    shortTitle: 'Industrial',
    tagline: 'PEB Logistics Hubs, Overhead Cranes & Solar Roofs',
    description:
      'Heavy steel-truss manufacturing plants, PEB logistics hubs with overhead gantry cranes, loading bays, cylindrical process silos, and solar-paneled roofs.',
    tags: ['IS-800 Steel', 'Heavy Load Bearing', 'PEB & Gantry'],
    metric: 'Up to 45m Clear Span',
    featured: true,
  },
  {
    id: 'residential',
    title: 'Residential Construction',
    shortTitle: 'Residential',
    tagline: 'Biophilic Multi-Tower Living & Turnkey Execution',
    description:
      'Luxury biophilic multi-tower residential complexes featuring cantilevered glass balconies, warm apartment lighting, landscaped podiums, and rooftop infinity decks.',
    tags: ['IS-1893 Seismic', 'Turnkey Execution', 'Biophilic Podium'],
    metric: 'Turnkey G+12 Ready',
    featured: false,
  },
  {
    id: 'building',
    title: 'Building Construction',
    shortTitle: 'Commercial',
    tagline: 'Iconic Corporate Skyscrapers & Composite Towers',
    description:
      'High-rise corporate glass-and-steel skyscrapers engineered with composite framing, reflective emerald curtain facades, and tower-crane accelerated floor cycles.',
    tags: ['IS-456 / IS-800', 'Curtain Glazing', 'Fast-Track RCC'],
    metric: '14-Day Slab Cycle',
    featured: false,
  },
  {
    id: 'machine',
    title: 'Machine Foundation',
    shortTitle: 'Machine Base',
    tagline: 'Vibration-Isolated Inertia Blocks & Anchor Grids',
    description:
      'Cutaway-engineered deep concrete inertia blocks, steel reinforcement mesh, elastomeric vibration isolation, and laser-leveled anchor bolts for heavy turbines & presses.',
    tags: ['IS-2974 Dynamic', 'Zero-Vibration', 'M45 Mass Pour'],
    metric: '±0.5mm Anchor Precision',
    featured: true,
  },
];

export const ENGINEERING_METRICS = [
  { id: 'projects', value: 65, suffix: '+', label: 'Structures Delivered' },
  { id: 'sqft', value: 1.4, decimals: 1, suffix: 'M+', label: 'Sq.Ft Engineered' },
  { id: 'qa', value: 100, suffix: '%', label: 'IS-Code Lab Verified' },
  { id: 'ontime', value: 98, suffix: '%', label: 'On-Schedule Handover' },
];

export const TRUST_PILLARS = [
  {
    id: 'quality',
    title: 'Quality Construction',
    description:
      'Strict IS-456 & IS-800 structural standards, cube-crushing & NDT material testing, and zero-compromise QA checkpoints.',
    code: 'QA / IS-456',
  },
  {
    id: 'timely',
    title: 'Timely Delivery',
    description:
      'Critical-path scheduling, parallel formwork cycles, and milestone-driven procurement for predictable on-time handover.',
    code: 'ON-TIME',
  },
  {
    id: 'team',
    title: 'Professional Team',
    description:
      'Senior structural engineers, project directors, architects, and dedicated site supervisors commanding every shift.',
    code: 'EXPERTS',
  },
  {
    id: 'cost',
    title: 'Cost Effective Solutions',
    description:
      'Value-engineered structural framing, optimized reinforcement detailing, and 100% transparent BOQ pricing.',
    code: 'BOQ VALUE',
  },
];

export const FEATURED_PROJECTS = [
  {
    id: 'proj-industrial',
    serviceId: 'industrial',
    name: 'Apex Precision PEB & Logistics Hub',
    location: 'Industrial Corridor, Phase II',
    area: '95,000 sq.ft',
    duration: '9 Months',
    scope: 'PEB Steel Truss, 25T Gantry Crane, Loading Bays & Solar Roof',
  },
  {
    id: 'proj-residential',
    serviceId: 'residential',
    name: 'Verdant Biophilic Twin Towers',
    location: 'Greenfield Urban Sector',
    area: '1,40,000 sq.ft',
    duration: '16 Months',
    scope: 'Cantilevered Glass Balconies, Landscaped Podium & Infinity Deck',
  },
  {
    id: 'proj-building',
    serviceId: 'building',
    name: 'Meridian Corporate Glass Tower',
    location: 'Central Business District',
    area: '82,000 sq.ft',
    duration: '13 Months',
    scope: 'High-Rise Composite Steel Frame & Reflective Emerald Curtain Wall',
  },
  {
    id: 'proj-machine',
    serviceId: 'machine',
    name: '2000T Stamping Press Inertia Base',
    location: 'Auto Component Plant',
    area: 'M45 Block (4.5m Deep)',
    duration: '6 Weeks',
    scope: 'Elastomer Vibration Isolation, Rebar Mesh & 36-Bolt Anchor Grid',
  },
];
