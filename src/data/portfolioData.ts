export type ProjectDiscipline =
  | 'Residential'
  | 'Commercial'
  | 'Institutional'
  | 'Restoration';

export interface ProjectSpec {
  label: string;
  value: string;
}

export interface ArchitecturalProject {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  discipline: ProjectDiscipline;
  location: string;
  year: string;
  areaSqFt: string;
  role: string;
  imageSrc?: string;
  imageAlt: string;
  summary: string;
  narrative: string;
  keyFeatures: string[];
  specifications: ProjectSpec[];
  blueprintVariant: 'cantilever' | 'tower' | 'pavilion' | 'foundry' | 'interior' | 'oculus';
  materials: string[];
}

export interface SoftwareSkill {
  id: string;
  name: string;
  specialty: string;
  description: string;
  metric: string;
}

export interface MaterialSwatch {
  id: string;
  name: string;
  origin: string;
  finish: string;
  application: string;
  toneHex: string;
  textureNotes: string;
}

export interface ExperienceItem {
  company: string;
  regNo: string;
  location: string;
  period: string;
  role: string;
  description: string;
}

export interface EducationItem {
  qualification: string;
  year: string;
  institution: string;
  campus: string;
}

export interface CollaborationMember {
  index: string;
  name: string;
  discipline: string;
  location: string;
  scope: string;
  logoSrc?: string;
  logoAlt?: string;
  address?: string[];
  email?: string;
  phone?: string;
  whatsapp?: string;
}

export const CONSULTANT_PROFILE = {
  brand: 'M.YEATZ',
  fullName: 'M. Nor Hidayat',
  title: 'Senior Technical Architect & Building Consultant',
  studioName: 'M.YEATZ Archstudio',
  regNumber: '003015124-P',
  studioAddress: 'Seksyen 7, Shah Alam, Selangor, Malaysia',
  phone: '011-6557 5762',
  email: 'mohd.yeatz@gmail.com',
  linkedin: 'https://www.linkedin.com/in/m-nor-hidayat-999066370/',
  cidbId: 'W81141020110008',
  cvPath: '/assets/aistudio/CV_MYEATZ_2026_40ba4a4f.pdf',
  introduction:
    'Experienced Technical Architect in building consultancy, adept at creating precise technical drawings and architectural designs. Skilled in translating client requirements into practical, UBBL-compliant plans for construction with rigorous attention to detail.',
};

export const STUDIO_METRICS = [
  { label: 'Consultancy Tenure', value: '14+ Years' },
  { label: 'M.YEATZ Archstudio', value: 'Sept 2019 – Present' },
  { label: 'Credentials', value: 'SKM L1–3 · CIDB' },
  { label: 'Consultancy Base', value: 'Shah Alam, Selangor' },
];

export const ARCHITECT_CREDENTIALS = [
  'Certified Senior Architectural Draughtsman (Level 01, 02 & 03) — Malaysian Skills Certificate (SKM)',
  'Registered Construction Personnel — Construction Industry Development Board Malaysia (CIDB ID: W81141020110008)',
  'BSc (Hons) Construction Management (UiTM) & Diploma in Architectural Technology (UTM)',
];

export const EDUCATION_HISTORY: EducationItem[] = [
  {
    qualification: 'BSc (Hons) Construction Management',
    year: '2019',
    institution: 'Universiti Teknologi MARA (UiTM)',
    campus: 'Campus Shah Alam, Selangor',
  },
  {
    qualification: 'Diploma in Architectural Technology',
    year: '2012',
    institution: 'Universiti Teknologi Malaysia (UTM)',
    campus: 'Campus Semarak, Kuala Lumpur',
  },
  {
    qualification: 'Certificate of Architectural Draughtsman',
    year: '2009',
    institution: 'City University Malaysia',
    campus: 'Campus Petaling Jaya',
  },
];

