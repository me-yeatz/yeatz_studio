import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Minus,
  Plus,
} from 'lucide-react';
import {
  ARCHITECT_CREDENTIALS,
  ArchitecturalProject,
  COLLABORATIONS_TEAM,
  CONSULTANT_PROFILE,
  EDUCATION_HISTORY,
  EXPERIENCE_HISTORY,
  PORTFOLIO_PROJECTS,
  ProjectDiscipline,
  SOFTWARE_SKILLS,
  STUDIO_METRICS,
  STUDIO_OFFICES,
} from './data/portfolioData';
import {
  BrutalistAsteriskSvg,
  BrutalistGlobeSvg,
  ProjectBlueprintPlate,
  RestorationElevationSvg,
} from './components/ArchitecturalDrawings';
import { TopNav } from './components/TopNav';
import { ProjectLightbox } from './components/ProjectLightbox';
import { TermsModal } from './components/TermsModal';

type DisciplineFilter = 'All Works' | ProjectDiscipline;

const DISCIPLINE_FILTERS: DisciplineFilter[] = [
  'All Works',
  'Residential',
  'Commercial',
  'Institutional',
  'Restoration',
];

const ARCHITECTURAL_SERVICES = [
  {
    index: '01',
    title: 'Building Consultancy & Design',
    summary:
      'Translating client requirements into practical architectural designs and full design development from concept through construction.',
    deliverables: 'Feasibility · Concept Design · Design Development · Construction Alignment',
    tools: 'AutoCAD · SketchUp · Microsoft Office',
  },
  {
    index: '02',
    title: 'UBBL & Authority Submissions',
    summary:
      'Preparation and technical review of local council submission packages ensuring full Uniform Building By-Laws (UBBL) compliance.',
    deliverables: 'UBBL Compliance Audit · PBT / Council Submissions · Approval Drawings',
    tools: 'AutoCAD · Regulatory Documentation',
  },
  {
    index: '03',
    title: '3D Visualization & Drafting',
    summary:
      'Detailed architectural working drawings paired with photorealistic daylight renders and walkthrough presentations.',
    deliverables: '2D Technical Drafting · 3D Massing · Presentation Boards',
    tools: 'SketchUp · V-Ray · Enscape · Lumion · Photoshop',
  },
  {
    index: '04',
    title: 'Construction Documentation',
    summary:
      'Comprehensive construction drawing sets, project timeline scheduling, and multidisciplinary engineering coordination.',
    deliverables: 'Tender & Construction Drawings · Primavera Scheduling · Site Coordination',
    tools: 'Primavera · AutoCAD · Excel',
  },
];

