export const CONSTRUCTION_STAGES = [
  {
    id: 'foundation',
    label: 'Foundation',
    step: '01',
    progress: 0.25,
    summary: 'Deep excavation, PCC bed, reinforced raft slab & anchor grid',
  },
  {
    id: 'structure',
    label: 'Structure',
    step: '02',
    progress: 0.55,
    summary: 'IS-456 RCC columns, beams, shear walls & floor-by-floor decking',
  },
  {
    id: 'elevation',
    label: 'Elevation',
    step: '03',
    progress: 0.82,
    summary: 'Curtain glazing, architectural cladding, MEP & facade finishing',
  },
  {
    id: 'complete',
    label: 'Complete',
    step: '04',
    progress: 1.0,
    summary: 'Rooftop crane handover, structural QA & turnkey commissioning',
  },
];

export const CORE_SERVICES = [
  {
    id: 'industrial',
    title: 'Industrial Construction',
    shortTitle: 'Industrial',
    tagline: 'Factories, PEB & Heavy Facilities',
    description:
      'High-load pre-engineered buildings (PEB), steel-truss manufacturing bays, logistics warehouses, and industrial utility blocks built for continuous heavy operations.',
    highlights: [
      'Wide-span steel truss & crane-girder bays',
      'High-tolerance industrial tremix flooring',
      'Process silos, utility trenches & ETP civil works',
    ],
    specBadge: 'PEB & Heavy Steel',
    metric: 'Up to 45m Clear Span',
  },
  {
    id: 'residential',
    title: 'Residential Construction',
    shortTitle: 'Residential',
    tagline: 'Modern Housing & Turnkey Apartments',
    description:
      'Multi-story residential complexes, earthquake-resistant RCC framed housing, landscaped podiums, and turnkey apartment developments with refined finishes.',
    highlights: [
      'Seismic Zone-compliant RCC structural frames',
      'Cantilevered balconies & daylight-optimized layouts',
      'End-to-end civil, MEP & interior finishing',
    ],
    specBadge: 'Turnkey Housing',
    metric: 'IS-1893 Seismic Safe',
  },
  {
    id: 'building',
    title: 'Building Construction',
    shortTitle: 'Commercial',
    tagline: 'Commercial Towers & Institutional Hubs',
    description:
      'Grade-A commercial complexes, corporate campuses, and multi-story RCC & composite steel structures engineered for architectural clarity and long-term durability.',
    highlights: [
      'Multi-story RCC & composite structural framing',
      'Double-glazed curtain walls & energy-efficient envelopes',
      'Tower-crane & formwork-accelerated floor cycles',
    ],
    specBadge: 'Multi-Story RCC',
    metric: '14-Day Slab Cycle',
  },
  {
    id: 'machine',
    title: 'Machine Foundation',
    shortTitle: 'Machine Base',
    tagline: 'Precision Vibration-Isolated Foundations',
    description:
      'Cutaway-engineered deep reinforced concrete blocks, vibration-damping isolation pads, and high-precision anchor bolt templates for CNCs, presses, turbines, and compressors.',
    highlights: [
      'Dynamic vibration-isolation & elastomer pads',
      'Laser-leveled anchor bolt pockets & epoxy grouting',
      'High-grade M35–M50 mass concrete pours',
    ],
    specBadge: 'IS-2974 Dynamic',
    metric: '±0.5mm Anchor Precision',
  },
];

export const TRUST_PILLARS = [
  {
    id: 'quality',
    title: 'Quality Construction',
    description:
      'Strict IS-code structural standards, cube-crushing & rebar material testing, and multi-stage QA checklists on every pour.',
    code: 'QA / IS-456',
  },
  {
    id: 'timely',
    title: 'Timely Delivery',
    description:
      'Milestone-driven project scheduling, bar-chart tracking, and synchronized material procurement for zero-delay handover.',
    code: 'ON-TIME',
  },
  {
    id: 'team',
    title: 'Professional Team',
    description:
      'Seasoned structural engineers, project managers, architects, and dedicated site supervisors overseeing every shift.',
    code: 'EXPERTS',
  },
  {
    id: 'cost',
    title: 'Cost Effective Solutions',
    description:
      'Value-engineered structural designs, zero-waste formwork planning, and 100% transparent BOQ pricing with no hidden extras.',
    code: 'BOQ VALUE',
  },
];

export const FEATURED_PROJECTS = [
  {
    id: 'proj-industrial',
    serviceId: 'industrial',
    name: 'Apex Precision Manufacturing Bay',
    location: 'Industrial Corridor, Phase II',
    area: '85,000 sq.ft',
    duration: '9 Months',
    scope: 'PEB Steel Truss, 20T EOT Crane Beams & Tremix Slab',
  },
  {
    id: 'proj-residential',
    serviceId: 'residential',
    name: 'Verdant Heights Residency',
    location: 'Greenfield Urban Sector',
    area: '1,20,000 sq.ft',
    duration: '16 Months',
    scope: 'G+8 Twin RCC Towers, Podium Garden & Turnkey Fit-out',
  },
  {
    id: 'proj-building',
    serviceId: 'building',
    name: 'Meridian Commercial Plaza',
    location: 'Central Business District',
    area: '64,000 sq.ft',
    duration: '12 Months',
    scope: 'G+6 Composite Structure, Curtain Glazing & Basement Parking',
  },
  {
    id: 'proj-machine',
    serviceId: 'machine',
    name: 'Heavy Stamping Press Foundation',
    location: 'Auto Component Plant',
    area: 'M45 Mass Block (4.2m Deep)',
    duration: '6 Weeks',
    scope: 'Dynamic Vibration Isolation Pad & 36-Bolt Anchor Grid',
  },
];