export const EXPERIENCE_HISTORY: ExperienceItem[] = [
  {
    company: 'M. Y E A T Z Archstudio',
    regNo: '003015124-P',
    location: 'Seksyen 7, Shah Alam, Selangor',
    period: 'Sept 2019 – Present',
    role: 'Project Architect',
    description:
      'Managed design development and documentation from concept to construction, ensuring alignment with client goals and project timelines.',
  },
  {
    company: 'R.A.R Architect & Engineering Sdn. Bhd',
    regNo: '0785070-P',
    location: 'Taman TTDI Jaya, Shah Alam',
    period: 'Jan 2019 – Aug 2019',
    role: 'Senior Technical Architect',
    description:
      'Led preparation and review of technical drawings and submission documents, ensuring full compliance with UBBL and local building approval requirements.',
  },
  {
    company: 'FRN Solutions',
    regNo: 'SA0450354-W',
    location: 'Seksyen 9, Shah Alam',
    period: 'Sept 2018 – Dec 2018',
    role: 'Senior Architectural Draughtsman',
    description:
      'Produced detailed architectural drawings and documentation complying with UBBL to support construction, submission, and approval processes.',
  },
  {
    company: 'Neuformation Architect',
    regNo: '853747-K',
    location: 'Ara Damansara, Petaling Jaya',
    period: 'Oct 2017 – June 2019',
    role: 'Assistant Architect',
    description:
      'Prepared architectural drawings, design documentation, and submission materials under senior architects for project coordination and compliance.',
  },
  {
    company: 'Raintree Building Construction',
    regNo: '490046-D',
    location: 'SS3, Petaling Jaya',
    period: 'May 2016 – Sept 2017',
    role: 'Architectural Draughtsman',
    description:
      'Produced detailed architectural drawings and technical documentation based on design concepts, ensuring adherence to project standards.',
  },
  {
    company: 'Aliran Cipta Arkitek Sdn. Bhd',
    regNo: '337086-P',
    location: 'Seksyen 13, Shah Alam',
    period: 'Jan 2012 – Dec 2016',
    role: 'Assistant Architect',
    description:
      'Supported senior architects with design drawings, technical drafting, submission materials, and regulatory compliance coordination.',
  },
];

export const SOFTWARE_SKILLS: SoftwareSkill[] = [
  {
    id: 'autocad',
    name: 'AutoCAD',
    specialty: 'Technical Drafting & UBBL Submissions',
    description:
      'Precision 2D architectural plans, sections, elevations, and local council (PBT / BOMBA) UBBL-compliant submission drawings.',
    metric: '14+ Years · Core Drafting',
  },
  {
    id: 'sketchup',
    name: 'SketchUp · V-Ray · Enscape · Lumion',
    specialty: '3D Massing & Real-Time Visualization',
    description:
      'Rapid spatial modeling, natural tropical daylight studies, and photorealistic architectural walkthroughs for client approvals.',
    metric: '12+ Years · 3D Visualization',
  },
  {
    id: 'adobe',
    name: 'Adobe Photoshop & Illustrator',
    specialty: 'Presentation Boards & Diagramming',
    description:
      'Editorial site analysis diagrams, competition presentation boards, and graphic post-production for consultancy proposals.',
    metric: '10+ Years · Presentation',
  },
  {
    id: 'primavera',
    name: 'Primavera & Microsoft Office',
    specialty: 'Construction Scheduling & Documentation',
    description:
      'Project timeline coordination, construction schedules, technical specifications, and structured client reporting.',
    metric: 'BSc Construction Mgmt',
  },
];