function ArchitecturalImage({
  src,
  alt,
  className = '',
}: {
  src?: string;
  alt: string;
  className?: string;
}) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`w-full h-full bg-[#141414] text-[#F6F6F2] flex flex-col items-center justify-center p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-10 h-px bg-[#F6F6F2]/40 mb-3" />
        <p className="text-xs font-mono tracking-wider text-[#F6F6F2]/75 max-w-xs">
          {alt}
        </p>
        <div className="w-10 h-px bg-[#F6F6F2]/40 mt-3" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [selectedDiscipline, setSelectedDiscipline] = useState<DisciplineFilter>('All Works');
  const [showAllWorks, setShowAllWorks] = useState<boolean>(false);
  const [highlightedRowId, setHighlightedRowId] = useState<string>(PORTFOLIO_PROJECTS[1].id);
  const [heroPlateIndex, setHeroPlateIndex] = useState<number>(0);
  const [storyExpanded, setStoryExpanded] = useState<boolean>(false);
  const [expandedServiceIndex, setExpandedServiceIndex] = useState<string>('01');
  const [archiveMode, setArchiveMode] = useState<'photo' | 'blueprint'>('photo');
  const [lightboxProjectId, setLightboxProjectId] = useState<string | null>(null);
  const [termsOpen, setTermsOpen] = useState<boolean>(false);

  // Commission Inquiry Form State
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryDiscipline, setInquiryDiscipline] = useState<string>('Residential');
  const [inquiryLocation, setInquiryLocation] = useState('');
  const [inquiryBrief, setInquiryBrief] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);

  // Monograph Newsletter State
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState<string | null>(null);
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const heroGalleryPlates = [
    {
      src: '/assets/aistudio/Flora_Hills_2__e5f035c1.png',
      alt: "Floral Hill's garden pavilion in Puncak Alam at sunset with cantilevered mono-pitch roof and illuminated terracotta breeze-block screen",
      caption: "Floral Hill's · Puncak Alam, Selangor (2024)",
      projectId: 'floral-hills',
    },
    {
      src: '/src/assets/images/commercial_facade_tower_1795899037885.jpg',
      alt: 'Monochrome upward geometric perspective of Damansara steel diagrid tower',
      caption: 'Damansara Diagrid Tower · Selangor',
      projectId: 'damansara-diagrid-tower',
    },
    {
      src: '/src/assets/images/cultural_arts_pavilion_1795899038401.jpg',
      alt: 'Cantilevered concrete canopy of Shah Alam Cultural Pavilion',
      caption: 'Shah Alam Cultural Pavilion · Selangor',
      projectId: 'shah-alam-cultural-pavilion',
    },
  ];

  const activeHeroPlate = heroGalleryPlates[heroPlateIndex % heroGalleryPlates.length];
  const activeHeroProject =
    PORTFOLIO_PROJECTS.find((p) => p.id === activeHeroPlate.projectId) ??
    PORTFOLIO_PROJECTS[PORTFOLIO_PROJECTS.length - 1];

  const filteredProjects = useMemo(() => {
    const base =
      selectedDiscipline === 'All Works'
        ? PORTFOLIO_PROJECTS
        : PORTFOLIO_PROJECTS.filter((p) => p.discipline === selectedDiscipline);
    if (!showAllWorks && selectedDiscipline === 'All Works') {
      return base.slice(0, 3);
    }
    return base;
  }, [selectedDiscipline, showAllWorks]);

  const lightboxIndex = useMemo(() => {
    if (!lightboxProjectId) return -1;
    return PORTFOLIO_PROJECTS.findIndex((p) => p.id === lightboxProjectId);
  }, [lightboxProjectId]);

  const lightboxProject = useMemo(() => {
    if (!lightboxProjectId) return null;
    return PORTFOLIO_PROJECTS.find((p) => p.id === lightboxProjectId) ?? null;
  }, [lightboxProjectId]);

  useEffect(() => {
    const sectionIds = ['hero', 'project', 'about', 'people', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenLightbox = (project: ArchitecturalProject) => {
    setLightboxProjectId(project.id);
  };

  const handlePrevLightbox = () => {
    const prevIdx =
      lightboxIndex <= 0 ? PORTFOLIO_PROJECTS.length - 1 : lightboxIndex - 1;
    setLightboxProjectId(PORTFOLIO_PROJECTS[prevIdx].id);
  };

  const handleNextLightbox = () => {
    const nextIdx =
      lightboxIndex < 0 || lightboxIndex >= PORTFOLIO_PROJECTS.length - 1
        ? 0
        : lightboxIndex + 1;
    setLightboxProjectId(PORTFOLIO_PROJECTS[nextIdx].id);
  };

  const handleInquireFromProject = (project: ArchitecturalProject) => {
    setLightboxProjectId(null);
    setInquiryDiscipline(project.discipline);
    setInquiryBrief(
      `Building consultancy inquiry inspired by ${project.title} (${project.discipline}, ${project.location}).`
    );
    setFormSubmitted(false);
    setFormError(null);
    setTimeout(() => scrollToSection('contact'), 100);
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = inquiryName.trim();
    const trimmedEmail = inquiryEmail.trim();
    const trimmedBrief = inquiryBrief.trim();

    if (!trimmedName || !trimmedEmail || !trimmedBrief) {
      setFormError('Please provide your name, email address, and a brief project overview.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setFormError(null);
    setFormSubmitted(true);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmed)) {
      setNewsletterError('Enter a valid email address.');
      return;
    }
    setNewsletterError(null);
    setNewsletterSubscribed(true);
  };

  return (
    <div className="min-h-screen bg-[#F6F6F2] text-[#111111]">
      <TopNav activeSection={activeSection} onNavigate={scrollToSection} />

      <main className="max-w-[1360px] mx-auto border-x-[1.5px] border-[#111111] bg-[#FFFFFF]">
        {/* 1. NEO-BRUTALIST HERO GRID */}
        <section id="hero" className="border-b-[1.5px] border-[#111111]">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Dominant Featured Project Plate (7 cols) */}
            <div className="lg:col-span-7 p-6 md:p-8 lg:p-10 flex flex-col justify-between gap-6 bg-[#F6F6F2] lg:border-r-[1.5px] border-b-[1.5px] lg:border-b-0 border-[#111111]">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs font-mono font-semibold text-[#F03D25] tracking-wider">
                    M.YEATZ ARCHSTUDIO ({CONSULTANT_PROFILE.regNumber}) · BUILDING CONSULTANT
                  </p>
                  <span className="text-xs font-mono font-bold text-[#111111] tabular-nums">
                    YEAR · 2020
                  </span>
                </div>

                {/* Featured Project Photograph */}
                <button
                  type="button"
                  onClick={() => handleOpenLightbox(PORTFOLIO_PROJECTS[0])}
                  aria-label="Inspect Farm House Residence project dossier"
                  className="w-full aspect-[16/9] border-[1.5px] border-[#111111] overflow-hidden bg-[#141414] group block cursor-pointer"
                >
                  <ArchitecturalImage
                    src="/assets/aistudio/farm-house_4__42b1acb2.png"
                    alt="Farm House Residence illuminated at twilight featuring symmetrical twin-gable roofs, louvered timber vents, elevated brick plinth, and stone entry steps"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </button>

                {/* Project Metadata & Review */}
                <div className="border-[1.5px] border-[#111111] bg-[#FFFFFF] divide-y-[1.5px] divide-[#111111]">
                  <div className="grid grid-cols-1 sm:grid-cols-12 divide-y-[1.5px] sm:divide-y-0 sm:divide-x-[1.5px] divide-[#111111]">
                    <div className="sm:col-span-8 px-4 py-3">
                      <span className="block text-[10px] font-mono uppercase tracking-wider text-[#52524E]">
                        Project
                      </span>
                      <h1 className="font-brutal text-2xl md:text-3xl font-bold uppercase tracking-tight text-[#111111] leading-none mt-1">
                        Farm House Residence
                      </h1>
                    </div>
                    <div className="sm:col-span-4 px-4 py-3 bg-[#FFE100]">
                      <span className="block text-[10px] font-mono uppercase tracking-wider text-[#111111]/75">
                        Year
                      </span>
                      <p className="font-brutal text-2xl md:text-3xl font-bold tabular-nums text-[#111111] leading-none mt-1">
                        2020
                      </p>
                    </div>
                  </div>
                  <div className="px-4 py-3.5 space-y-1.5">
                    <span className="block text-[10px] font-mono uppercase tracking-wider text-[#F03D25] font-semibold">
                      Project Overview
                    </span>
                    <p className="text-xs md:text-sm leading-relaxed text-[#262624]">
                      Set upon an elevated brick masonry plinth with an illuminated stone entry
                      stair, Farm House Residence pairs symmetrical twin-gable roof wings and
                      louvered ridge vents with a deep, wrap-around timber verandah. Framed by
                      fluted square pilasters, slatted shading soffits, and full-height
                      steel-framed glass doors, the single-storey tropical villa balances passive
                      cross-ventilation, warm twilight lighting, and practical construction
                      detailing.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2.5 text-xs font-semibold tracking-wide text-[#111111]">
                  <span
                    className="w-3 h-3 bg-[#FFE100] border border-[#111111] shrink-0"
                    aria-hidden="true"
                  />
                  <span>BUILDING CONSULTANCY · TECHNICAL DRAWINGS · UBBL COMPLIANCE</span>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => scrollToSection('project')}
                    className="inline-flex items-center gap-4 px-5 py-3 bg-[#FFFFFF] border-[1.5px] border-[#111111] text-xs font-bold tracking-wide text-[#111111] hover:bg-[#111111] hover:text-[#FFFFFF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>VIEW OUR PROJECT</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenLightbox(PORTFOLIO_PROJECTS[0])}
                    className="inline-flex items-center gap-2 px-4 py-3 bg-[#FFE100] border-[1.5px] border-[#111111] text-xs font-bold tracking-wide text-[#111111] hover:bg-[#F03D25] hover:text-[#FFFFFF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>INSPECT FARM HOUSE</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-mono text-[#52524E] tabular-nums">
                    SHAH ALAM, SELANGOR · MALAYSIA
                  </span>
                </div>
              </div>
            </div>

            {/* Right Studio Intro + Vermilion Globe + Concrete Architecture Photo (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between bg-[#F6F6F2]">
              {/* Top Right Statement + Controls Row */}
              <div className="grid grid-cols-12 border-b-[1.5px] border-[#111111]">
                <div className="col-span-8 p-6 md:p-7 flex flex-col justify-between gap-4">
                  <p className="text-xs md:text-sm font-semibold leading-snug text-[#111111]">
                    Led by M. Nor Hidayat, Senior Technical Architect translating
                    client requirements into accurate construction documentation.
                  </p>
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-[11px] font-mono text-[#52524E]">
                      {activeHeroPlate.caption}
                    </span>
                    <button
                      type="button"
                      onClick={() => setHeroPlateIndex((prev) => prev + 1)}
                      aria-label="Cycle hero architectural photograph"
                      className="w-8 h-8 border-[1.5px] border-[#111111] bg-[#FFFFFF] flex items-center justify-center hover:bg-[#FFE100] transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Vermilion Wire-Globe Tile */}
                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  aria-label="Consultancy studio locations"
                  className="col-span-4 bg-[#F03D25] border-l-[1.5px] border-[#111111] flex items-center justify-center p-4 hover:bg-[#D9321C] transition-colors cursor-pointer"
                >
                  <BrutalistGlobeSvg />
                </button>
              </div>

              {/* Main Framed Architecture Plate + Metadata */}
              <div className="p-6 md:p-7 flex-1 flex flex-col justify-between gap-4 bg-[#FFFFFF]">
                <button
                  type="button"
                  onClick={() => handleOpenLightbox(activeHeroProject)}
                  className="w-full aspect-[4/3] border-[1.5px] border-[#111111] overflow-hidden bg-[#141414] group cursor-pointer"
                  aria-label={`Inspect ${activeHeroProject.title}`}
                >
                  <ArchitecturalImage
                    src={activeHeroPlate.src}
                    alt={activeHeroPlate.alt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>

                <div className="border-[1.5px] border-[#111111] bg-[#F6F6F2] divide-y-[1.5px] divide-[#111111]">
                  <div className="grid grid-cols-12 divide-x-[1.5px] divide-[#111111]">
                    <div className="col-span-8 px-3.5 py-2.5 bg-[#FFFFFF]">
                      <span className="block text-[10px] font-mono uppercase tracking-wider text-[#52524E]">
                        Project
                      </span>
                      <p className="font-brutal text-lg md:text-xl font-bold uppercase tracking-tight text-[#111111] leading-none mt-1">
                        {activeHeroProject.title}
                      </p>
                    </div>
                    <div className="col-span-4 px-3.5 py-2.5 bg-[#FFE100]">
                      <span className="block text-[10px] font-mono uppercase tracking-wider text-[#111111]/75">
                        Year
                      </span>
                      <p className="font-brutal text-lg md:text-xl font-bold tabular-nums text-[#111111] leading-none mt-1">
                        {activeHeroProject.year}
                      </p>
                    </div>
                  </div>
                  <div className="px-3.5 py-2 bg-[#FFFFFF]">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#52524E]">
                      Location ·{' '}
                    </span>
                    <span className="text-xs font-semibold text-[#111111]">
                      {activeHeroProject.location}
                    </span>
                  </div>
                  <div className="px-3.5 py-2.5 bg-[#FFFFFF] space-y-1">
                    <span className="block text-[10px] font-mono uppercase tracking-wider text-[#F03D25] font-semibold">
                      Project Overview
                    </span>
                    <p className="text-xs leading-relaxed text-[#262624]">
                      {activeHeroProject.summary}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3-CELL STATEMENT BANNER STRIP: (2026) | STATEMENT -> | AVAILABLE FOR NEW PROJECTS */}
          <div className="grid grid-cols-1 md:grid-cols-12 border-t-[1.5px] border-[#111111] bg-[#F6F6F2]">
            <div className="md:col-span-1 border-b-[1.5px] md:border-b-0 md:border-r-[1.5px] border-[#111111] py-4 px-4 flex items-center justify-center">
              <span
                className="font-mono text-xs font-semibold tabular-nums text-[#111111]"
                style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
              >
                (2026)
              </span>
            </div>

            <div className="md:col-span-8 px-6 md:px-8 py-5 flex items-center justify-between gap-4 border-b-[1.5px] md:border-b-0 md:border-r-[1.5px] border-[#111111]">
              <p className="text-sm md:text-base font-bold tracking-tight text-[#111111]">
                ACCURACY IN DOCUMENTATION. COMPLIANCE IN EVERY SUBMISSION.
              </p>
              <button
                type="button"
                onClick={() => scrollToSection('project')}
                aria-label="Jump to selected architectural projects"
                className="p-2 hover:translate-x-1 transition-transform cursor-pointer"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="md:col-span-3 bg-[#FFE100] px-6 py-5 flex items-end justify-between gap-3 text-left hover:bg-[#F03D25] hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              <span className="text-xs font-bold leading-snug">
                AVAILABLE FOR
                <br />
                2026 CONSULTANCY
              </span>
              <span className="w-3 h-3 rounded-full bg-current shrink-0" aria-hidden="true" />
            </button>
          </div>
        </section>

        {/* 2. SELECTED PROJECT SECTION (Sticky Sidebar + Stackable 01 / 02 / 03 Project Rows) */}
        <section id="project" className="border-b-[1.5px] border-[#111111]">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Sidebar Column (3 cols) */}
            <div className="lg:col-span-3 p-6 md:p-8 flex flex-col justify-between gap-8 bg-[#F6F6F2] border-b-[1.5px] lg:border-b-0 lg:border-r-[1.5px] border-[#111111]">
              <div className="space-y-6">
                <div className="space-y-3">
                  <h2 className="text-sm font-bold tracking-wide text-[#111111]">
                    SELECTED
                    <br />
                    PROJECT
                  </h2>
                  <ArrowDown className="w-4 h-4 text-[#111111]" aria-hidden="true" />
                </div>

                {/* Clean Architectural Discipline Filter List */}
                <div className="space-y-1.5 pt-2 border-t border-[#111111]/20">
                  <p className="text-[11px] font-mono text-[#52524E] pb-1">
                    Filter by Discipline
                  </p>
                  {DISCIPLINE_FILTERS.map((discipline) => {
                    const isActive = selectedDiscipline === discipline;
                    return (
                      <button
                        key={discipline}
                        type="button"
                        onClick={() => setSelectedDiscipline(discipline)}
                        className={`w-full flex items-center justify-between px-3 py-2 text-xs font-semibold border transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[#111111] text-[#FFFFFF] border-[#111111]'
                            : 'bg-[#FFFFFF] text-[#111111] border-[#111111]/25 hover:border-[#111111]'
                        }`}
                      >
                        <span>{discipline}</span>
                        <span className="font-mono text-[11px] tabular-nums">
                          {discipline === 'All Works'
                            ? PORTFOLIO_PROJECTS.length
                            : PORTFOLIO_PROJECTS.filter((p) => p.discipline === discipline)
                                .length}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedDiscipline('All Works');
                  setShowAllWorks((prev) => !prev);
                }}
                className="inline-flex items-center justify-between gap-2 w-full px-4 py-2.5 border-[1.5px] border-[#111111] bg-[#FFFFFF] text-xs font-bold tracking-wide text-[#111111] hover:bg-[#FFE100] transition-colors cursor-pointer"
              >
                <span>{showAllWorks ? 'SHOW TOP 03' : 'SEE ALL PROJECTS'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            {/* Right Project Showcase Rows (9 cols) */}
            <div className="lg:col-span-9 divide-y-[1.5px] divide-[#111111] bg-[#FFFFFF]">
              {filteredProjects.map((project) => {
                const isHighlighted = highlightedRowId === project.id;
                return (
                  <article
                    key={project.id}
                    onMouseEnter={() => setHighlightedRowId(project.id)}
                    className={`grid grid-cols-1 md:grid-cols-12 items-stretch transition-colors duration-150 ${
                      isHighlighted ? 'bg-[#F03D25] text-[#111111]' : 'bg-[#FFFFFF] text-[#111111]'
                    }`}
                  >
                    {/* Index + Title + Discipline Metadata */}
                    <div className="md:col-span-6 p-6 md:p-8 flex items-start gap-6 md:border-r-[1.5px] border-b-[1.5px] md:border-b-0 border-[#111111]">
                      <span className="font-brutal text-6xl md:text-7xl font-bold leading-none tabular-nums select-none shrink-0">
                        {project.index}
                      </span>

                      <div className="flex flex-col justify-between h-full space-y-4">
                        <div className="space-y-1.5">
                          <h3 className="text-base md:text-lg font-bold tracking-tight">
                            {project.title}
                          </h3>
                          <p
                            className={`text-xs font-medium ${
                              isHighlighted ? 'text-[#111111]/85' : 'text-[#52524E]'
                            }`}
                          >
                            {project.discipline} · {project.location}
                          </p>
                        </div>

                        <div className="space-y-3">
                          <p
                            className={`text-xs leading-relaxed ${
                              isHighlighted ? 'text-[#111111]/90' : 'text-[#454542]'
                            }`}
                          >
                            {project.summary}
                          </p>
                          <div className="flex flex-wrap items-center gap-3">
                            <button
                              type="button"
                              onClick={() => handleOpenLightbox(project)}
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 border-[1.5px] border-[#111111] text-xs font-bold transition-colors cursor-pointer ${
                                isHighlighted
                                  ? 'bg-[#FFFFFF] text-[#111111] hover:bg-[#FFE100]'
                                  : 'bg-[#F6F6F2] text-[#111111] hover:bg-[#FFE100]'
                              }`}
                            >
                              <span>Inspect Project</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-[11px] font-mono tabular-nums">
                              {project.areaSqFt} · {project.year}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Framed Project Visual */}
                    <button
                      type="button"
                      onClick={() => handleOpenLightbox(project)}
                      className="md:col-span-6 p-4 bg-[#141414] flex items-center justify-center overflow-hidden group cursor-pointer"
                      aria-label={`Open full dossier for ${project.title}`}
                    >
                      <div className="w-full aspect-[16/10] overflow-hidden border border-[#FFFFFF]/20">
                        {project.imageSrc ? (
                          <ArchitecturalImage
                            src={project.imageSrc}
                            alt={project.imageAlt}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        ) : (
                          <RestorationElevationSvg />
                        )}
                      </div>
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. PRINCIPAL CONSULTANT PROFILE & SERVICES (01-04 Accordion) */}
        <section id="about" className="border-b-[1.5px] border-[#111111]">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Consultant Story Block (6 cols) */}
            <div className="lg:col-span-6 p-6 md:p-8 bg-[#F6F6F2] border-b-[1.5px] lg:border-b-0 lg:border-r-[1.5px] border-[#111111] grid grid-cols-1 sm:grid-cols-12 gap-6 items-stretch">
              {/* Signal Yellow Asterisk Emblem */}
              <div className="sm:col-span-5 bg-[#FFE100] border-[1.5px] border-[#111111] min-h-[220px] flex flex-col items-center justify-center p-6 text-center gap-3">
                <BrutalistAsteriskSvg />
                <span className="text-[11px] font-mono font-bold text-[#111111]">
                  CIDB · {CONSULTANT_PROFILE.cidbId}
                </span>
              </div>

              {/* Principal Statement & Expandable CV Profile */}
              <div className="sm:col-span-7 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <p className="text-xs font-mono font-bold text-[#F03D25]">
                    {CONSULTANT_PROFILE.fullName} · {CONSULTANT_PROFILE.title}
                  </p>
                  <h2
                    className="font-brutal text-4xl md:text-5xl font-bold uppercase leading-[0.92] tracking-tight text-[#111111]"
                    style={{ textWrap: 'balance' }}
                  >
                    BUILT ON
                    <br />
                    PRECISION.
                  </h2>
                  <p className="text-xs md:text-sm leading-relaxed text-[#262624]">
                    {CONSULTANT_PROFILE.introduction}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setStoryExpanded((prev) => !prev)}
                    className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-[#111111] hover:text-[#F03D25] transition-colors cursor-pointer"
                  >
                    <span>
                      {storyExpanded ? 'HIDE CREDENTIALS & CV' : 'VIEW EXPERIENCE & CV'}
                    </span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <a
                    href={CONSULTANT_PROFILE.cvPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border-[1.5px] border-[#111111] bg-[#FFFFFF] text-[11px] font-bold hover:bg-[#FFE100] transition-colors"
                  >
                    <span>OPEN CV (PDF)</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Vertical Rotated Divider Cell: OUR SERVICES -> (1 col) */}
            <div
              id="services"
              className="lg:col-span-1 bg-[#FFFFFF] border-b-[1.5px] lg:border-b-0 lg:border-r-[1.5px] border-[#111111] px-4 py-5 flex lg:flex-col items-center justify-between gap-4"
            >
              <span className="text-xs font-bold tracking-[0.16em] text-[#111111] lg:[writing-mode:vertical-rl] select-none">
                OUR SERVICES
              </span>
              <ArrowRight className="w-4 h-4 text-[#111111]" aria-hidden="true" />
            </div>

            {/* Right Interactive Building Consultancy Services Accordion (5 cols) */}
            <div className="lg:col-span-5 bg-[#F6F6F2] divide-y-[1.5px] divide-[#111111] flex flex-col justify-center">
              {ARCHITECTURAL_SERVICES.map((service) => {
                const isOpen = expandedServiceIndex === service.index;
                return (
                  <div key={service.index} className="bg-[#FFFFFF]">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedServiceIndex(isOpen ? '' : service.index)
                      }
                      aria-expanded={isOpen}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#FFE100]/45 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-5">
                        <span className="font-mono text-xs font-bold text-[#111111] tabular-nums">
                          {service.index}
                        </span>
                        <span className="text-sm font-bold tracking-wide text-[#111111] uppercase">
                          {service.title}
                        </span>
                      </div>
                      {isOpen ? (
                        <Minus className="w-4 h-4 shrink-0" />
                      ) : (
                        <Plus className="w-4 h-4 shrink-0" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="px-6 pb-5 pt-1 pl-14 space-y-2 border-t border-[#111111]/15 bg-[#F6F6F2]">
                        <p className="text-xs leading-relaxed text-[#262624]">
                          {service.summary}
                        </p>
                        <p className="text-[11px] font-mono text-[#52524E]">
                          {service.deliverables}
                        </p>
                        <p className="text-[11px] font-semibold text-[#F03D25]">
                          Workflow: {service.tools}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Expandable CV Experience, Education & Certifications Dossier */}
          {storyExpanded && (
            <div className="border-t-[1.5px] border-[#111111] bg-[#FFFFFF] grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-4 border-b-[1.5px] lg:border-b-0 lg:border-r-[1.5px] border-[#111111] p-6 space-y-6 bg-[#F6F6F2]">
                <div className="aspect-[4/3] overflow-hidden border-[1.5px] border-[#111111] bg-[#141414]">
                  <ArchitecturalImage
                    src="/assets/aistudio/Calm_Portrait_in_a_Navy_T-Shirt_a3b3d5c3.png"
                    alt="M. Nor Hidayat, Senior Technical Architect and Building Consultant"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div className="space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wide text-[#111111]">
                    Education
                  </p>
                  <div className="divide-y divide-[#111111]/20 border-y border-[#111111]/30">
                    {EDUCATION_HISTORY.map((edu) => (
                      <div key={edu.qualification} className="py-2.5 space-y-0.5">
                        <div className="flex items-center justify-between gap-2 text-xs font-bold">
                          <span>{edu.qualification}</span>
                          <span className="font-mono tabular-nums text-[#F03D25]">
                            {edu.year}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#52524E]">
                          {edu.institution} · {edu.campus}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wide text-[#111111]">
                    Certifications
                  </p>
                  <ul className="space-y-1.5 text-xs text-[#262624]">
                    {ARCHITECT_CREDENTIALS.map((cred, i) => (
                      <li key={cred} className="flex items-start gap-2.5">
                        <span className="font-mono font-bold text-[#F03D25] tabular-nums">
                          0{i + 1}
                        </span>
                        <span>{cred}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-8 p-6 md:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b-[1.5px] border-[#111111] pb-3">
                    <h3 className="text-lg font-bold">
                      Professional Experience (2012 – Present)
                    </h3>
                    <span className="text-xs font-mono text-[#52524E]">
                      M.YEATZ Archstudio · {CONSULTANT_PROFILE.regNumber}
                    </span>
                  </div>

                  <div className="divide-y divide-[#111111]/20">
                    {EXPERIENCE_HISTORY.map((exp) => (
                      <div key={`${exp.company}-${exp.period}`} className="py-3.5 space-y-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="text-sm font-bold text-[#111111]">
                            {exp.company}{' '}
                            <span className="font-mono text-xs font-normal text-[#52524E]">
                              ({exp.regNo})
                            </span>
                          </p>
                          <span className="text-xs font-mono font-semibold text-[#F03D25] tabular-nums">
                            {exp.period}
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-[#111111]">
                          {exp.role} · {exp.location}
                        </p>
                        <p className="text-xs leading-relaxed text-[#454542]">
                          {exp.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t-[1.5px] border-[#111111]">
                  {STUDIO_METRICS.map((m) => (
                    <div key={m.label}>
                      <p className="text-[11px] text-[#52524E]">{m.label}</p>
                      <p className="text-sm font-bold tabular-nums">{m.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </section>

        {/* 4. PEOPLE, LEADERSHIP & TECHNICAL STUDIES */}
        <section id="people" className="border-b-[1.5px] border-[#111111] bg-[#FFFFFF]">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 p-6 md:p-10 border-b-[1.5px] lg:border-b-0 lg:border-r-[1.5px] border-[#111111] space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-mono text-[#F03D25]">
                    Leadership · Materiality &amp; Section Studies
                  </p>
                  <h2 className="font-brutal text-3xl md:text-4xl font-bold uppercase tracking-tight">
                    PEOPLE &amp; PRACTICE
                  </h2>
                </div>

                <div className="inline-flex border-[1.5px] border-[#111111] bg-[#F6F6F2]">
                  <button
                    type="button"
                    onClick={() => setArchiveMode('photo')}
                    className={`px-3 py-1.5 text-xs font-bold cursor-pointer transition-colors ${
                      archiveMode === 'photo'
                        ? 'bg-[#111111] text-[#FFFFFF]'
                        : 'text-[#111111] hover:bg-[#FFE100]'
                    }`}
                  >
                    Interior Plate
                  </button>
                  <button
                    type="button"
                    onClick={() => setArchiveMode('blueprint')}
                    className={`px-3 py-1.5 text-xs font-bold border-l-[1.5px] border-[#111111] cursor-pointer transition-colors ${
                      archiveMode === 'blueprint'
                        ? 'bg-[#111111] text-[#FFFFFF]'
                        : 'text-[#111111] hover:bg-[#FFE100]'
                    }`}
                  >
                    Section Drawing
                  </button>
                </div>
              </div>

              {/* Principal Profile Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-12 border-[1.5px] border-[#111111] bg-[#F6F6F2]">
                <div className="sm:col-span-4 aspect-[4/3] sm:aspect-auto bg-[#141414] sm:border-r-[1.5px] border-b-[1.5px] sm:border-b-0 border-[#111111] overflow-hidden">
                  <ArchitecturalImage
                    src="/assets/aistudio/Calm_Portrait_in_a_Navy_T-Shirt_a3b3d5c3.png"
                    alt="M. Nor Hidayat, Senior Technical Architect and Building Consultant"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="sm:col-span-8 p-4 md:p-5 flex flex-col justify-between space-y-3">
                  <div>
                    <p className="text-xs font-mono font-bold text-[#F03D25]">
                      CONSULTANT
                    </p>
                    <h3 className="text-lg font-bold text-[#111111]">
                      {CONSULTANT_PROFILE.fullName}
                    </h3>
                    <p className="text-xs text-[#52524E]">
                      {CONSULTANT_PROFILE.title} · {CONSULTANT_PROFILE.studioName} (
                      {CONSULTANT_PROFILE.regNumber})
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#111111]">
                    <span>SKM Level 01–03</span>
                    <span aria-hidden="true">·</span>
                    <span>CIDB {CONSULTANT_PROFILE.cidbId}</span>
                  </div>
                </div>
              </div>

              {archiveMode === 'photo' ? (
                <div className="aspect-[16/9] border-[1.5px] border-[#111111] overflow-hidden bg-[#141414]">
                  <ArchitecturalImage
                    src="/src/assets/images/modern_interior_living_1795899039053.jpg"
                    alt="Double-height concrete, white oak, and honed travertine architectural living pavilion"
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <ProjectBlueprintPlate variant="interior" dark={false} />
              )}
            </div>

            <div className="lg:col-span-5 p-6 md:p-10 bg-[#F6F6F2] flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-xs font-bold uppercase tracking-wide text-[#111111]">
                  Technical Software Stack
                </p>
                <div className="divide-y-[1.5px] divide-[#111111] border-[1.5px] border-[#111111] bg-[#FFFFFF]">
                  {SOFTWARE_SKILLS.map((s) => (
                    <div key={s.id} className="p-4 space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-xs font-bold text-[#111111]">{s.name}</p>
                        <span className="text-[11px] font-mono font-semibold text-[#F03D25] tabular-nums">
                          {s.metric}
                        </span>
                      </div>
                      <p className="text-[11px] font-semibold text-[#52524E]">
                        {s.specialty}
                      </p>
                      <p className="text-xs leading-relaxed text-[#262624]">
                        {s.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#111111]/20">
                {STUDIO_METRICS.map((metric) => (
                  <div
                    key={metric.label}
                    className="bg-[#FFFFFF] border border-[#111111]/30 p-3"
                  >
                    <p className="text-[11px] text-[#52524E]">{metric.label}</p>
                    <p className="text-xs font-bold text-[#111111] tabular-nums mt-0.5">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Consultant Background & Working Experience Grid inside People Section */}
          <div className="border-t-[1.5px] border-[#111111] grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Consultant Background Column (5 cols) */}
            <div
              id="consultant-background"
              className="lg:col-span-5 p-6 md:p-10 bg-[#F6F6F2] border-b-[1.5px] lg:border-b-0 lg:border-r-[1.5px] border-[#111111] space-y-6 scroll-mt-16"
            >
              <div className="space-y-2 border-b-[1.5px] border-[#111111] pb-4">
                <p className="text-xs font-mono font-bold text-[#F03D25]">
                  01 · CONSULTANT BACKGROUND
                </p>
                <h3 className="font-brutal text-2xl md:text-3xl font-bold uppercase tracking-tight text-[#111111]">
                  ACADEMIC &amp; REGULATORY CREDENTIALS
                </h3>
              </div>

              <p className="text-xs md:text-sm leading-relaxed text-[#262624]">
                Specializing in architectural problem solving, sustainable design
                principles, UBBL regulatory compliance, and multidisciplinary workflow
                coordination—translating client briefs into accurate construction plans.
              </p>

              {/* Education List */}
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wide text-[#111111]">
                  Education
                </p>
                <div className="divide-y divide-[#111111]/20 border-y-[1.5px] border-[#111111] bg-[#FFFFFF]">
                  {EDUCATION_HISTORY.map((edu) => (
                    <div key={edu.qualification} className="p-3.5 space-y-0.5">
                      <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#111111]">
                        <span>{edu.qualification}</span>
                        <span className="font-mono text-[#F03D25] tabular-nums shrink-0">
                          {edu.year}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#52524E]">
                        {edu.institution} · {edu.campus}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications List */}
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wide text-[#111111]">
                  Certifications &amp; Registration
                </p>
                <ul className="space-y-2 text-xs text-[#262624] bg-[#FFFFFF] border-[1.5px] border-[#111111] p-4">
                  {ARCHITECT_CREDENTIALS.map((cred, idx) => (
                    <li key={cred} className="flex items-start gap-2.5">
                      <span className="font-mono font-bold text-[#F03D25] tabular-nums shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{cred}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Working Experience Column (7 cols) */}
            <div
              id="working-experience"
              className="lg:col-span-7 p-6 md:p-10 bg-[#FFFFFF] space-y-6 scroll-mt-16"
            >
              <div className="flex flex-wrap items-end justify-between gap-3 border-b-[1.5px] border-[#111111] pb-4">
                <div className="space-y-1">
                  <p className="text-xs font-mono font-bold text-[#F03D25]">
                    02 · WORKING EXPERIENCE
                  </p>
                  <h3 className="font-brutal text-2xl md:text-3xl font-bold uppercase tracking-tight text-[#111111]">
                    PROFESSIONAL PRACTICE TIMELINE (2012 – PRESENT)
                  </h3>
                </div>
                <a
                  href={CONSULTANT_PROFILE.cvPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border-[1.5px] border-[#111111] bg-[#FFE100] text-xs font-bold hover:bg-[#F03D25] hover:text-[#FFFFFF] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>FULL CV (PDF)</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="divide-y-[1.5px] divide-[#111111] border-b-[1.5px] border-[#111111]">
                {EXPERIENCE_HISTORY.map((exp, idx) => (
                  <div
                    key={`${exp.company}-${exp.period}`}
                    className="py-4 first:pt-0 grid grid-cols-1 md:grid-cols-12 gap-3 items-start"
                  >
                    <div className="md:col-span-4 space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-[#F03D25] tabular-nums">
                          0{idx + 1}
                        </span>
                        <span className="text-xs font-mono font-semibold text-[#111111] tabular-nums">
                          {exp.period}
                        </span>
                      </div>
                      <p className="text-xs font-bold text-[#111111]">{exp.role}</p>
                      <p className="text-[11px] text-[#52524E]">{exp.location}</p>
                    </div>

                    <div className="md:col-span-8 space-y-1">
                      <p className="text-sm font-bold text-[#111111]">
                        {exp.company}{' '}
                        <span className="font-mono text-xs font-normal text-[#52524E]">
                          ({exp.regNo})
                        </span>
                      </p>
                      <p className="text-xs leading-relaxed text-[#262624]">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 03 · Collaborations Team Grid inside People Section */}
          <div
            id="collaborations"
            className="border-t-[1.5px] border-[#111111] bg-[#F6F6F2] scroll-mt-16"
          >
            <div className="p-6 md:p-10 border-b-[1.5px] border-[#111111] flex flex-wrap items-end justify-between gap-4 bg-[#FFFFFF]">
              <div className="space-y-1">
                <p className="text-xs font-mono font-bold text-[#F03D25]">
                  03 · COLLABORATIONS TEAM
                </p>
                <h3 className="font-brutal text-2xl md:text-3xl font-bold uppercase tracking-tight text-[#111111]">
                  MULTIDISCIPLINARY CONSULTANCY NETWORK
                </h3>
              </div>
              <span className="text-xs font-mono text-[#52524E]">
                ARCHITECTURAL · INTERIOR · STRUCTURAL · MEP · SUBMISSION PARTNERS
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {COLLABORATIONS_TEAM.map((partner, idx, arr) => {
                const isLast = idx === arr.length - 1;
                return (
                  <div
                    key={partner.index}
                    className={`p-5 flex flex-col justify-between space-y-4 bg-[#F6F6F2] border-[#111111] ${
                      !isLast ? 'border-b-[1.5px]' : 'border-b-0'
                    } ${idx < 4 ? 'md:border-b-[1.5px]' : 'md:border-b-0'} ${
                      idx < 3 ? 'lg:border-b-[1.5px]' : 'lg:border-b-0'
                    } ${idx % 2 === 0 ? 'md:border-r-[1.5px]' : 'md:border-r-0'} ${
                      idx % 3 !== 2 ? 'lg:border-r-[1.5px]' : 'lg:border-r-0'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2 border-b border-[#111111]/20 pb-2">
                        <span className="font-brutal text-3xl font-bold text-[#111111] tabular-nums">
                          {partner.index}
                        </span>
                        <span className="text-[11px] font-mono text-[#52524E] text-right">
                          {partner.location}
                        </span>
                      </div>

                      <div className="flex items-start gap-3">
                        {partner.logoSrc && (
                          <div className="w-12 h-12 shrink-0 border-[1.5px] border-[#111111] overflow-hidden bg-[#141414]">
                            <ArchitecturalImage
                              src={partner.logoSrc}
                              alt={partner.logoAlt ?? partner.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}
                        <div className="min-w-0">
                          <h4 className="text-sm font-bold text-[#111111] leading-snug">
                            {partner.name}
                          </h4>
                          <p className="text-[11px] font-semibold text-[#F03D25] mt-0.5 leading-snug">
                            {partner.discipline}
                          </p>
                        </div>
                      </div>

                      <p className="text-xs leading-relaxed text-[#262624]">
                        {partner.scope}
                      </p>

                      {partner.address && (
                        <address className="not-italic text-[11px] leading-snug text-[#262624] pt-2 border-t border-[#111111]/15">
                          {partner.address.map((line) => (
                            <span key={line} className="block">
                              {line}
                            </span>
                          ))}
                        </address>
                      )}

                      {(partner.email || partner.phone || partner.whatsapp) && (
                        <div className="pt-2 border-t border-[#111111]/15 space-y-1 text-[11px]">
                          {partner.email && (
                            <a
                              href={`mailto:${partner.email}`}
                              className="block font-semibold text-[#111111] hover:text-[#F03D25] transition-colors break-all"
                            >
                              {partner.email}
                            </a>
                          )}
                          {partner.phone && (
                            <a
                              href={`tel:${partner.phone.replace(/\s+/g, '')}`}
                              className="block font-mono text-[#111111] tabular-nums hover:text-[#F03D25] transition-colors"
                            >
                              Tel: {partner.phone}
                            </a>
                          )}
                          {partner.whatsapp && (
                            <a
                              href={`https://wa.me/${partner.whatsapp.replace(/[^\d]/g, '')}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-mono font-semibold text-[#111111] tabular-nums hover:text-[#F03D25] transition-colors"
                            >
                              <span>WhatsApp: {partner.whatsapp}</span>
                              <ArrowUpRight className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => scrollToSection('contact')}
                      className="inline-flex items-center justify-between gap-2 w-full px-3 py-2 border-[1.5px] border-[#111111] bg-[#FFFFFF] text-[11px] font-bold hover:bg-[#FFE100] transition-colors cursor-pointer"
                    >
                      <span>ENGAGE TEAM</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. BUILDING CONSULTANCY INQUIRY GRID */}
        <section id="contact" className="border-b-[1.5px] border-[#111111] bg-[#FFFFFF]">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 p-6 md:p-10 bg-[#F6F6F2] border-b-[1.5px] lg:border-b-0 lg:border-r-[1.5px] border-[#111111] flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <p className="text-xs font-mono text-[#F03D25]">
                  05 · M.YEATZ BUILDING CONSULTANT
                </p>
                <h2 className="font-brutal text-4xl md:text-5xl font-bold uppercase leading-[0.92] text-[#111111]">
                  START A PROJECT.
                </h2>
                <p className="text-sm leading-relaxed text-[#262624]">
                  Engage M.YEATZ Archstudio for residential, commercial, and
                  renovation building consultancy—from UBBL council submissions to
                  construction working drawings.
                </p>
              </div>

              <div className="divide-y divide-[#111111]/25 border-y-[1.5px] border-[#111111]">
                {STUDIO_OFFICES.map((office) => (
                  <div key={office.city} className="py-4 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-xs font-bold uppercase tracking-wide">
                        {office.city}
                      </h3>
                      <span className="text-xs font-mono text-[#52524E] tabular-nums">
                        {office.phone}
                      </span>
                    </div>
                    <p className="text-xs text-[#262624]">
                      {office.address}, {office.region}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 p-6 md:p-10 bg-[#FFFFFF]">
              {formSubmitted ? (
                <div className="h-full flex flex-col justify-center items-start space-y-5 py-10">
                  <div className="w-10 h-10 bg-[#FFE100] border-[1.5px] border-[#111111] flex items-center justify-center">
                    <Check className="w-5 h-5 text-[#111111]" />
                  </div>
                  <h3 className="font-brutal text-3xl font-bold uppercase text-[#111111]">
                    CONSULTANCY BRIEF RECEIVED
                  </h3>
                  <p className="text-sm leading-relaxed text-[#262624] max-w-md">
                    Thank you, {inquiryName}. M. Nor Hidayat at M.YEATZ Archstudio will
                    review your {inquiryDiscipline.toLowerCase()} scope and respond
                    within two business days.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFormSubmitted(false);
                      setInquiryBrief('');
                    }}
                    className="px-4 py-2.5 border-[1.5px] border-[#111111] bg-[#F6F6F2] text-xs font-bold hover:bg-[#FFE100] transition-colors cursor-pointer"
                  >
                    SUBMIT ANOTHER BRIEF
                  </button>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-bold text-[#111111]"
                      >
                        Full Name
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        value={inquiryName}
                        onChange={(e) => setInquiryName(e.target.value)}
                        placeholder="Ahmad Zaki"
                        className="w-full px-3.5 py-2.5 bg-[#F6F6F2] border-[1.5px] border-[#111111] text-sm text-[#111111] placeholder:text-[#7A7A75] focus:outline-none focus:bg-[#FFFFFF]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="inquiry-email"
                        className="block text-xs font-bold text-[#111111]"
                      >
                        Email Address
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        required
                        value={inquiryEmail}
                        onChange={(e) => setInquiryEmail(e.target.value)}
                        placeholder="client@domain.com"
                        className="w-full px-3.5 py-2.5 bg-[#F6F6F2] border-[1.5px] border-[#111111] text-sm text-[#111111] placeholder:text-[#7A7A75] focus:outline-none focus:bg-[#FFFFFF]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="inquiry-discipline"
                        className="block text-xs font-bold text-[#111111]"
                      >
                        Project Typology
                      </label>
                      <select
                        id="inquiry-discipline"
                        value={inquiryDiscipline}
                        onChange={(e) => setInquiryDiscipline(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-[#F6F6F2] border-[1.5px] border-[#111111] text-sm text-[#111111] focus:outline-none focus:bg-[#FFFFFF]"
                      >
                        <option value="Residential">Residential Architecture</option>
                        <option value="Commercial">Commercial &amp; Office</option>
                        <option value="Institutional">Institutional &amp; Civic</option>
                        <option value="Restoration">Renovation &amp; UBBL Submission</option>
                        <option value="Interior Architecture">Interior Architecture</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="inquiry-location"
                        className="block text-xs font-bold text-[#111111]"
                      >
                        Site Location &amp; Target Year
                      </label>
                      <input
                        id="inquiry-location"
                        type="text"
                        value={inquiryLocation}
                        onChange={(e) => setInquiryLocation(e.target.value)}
                        placeholder="Shah Alam, Selangor · 2026"
                        className="w-full px-3.5 py-2.5 bg-[#F6F6F2] border-[1.5px] border-[#111111] text-sm text-[#111111] placeholder:text-[#7A7A75] focus:outline-none focus:bg-[#FFFFFF]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="inquiry-brief"
                      className="block text-xs font-bold text-[#111111]"
                    >
                      Project Scope &amp; Drawing Requirements
                    </label>
                    <textarea
                      id="inquiry-brief"
                      rows={4}
                      required
                      value={inquiryBrief}
                      onChange={(e) => setInquiryBrief(e.target.value)}
                      placeholder="Describe site location, council submission scope, approximate built-up area, and timeline..."
                      className="w-full px-3.5 py-2.5 bg-[#F6F6F2] border-[1.5px] border-[#111111] text-sm text-[#111111] placeholder:text-[#7A7A75] focus:outline-none focus:bg-[#FFFFFF] resize-y"
                    />
                  </div>

                  {formError && (
                    <p
                      role="alert"
                      className="text-xs font-bold text-[#FFFFFF] bg-[#F03D25] border-[1.5px] border-[#111111] px-4 py-2.5"
                    >
                      {formError}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-3 px-6 py-3 bg-[#111111] text-[#FFFFFF] text-xs font-bold tracking-wide hover:bg-[#F03D25] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>SUBMIT CONSULTANCY BRIEF</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <p className="text-xs text-[#52524E]">
                      By submitting, you agree to our{' '}
                      <button
                        type="button"
                        onClick={() => setTermsOpen(true)}
                        className="font-semibold text-[#111111] underline underline-offset-4 hover:text-[#F03D25] cursor-pointer"
                      >
                        Terms &amp; Conditions
                      </button>
                      .
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* 6. SWISS NEO-BRUTALIST 3-CELL FOOTER STRIP */}
        <footer className="bg-[#F6F6F2]">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Vermilion CTA Cell */}
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="lg:col-span-3 bg-[#F03D25] text-[#111111] p-6 border-b-[1.5px] lg:border-b-0 lg:border-r-[1.5px] border-[#111111] flex items-end justify-between gap-4 text-left hover:bg-[#FFE100] transition-colors cursor-pointer"
            >
              <span className="text-sm font-bold leading-tight uppercase">
                LET&apos;S BUILD
                <br />
                SOMETHING
                <br />
                ENDURING.
              </span>
              <ArrowUpRight className="w-5 h-5 shrink-0" />
            </button>

            {/* Middle Monograph Newsletter Subscription Cell */}
            <div className="lg:col-span-6 p-6 border-b-[1.5px] lg:border-b-0 lg:border-r-[1.5px] border-[#111111] flex flex-col justify-center space-y-3 bg-[#FFFFFF]">
              <p className="text-xs font-bold uppercase tracking-wide text-[#111111]">
                SUBSCRIBE TO M.YEATZ CONSULTANCY UPDATES
              </p>
              {newsletterSubscribed ? (
                <p className="text-xs font-semibold text-[#111111] bg-[#FFE100] border border-[#111111] px-3 py-2 w-fit">
                  Subscribed — project dispatches will arrive at {newsletterEmail}.
                </p>
              ) : (
                <form
                  onSubmit={handleNewsletterSubmit}
                  noValidate
                  className="flex flex-col sm:flex-row items-stretch"
                >
                  <input
                    type="email"
                    aria-label="Newsletter email address"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="ENTER YOUR EMAIL"
                    className="flex-1 px-3.5 py-2.5 bg-[#F6F6F2] border-[1.5px] border-[#111111] text-xs font-mono text-[#111111] placeholder:text-[#7A7A75] focus:outline-none focus:bg-[#FFFFFF]"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-[#111111] text-[#FFFFFF] text-xs font-bold tracking-wide border-[1.5px] border-[#111111] sm:border-l-0 hover:bg-[#FFE100] hover:text-[#111111] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    SUBSCRIBE
                  </button>
                </form>
              )}
              {newsletterError && (
                <p className="text-xs font-semibold text-[#F03D25]" role="alert">
                  {newsletterError}
                </p>
              )}
            </div>

            {/* Right Follow Us & Copyright Cell */}
            <div className="lg:col-span-3 p-6 flex flex-col justify-between gap-4 bg-[#F6F6F2]">
              <p className="text-xs font-bold uppercase tracking-wide text-[#111111]">
                CONNECT
              </p>
              <div className="flex items-center gap-4 text-xs font-bold text-[#111111]">
                <a
                  href={CONSULTANT_PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F03D25] transition-colors"
                >
                  LI.
                </a>
                <a
                  href={CONSULTANT_PROFILE.cvPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F03D25] transition-colors"
                >
                  CV.
                </a>
                <a
                  href={`mailto:${CONSULTANT_PROFILE.email}`}
                  className="hover:text-[#F03D25] transition-colors"
                >
                  EM.
                </a>
                <a
                  href="#project"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('project');
                  }}
                  className="hover:text-[#F03D25] transition-colors"
                >
                  PJ.
                </a>
                <a
                  href="#people"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('people');
                  }}
                  className="hover:text-[#F03D25] transition-colors"
                >
                  PP.
                </a>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#52524E] tabular-nums">
                <span>© 2026 M.YEATZ BUILDING CONSULTANT</span>
                <button
                  type="button"
                  onClick={() => setTermsOpen(true)}
                  className="text-[#111111] font-semibold underline underline-offset-4 hover:text-[#F03D25] cursor-pointer"
                >
                  TERMS &amp; CONDITIONS
                </button>
              </div>
            </div>
          </div>
        </footer>
      </main>

      {/* SEAMLESS FULLSCREEN PROJECT LIGHTBOX */}
      <ProjectLightbox
        project={lightboxProject}
        totalCount={PORTFOLIO_PROJECTS.length}
        currentIndex={lightboxIndex >= 0 ? lightboxIndex : 0}
        onClose={() => setLightboxProjectId(null)}
        onPrev={handlePrevLightbox}
        onNext={handleNextLightbox}
        onInquire={handleInquireFromProject}
      />

      {/* BUILDING CONSULTANCY TERMS & CONDITIONS MODAL */}
      <TermsModal open={termsOpen} onClose={() => setTermsOpen(false)} />
    </div>
  );
}
