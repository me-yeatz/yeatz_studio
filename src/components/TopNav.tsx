import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';

interface TopNavProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const PEOPLE_SUBLINKS = [
  { id: 'people', index: '01', label: 'Consultant & Software' },
  { id: 'consultant-background', index: '02', label: 'Consultant Background' },
  { id: 'working-experience', index: '03', label: 'Working Experience' },
  { id: 'collaborations', index: '04', label: 'Collaborations Team' },
];

export function TopNav({ activeSection, onNavigate }: TopNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [peopleMenuOpen, setPeopleMenuOpen] = useState(false);
  const [mobilePeopleOpen, setMobilePeopleOpen] = useState(false);
  const peopleDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!peopleMenuOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        peopleDropdownRef.current &&
        !peopleDropdownRef.current.contains(event.target as Node)
      ) {
        setPeopleMenuOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPeopleMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [peopleMenuOpen]);

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    setPeopleMenuOpen(false);
    setMobilePeopleOpen(false);
    onNavigate(id);
  };

  const renderNavLink = (id: string, label: string) => {
    const isActive = activeSection === id;
    return (
      <a
        key={id}
        href={`#${id}`}
        onClick={(e) => {
          e.preventDefault();
          handleLinkClick(id);
        }}
        className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] ${
          isActive ? 'text-[#F03D25]' : 'hover:text-[#F03D25]'
        }`}
      >
        {label}
        <span
          aria-hidden="true"
          className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#111111] transition-opacity duration-150 ${
            isActive ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </a>
    );
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F6F6F2] border-b-[1.5px] border-[#111111]">
      <div className="max-w-[1360px] mx-auto px-4 lg:px-6 h-14 flex items-center justify-between gap-8 border-x-[1.5px] border-[#111111]">
        {/* Zone 1: Single-line Bold Condensed Wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('hero');
          }}
          className="font-brutal text-2xl font-bold tracking-tight text-[#111111] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
        >
          M.YEATZ.
        </a>

        {/* Zone 2: HOME | PROJECT | ABOUT | PEOPLE (Dropdown) | CONTACT */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8 text-xs font-semibold tracking-wide text-[#111111] uppercase"
        >
          {renderNavLink('hero', 'Home')}
          {renderNavLink('project', 'Project')}
          {renderNavLink('about', 'About')}

          {/* People Dropdown Menu Button */}
          <div ref={peopleDropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setPeopleMenuOpen((prev) => !prev)}
              aria-expanded={peopleMenuOpen}
              aria-haspopup="true"
              className={`relative inline-flex items-center gap-1.5 py-1 uppercase whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] ${
                activeSection === 'people' || peopleMenuOpen
                  ? 'text-[#F03D25]'
                  : 'hover:text-[#F03D25]'
              }`}
            >
              <span>People</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  peopleMenuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
              <span
                aria-hidden="true"
                className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#111111] transition-opacity duration-150 ${
                  activeSection === 'people' ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </button>

            {peopleMenuOpen && (
              <div
                role="menu"
                aria-label="People section navigation"
                className="absolute left-0 top-full mt-3 w-64 bg-[#FFFFFF] border-[1.5px] border-[#111111] divide-y-[1.5px] divide-[#111111] z-50"
              >
                {PEOPLE_SUBLINKS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="menuitem"
                    onClick={() => handleLinkClick(item.id)}
                    className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left text-xs font-semibold text-[#111111] hover:bg-[#FFE100] transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="font-mono text-[11px] font-bold text-[#F03D25] tabular-nums">
                        {item.index}
                      </span>
                      <span className="normal-case">{item.label}</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {renderNavLink('contact', 'Contact')}
        </nav>

        {/* Zone 3: Signal Yellow Primary CTA Cell */}
        <div className="flex items-center gap-3 shrink-0 h-full">
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="hidden sm:inline-flex items-center justify-center gap-2 h-full px-5 bg-[#FFE100] text-[#111111] border-l-[1.5px] border-[#111111] -mr-4 lg:-mr-6 text-xs font-bold tracking-wide hover:bg-[#F03D25] hover:text-[#FFFFFF] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#111111] border-[1.5px] border-[#111111] hover:bg-[#FFE100] transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t-[1.5px] border-[#111111] bg-[#F6F6F2] px-6 py-4 space-y-2">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('hero');
            }}
            className={`block py-2.5 text-sm font-semibold uppercase border-b border-[#111111]/15 ${
              activeSection === 'hero' ? 'text-[#F03D25]' : 'text-[#111111]'
            }`}
          >
            Home
          </a>
          <a
            href="#project"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('project');
            }}
            className={`block py-2.5 text-sm font-semibold uppercase border-b border-[#111111]/15 ${
              activeSection === 'project' ? 'text-[#F03D25]' : 'text-[#111111]'
            }`}
          >
            Project
          </a>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('about');
            }}
            className={`block py-2.5 text-sm font-semibold uppercase border-b border-[#111111]/15 ${
              activeSection === 'about' ? 'text-[#F03D25]' : 'text-[#111111]'
            }`}
          >
            About
          </a>

          {/* Mobile People Accordion */}
          <div className="border-b border-[#111111]/15">
            <button
              type="button"
              onClick={() => setMobilePeopleOpen((prev) => !prev)}
              aria-expanded={mobilePeopleOpen}
              className="w-full py-2.5 flex items-center justify-between text-sm font-semibold uppercase text-[#111111] cursor-pointer"
            >
              <span>People</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  mobilePeopleOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {mobilePeopleOpen && (
              <div className="pl-3 pb-2 space-y-1">
                {PEOPLE_SUBLINKS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleLinkClick(item.id)}
                    className="w-full py-1.5 flex items-center gap-2 text-left text-xs font-medium text-[#262624] hover:text-[#F03D25] cursor-pointer"
                  >
                    <span className="font-mono text-[#F03D25]">{item.index}</span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('contact');
            }}
            className={`block py-2.5 text-sm font-semibold uppercase ${
              activeSection === 'contact' ? 'text-[#F03D25]' : 'text-[#111111]'
            }`}
          >
            Contact
          </a>

          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="mt-2 w-full py-2.5 px-4 text-xs font-bold bg-[#FFE100] border-[1.5px] border-[#111111] text-[#111111] cursor-pointer"
          >
            Start a Project
          </button>
        </div>
      )}
    </header>
  );
}