export const PORTFOLIO_PROJECTS: ArchitecturalProject[] = [
  {
    id: 'farm-house-residence',
    index: '01',
    title: 'Farm House Residence',
    subtitle: 'Elevated Tropical Bungalow & Wrap-Around Verandah',
    discipline: 'Residential',
    location: 'Selangor, Malaysia',
    year: '2020',
    areaSqFt: '4,600 sq ft',
    role: 'Building Consultant · Concept Design, Working Drawings & Lighting Coordination',
    imageSrc: '/assets/aistudio/farm-house_4__42b1acb2.png',
    imageAlt:
      'Farm House Residence illuminated at twilight featuring symmetrical twin-gable roofs, louvered timber vents, elevated brick plinth, and stone entry steps',
    summary:
      'Set upon an elevated brick masonry plinth with an illuminated stone entry stair, Farm House Residence pairs symmetrical twin-gable roof wings and louvered ridge vents with a deep, wrap-around timber verandah.',
    narrative:
      'Conceived as a single-storey tropical sanctuary grounded in traditional Malaysian verandah typology, Farm House Residence elevates its living deck above damp tropical terrain on a ventilated brick-clad plinth. Symmetrical twin-gable roof wings flank a central timber-clad entrance portico, where slatted eaves soffits and louvered gable vents promote continuous natural cross-ventilation while full-height steel-framed glass doors open the central hall directly onto landscaped garden terraces.',
    keyFeatures: [
      'Elevated brick masonry plinth with wide illuminated stone approach steps',
      'Symmetrical twin-gable pitched roof with louvered tropical ventilation vents',
      'Timber-clad central entrance portico supported by fluted white square pilasters',
      'Wrap-around hardwood verandah railings and slatted timber sun-shading soffits',
      'Full-height steel-framed multi-pane glass doors connecting living hall and terrace',
    ],
    specifications: [
      { label: 'Project Year', value: '2020' },
      { label: 'Gross Area', value: '4,600 sq ft' },
      { label: 'Primary Structure', value: 'Brick Plinth · RC Frame · Hardwood Roof' },
      { label: 'Consultancy Scope', value: 'Design Development & Technical Plans' },
    ],
    blueprintVariant: 'interior',
    materials: ['Facing Brick Plinth', 'Tropical Hardwood', 'Steel-Framed Glass'],
  },
  {
    id: 'shah-alam-cultural-pavilion',
    index: '02',
    title: 'Shah Alam Cultural Pavilion',
    subtitle: 'Civic Exhibition Hall & Reflecting Court',
    discipline: 'Institutional',
    location: 'Seksyen 7, Shah Alam',
    year: '2026',
    areaSqFt: '48,000 sq ft',
    role: 'Project Architect · Concept to Construction Documentation',
    imageSrc: '/src/assets/images/cultural_arts_pavilion_1795899038401.jpg',
    imageAlt:
      'Sweeping white concrete architectural pavilion beside a calm reflecting plaza',
    summary:
      'A civic exhibition pavilion featuring a deep cantilevered concrete canopy engineered for tropical shade and UBBL fire-egress clarity.',
    narrative:
      'Conceived as an accessible cultural landmark in Shah Alam, the pavilion pairs a sculptural cast-in-place concrete canopy with passive cross-ventilation corridors and a serene reflecting basin that lowers ambient plaza temperatures.',
    keyFeatures: [
      'Deep overhanging cast-in-place concrete sun-shading canopy',
      'Full UBBL & BOMBA compliant barrier-free public circulation',
      'North-lit column-free exhibition gallery and multi-purpose hall',
      'Passive evaporative cooling plaza integrated with rainwater harvesting',
      'Acoustic timber-slat ceilings across civic briefing rooms',
    ],
    specifications: [
      { label: 'Gross Area', value: '48,000 sq ft' },
      { label: 'Primary Structure', value: 'Reinforced Concrete Shell' },
      { label: 'Regulatory Code', value: 'UBBL & BOMBA Compliant' },
      { label: 'Consultancy Scope', value: 'Full Building Consultancy' },
    ],
    blueprintVariant: 'pavilion',
    materials: ['Architectural Concrete', 'Flamed Granite', 'Anodized Aluminum'],
  },
  {
    id: 'setia-ridge-residence',
    index: '03',
    title: 'Setia Ridge Residence',
    subtitle: 'Cantilevered Tropical Modernist Villa',
    discipline: 'Residential',
    location: 'Petaling Jaya, Selangor',
    year: '2026',
    areaSqFt: '7,400 sq ft',
    role: 'Building Consultant · Design & Authority Submission',
    imageSrc: '/src/assets/images/residential_cantilever_villa_1795899037776.jpg',
    imageAlt:
      'Modern cantilevered residence with warm timber soffits and reflection pool at dusk',
    summary:
      'A multi-level private residence balancing deep overhanging timber soffits, fair-faced concrete planes, and seamless indoor-outdoor terraces.',
    narrative:
      'Positioned along an elevated Selangor ridge, this bespoke residence uses cantilevered upper bedroom volumes to shield lower glazed living areas from tropical monsoon rain and afternoon glare while framing uninterrupted garden views.',
    keyFeatures: [
      'Double-height living pavilion with cross-ventilated louvre clerestories',
      'Cantilevered primary suite shielding the lower lap pool terrace',
      'Detailed AutoCAD construction & reinforcement shop drawings',
      'Low-iron solar-control glazing and deep eaves overhang',
      'Local council (MBPJ) planning & building plan approval package',
    ],
    specifications: [
      { label: 'Gross Area', value: '7,400 sq ft' },
      { label: 'Primary Structure', value: 'RC Frame & Steel Cantilever' },
      { label: 'Authority Approval', value: 'MBPJ Full Submission' },
      { label: 'Visualization', value: 'SketchUp + V-Ray / Enscape' },
    ],
    blueprintVariant: 'cantilever',
    materials: ['Fair-Faced Concrete', 'Chengal Timber Soffits', 'Honed Basalt'],
  },
  {
    id: 'damansara-diagrid-tower',
    index: '04',
    title: 'Damansara Diagrid Tower',
    subtitle: 'Corporate Office & Technical Hub',
    discipline: 'Commercial',
    location: 'Ara Damansara, Selangor',
    year: '2025',
    areaSqFt: '185,000 sq ft',
    role: 'Senior Technical Architect · Working Drawings & UBBL Audit',
    imageSrc: '/src/assets/images/commercial_facade_tower_1795899037885.jpg',
    imageAlt:
      'Monochrome upward architectural perspective of a contemporary diagrid commercial tower',
    summary:
      'A contemporary commercial office tower built around a perimeter diagrid frame and recessed solar-shaded curtain wall bays.',
    narrative:
      'Engineered to deliver flexible, column-free office floorplates for multidisciplinary consultancies, Damansara Diagrid Tower integrates recessed glazing fins to cut solar heat gain while meeting strict UBBL life-safety and fire-compartment standards.',
    keyFeatures: [
      'Column-free 42-foot structural spans for agile studio layouts',
      'External blackened-steel diagrid and recessed double-glazed facade',
      'Complete UBBL fire compartmentation and pressurized stairwell detailing',
      'Sky-terrace breakout gardens every fifth level',
      'Primavera-coordinated phased construction documentation',
    ],
    specifications: [
      { label: 'Gross Area', value: '185,000 sq ft' },
      { label: 'Primary Structure', value: 'Steel Diagrid & RC Core' },
      { label: 'Storeys', value: '24 Commercial Levels' },
      { label: 'Compliance', value: 'UBBL / GreenRE Gold Target' },
    ],
    blueprintVariant: 'tower',
    materials: ['Blackened Steel', 'Double Low-E Glass', 'Travertine Lobby'],
  },
  {
    id: 'klang-foundry-conservatory',
    index: '05',
    title: 'Klang Heritage Foundry',
    subtitle: 'Adaptive Reuse & CLT Mezzanine',
    discipline: 'Restoration',
    location: 'Klang, Selangor',
    year: '2024',
    areaSqFt: '32,500 sq ft',
    role: 'Technical Draughtsman · Measured Survey & Insertion Details',
    imageAlt:
      'Architectural elevation drawing showing historic masonry bays restored with steel and sawtooth glazing',
    summary:
      'Adaptive reuse of a heritage industrial warehouse into design ateliers, material showrooms, and a reversible timber mezzanine.',
    narrative:
      'Working from measured laser-survey elevations, this restoration stabilizes historic brick load-bearing piers and introduces an independent steel-and-timber mezzanine set back from the perimeter walls to preserve natural stack ventilation.',
    keyFeatures: [
      'Measured restoration of sawtooth clerestory roof trusses',
      'Reversible structural steel and timber mezzanine deck',
      'Breathable lime-plaster conservation on original brickwork',
      'Acoustic blackened-steel studio and meeting room partitions',
      'Full tender & as-built AutoCAD technical drawing set',
    ],
    specifications: [
      { label: 'Gross Area', value: '32,500 sq ft' },
      { label: 'Existing Envelope', value: 'Heritage Brick & Cast Iron' },
      { label: 'New Insertion', value: 'Timber & Structural Steel' },
      { label: 'Documentation', value: 'Measured Survey + As-Built' },
    ],
    blueprintVariant: 'foundry',
    materials: ['Reclaimed Brick', 'Engineered Timber', 'Mild Steel'],
  },
  {
    id: 'ttdi-courtyard-house',
    index: '06',
    title: 'TTDI Courtyard House',
    subtitle: 'Monolithic Stone & Timber Sanctuary',
    discipline: 'Residential',
    location: 'Taman TTDI Jaya, Shah Alam',
    year: '2025',
    areaSqFt: '5,800 sq ft',
    role: 'Project Architect · Interior Detailing & Construction Plans',
    imageSrc: '/src/assets/images/modern_interior_living_1795899039053.jpg',
    imageAlt:
      'Double-height minimalist living room with concrete walls, timber ceiling beams, and travertine hearth',
    summary:
      'A quiet family residence structured around a double-height concrete living volume, honed travertine monoliths, and warm timber rafters.',
    narrative:
      'Designed for multi-generational living in Shah Alam, the house wraps around a shaded interior courtyard. Double-height timber ceiling beams soften raw board-formed concrete walls while optimizing natural daylight throughout the day.',
    keyFeatures: [
      'Double-height living hall with travertine focal wall',
      'Exposed timber roof rafters with concealed acoustic insulation',
      'Full-height steel-framed sliding doors opening onto courtyard garden',
      'Custom built-in joinery detailed at 1:10 construction scale',
      'Natural stack-effect ventilation minimizing mechanical cooling',
    ],
    specifications: [
      { label: 'Gross Area', value: '5,800 sq ft' },
      { label: 'Primary Structure', value: 'Board-Formed Concrete & Timber' },
      { label: 'Drawings Scope', value: 'Concept, Tender & Joinery' },
      { label: 'Rendering Engine', value: 'SketchUp + Lumion / Enscape' },
    ],
    blueprintVariant: 'interior',
    materials: ['Honed Travertine', 'Quarter-Sawn Timber', 'Board-Formed Concrete'],
  },
  {
    id: 'floral-hills',
    index: '07',
    title: "Floral Hill's",
    subtitle: 'Garden Event Pavilion & Terracotta Breeze Courtyard',
    discipline: 'Commercial',
    location: 'Puncak Alam, Selangor',
    year: '2024',
    areaSqFt: '9,800 sq ft',
    role: 'Building Consultant · Concept Design, Submission & Lighting Coordination',
    imageSrc: '/assets/aistudio/Flora_Hills_2__e5f035c1.png',
    imageAlt:
      "Floral Hill's garden pavilion in Puncak Alam at sunset with cantilevered mono-pitch roof, illuminated perforated terracotta breeze-block screen, and full-height glazed hall",
    summary:
      "Set beside a manicured arrival lawn in Puncak Alam, Floral Hill's pairs a sweeping mono-pitch pavilion and backlit terracotta breeze-block screen with a five-bay glazed dining hall.",
    narrative:
      "Designed as a contemporary garden event and hospitality pavilion in Puncak Alam, Selangor, Floral Hill's choreographs open-air circulation between an angled mono-pitch reception wing and a column-free glazed banquet hall. Perforated terracotta ventilation blocks filter warm afternoon sunlight while creating a glowing lantern threshold at dusk, framed along the arrival court by linear white planters and architectural bollard lighting.",
    keyFeatures: [
      'Cantilevered mono-pitch steel roof wing with exposed gable purlin framing',
      'Backlit perforated terracotta breeze-block screen wall for passive cross-ventilation',
      'Five-bay full-height black steel-framed glazing opening onto central lawn court',
      'Formal driveway approach lined with modular square planters and low bollard lighting',
      'UBBL-compliant public assembly egress and service circulation layout',
    ],
    specifications: [
      { label: 'Project Year', value: '2024' },
      { label: 'Location', value: 'Puncak Alam, Selangor' },
      { label: 'Primary Structure', value: 'Steel Portal Frame · Terracotta Screen' },
      { label: 'Consultancy Scope', value: 'Design Development & Authority Plans' },
    ],
    blueprintVariant: 'pavilion',
    materials: ['Terracotta Breeze Block', 'Mild Steel Mullions', 'Architectural Plaster'],
  },
];

