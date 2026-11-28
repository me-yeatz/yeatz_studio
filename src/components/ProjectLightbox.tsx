import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { ArchitecturalProject } from '../data/portfolioData';
import { RestorationElevationSvg } from './ArchitecturalDrawings';

interface ProjectLightboxProps {
  project: ArchitecturalProject | null;
  totalCount: number;
  currentIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onInquire: (project: ArchitecturalProject) => void;
}

export function ProjectLightbox({
  project,
  totalCount,
  currentIndex,
  onClose,
  onPrev,
  onNext,
  onInquire,
}: ProjectLightboxProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrev();
      if (event.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/85 p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-project-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl max-h-[92vh] overflow-y-auto bg-[#F6F6F2] text-[#111111] border-[2px] border-[#111111]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-3.5 bg-[#F6F6F2] border-b-[1.5px] border-[#111111]">
          <div className="flex items-center gap-3 text-xs font-mono tabular-nums text-[#111111]">
            <span className="bg-[#FFE100] px-2 py-0.5 border border-[#111111] font-bold">
              {project.index} / {String(totalCount).padStart(2, '0')}
            </span>
            <span>{project.discipline}</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">{project.location}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project dossier"
            className="inline-flex items-center justify-center w-9 h-9 border-[1.5px] border-[#111111] bg-[#FFFFFF] text-[#111111] hover:bg-[#F03D25] hover:text-[#FFFFFF] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Visual Frame */}
        <div className="border-b-[1.5px] border-[#111111] bg-[#141414]">
          <div className="w-full aspect-[16/9] max-h-[54vh] overflow-hidden">
            {project.imageSrc ? (
              <img
                src={project.imageSrc}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            ) : (
              <RestorationElevationSvg />
            )}
          </div>
        </div>

        {/* Architectural Dossier Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y-[1.5px] lg:divide-y-0 lg:divide-x-[1.5px] divide-[#111111]">
          <div className="lg:col-span-7 p-6 md:p-8 space-y-5 bg-[#FFFFFF]">
            <div className="space-y-1.5">
              <p className="text-xs font-mono text-[#52524E]">
                {project.discipline} · {project.location} · {project.year}
              </p>
              <h2
                id="lightbox-project-title"
                className="font-brutal text-3xl md:text-4xl font-bold tracking-tight text-[#111111] uppercase"
              >
                {project.title}
              </h2>
              <p className="text-xs font-semibold text-[#F03D25]">{project.role}</p>
            </div>

            <p className="text-[15px] leading-relaxed text-[#262624]">{project.narrative}</p>

            <div className="pt-2">
              <h3 className="text-xs font-bold tracking-wide text-[#111111] mb-3">
                Key Architectural Features
              </h3>
              <ul className="space-y-2 text-sm text-[#111111]">
                {project.keyFeatures.map((feature, i) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span className="font-mono text-xs font-bold text-[#F03D25] pt-0.5 tabular-nums">
                      0{i + 1}
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between bg-[#F6F6F2] space-y-6">
            <div className="space-y-5">
              <h3 className="text-xs font-bold tracking-wide text-[#111111]">
                Technical Specifications
              </h3>
              <dl className="divide-y divide-[#111111]/20 border-y-[1.5px] border-[#111111]">
                {project.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="py-3 flex items-center justify-between gap-4 text-sm"
                  >
                    <dt className="text-[#52524E]">{spec.label}</dt>
                    <dd className="font-semibold text-[#111111] text-right tabular-nums">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div>
                <h4 className="text-xs font-bold tracking-wide text-[#111111] mb-2">
                  Primary Material Palette
                </h4>
                <p className="text-sm text-[#262624]">{project.materials.join(' · ')}</p>
              </div>
            </div>

            <div className="pt-4 space-y-3">
              <button
                type="button"
                onClick={() => onInquire(project)}
                className="w-full py-3 px-5 bg-[#FFE100] border-[1.5px] border-[#111111] text-[#111111] text-xs font-bold tracking-wide hover:bg-[#F03D25] hover:text-[#FFFFFF] transition-colors cursor-pointer"
              >
                Start Similar Project
              </button>

              <div className="flex items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={onPrev}
                  className="inline-flex items-center gap-2 py-2 px-3 border-[1.5px] border-[#111111] bg-[#FFFFFF] text-xs font-semibold text-[#111111] hover:bg-[#111111] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Previous ({currentIndex === 0 ? totalCount : currentIndex})</span>
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  className="inline-flex items-center gap-2 py-2 px-3 border-[1.5px] border-[#111111] bg-[#FFFFFF] text-xs font-semibold text-[#111111] hover:bg-[#111111] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  <span>
                    Next ({currentIndex + 2 > totalCount ? 1 : currentIndex + 2})
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