export const MATERIAL_SWATCHES: MaterialSwatch[] = [
  {
    id: 'concrete',
    name: 'Board-Formed Concrete',
    origin: 'Low-Carbon Pozzolan Mix',
    finish: 'Matte Timber-Grain Imprint',
    application: 'Structural Shear Walls & Stair Cores',
    toneHex: '#8E8C84',
    textureNotes:
      'Cast against rough-sawn timber formwork to transfer organic grain onto a monolithic thermal mass.',
  },
  {
    id: 'travertine',
    name: 'Honed Travertine',
    origin: 'Natural Vein-Cut Stone',
    finish: 'Unfilled Matte Honed',
    application: 'Feature Plinths, Islands & Plazas',
    toneHex: '#D8CFC0',
    textureNotes:
      'Linear sedimentary striations establish horizontal calm and ground tall double-height volumes.',
  },
  {
    id: 'white-oak',
    name: 'Tropical & Oak Timber',
    origin: 'FSC Certified Hardwood',
    finish: 'Matte Hardwax Oil',
    application: 'Ceiling Rafters, Soffits & Millwork',
    toneHex: '#A6835A',
    textureNotes:
      'Introduces tactile warmth and acoustic absorption against mineral stone and concrete planes.',
  },
  {
    id: 'blackened-steel',
    name: 'Blackened Mild Steel',
    origin: 'Hot-Rolled Structural Plate',
    finish: 'Matte Protective Seal',
    application: 'Fenestration Mullions & Mezzanines',
    toneHex: '#232322',
    textureNotes:
      'Provides razor-thin structural framing lines that sharpen transitions between interior and landscape.',
  },
];

export const STUDIO_OFFICES = [
  {
    city: 'Shah Alam Studio (M.YEATZ Archstudio · 003015124-P)',
    address: 'Seksyen 7, 40000 Shah Alam',
    region: 'Selangor Darul Ehsan, Malaysia',
    phone: '011-6557 5762',
  },
];

export const COLLABORATIONS_TEAM: CollaborationMember[] = [
  {
    index: '01',
    name: 'M.YEATZ Archstudio',
    discipline: 'Lead Building Consultant · 003015124-P',
    location: 'Seksyen 7, Shah Alam',
    scope:
      'Concept design development, AutoCAD working drawings, 3D visualization, and multidisciplinary coordination.',
  },
  {
    index: '02',
    name: 'R.A.R Architect & Engineering',
    discipline: 'Architectural & Engineering Partner · 0785070-P',
    location: 'Taman TTDI Jaya, Shah Alam',
    scope:
      'Joint technical drawing reviews, UBBL compliance verification, and local authority building plan submissions.',
  },
  {
    index: '03',
    name: 'FRN Technical Solutions',
    discipline: 'Drafting & Approval Specialist · SA0450354-W',
    location: 'Seksyen 9, Shah Alam',
    scope:
      'Construction-grade tender packages, as-built measured documentation, and municipal submission scheduling.',
  },
  {
    index: '04',
    name: 'C&S · M&E · QS Advisory',
    discipline: 'Structural, Services & Cost Associates',
    location: 'Selangor & Klang Valley',
    scope:
      'Integrated reinforced concrete, MEP services coordination, Primavera project planning, and BQ cost control.',
  },
  {
    index: '05',
    name: 'AMSquare Interiors Sdn. Bhd.',
    discipline: 'Interior Architecture & Fit-Out Partner · 1347956-X',
    location: 'Mont Kiara, Kuala Lumpur',
    scope:
      'Bespoke interior architecture, commercial and residential space planning, joinery detailing, and turnkey fit-out coordination.',
    logoSrc: '/assets/aistudio/AM_SQUARE_03_5bbf1ded.png',
    logoAlt: 'AMSquare Interiors Sdn. Bhd. gold emblem logo on deep terracotta wall',
    address: [
      'A1-03-13A, Arcoris Business Suite,',
      'Jalan Kiara, Mont Kiara,',
      '50480 Kuala Lumpur, Malaysia.',
    ],
    email: 'amsquareinteriors@gmail.com',
    phone: '+603 64202463',
    whatsapp: '+60 17-343 4398',
  },
  {
    index: '06',
    name: 'KHAJA STUDIO',
    discipline: 'Architectural Design Partner · 003162092-M',
    location: 'Shah Alam, Selangor',
    scope:
      'Architectural design consultancy, spatial planning, and technical drawing coordination.',
    logoSrc: '/assets/aistudio/Khajastudio_1b925fa1.png',
    logoAlt: 'KHAJA STUDIO logo',
    address: [
      'No.2, Jalan Merah Pelangi Satu, U9/19a,',
      'Kelab Golf Monterez, 40150 Shah Alam.',
    ],
  },
];
