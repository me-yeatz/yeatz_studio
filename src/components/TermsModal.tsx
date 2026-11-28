import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { CONSULTANT_PROFILE } from '../data/portfolioData';

interface TermsModalProps {
  open: boolean;
  onClose: () => void;
}

const TERMS_SECTIONS = [
  {
    index: '01',
    title: 'Scope of Building Consultancy Services',
    body: 'M.YEATZ Archstudio (Registration No. 003015124-P) provides architectural drafting, design development, 3D visualization, construction documentation, and technical consultancy aligned with agreed project briefs and fee proposals.',
  },
  {
    index: '02',
    title: 'Statutory & UBBL Compliance Submissions',
    body: 'All technical drawings prepared for local authority (PBT) and Uniform Building By-Laws (UBBL) compliance are executed with professional care based on site boundaries, surveys, and client-furnished title documents. Formal statutory approvals remain subject to respective municipal and agency rulings.',
  },
  {
    index: '03',
    title: 'Intellectual Property & Drawing Rights',
    body: 'All AutoCAD drawings, 3D models, technical details, and presentation boards created by M.YEATZ Archstudio remain the intellectual property of the practice until full settlement of consultancy fees, after which a non-transferable license is granted strictly for the commissioned site.',
  },
  {
    index: '04',
    title: 'Client Approvals, Revisions & Timelines',
    body: 'Schematic and tender stage sign-offs must be confirmed in writing prior to advancing to subsequent documentation phases. Material design changes requested after sign-off or authority submission may incur revised scheduling and additional fee adjustments.',
  },
  {
    index: '05',
    title: 'Site Verification & Third-Party Consultants',
    body: 'Structural engineering, M&E engineering, geotechnical testing, and licensed land surveying must be verified by appointed registered specialists. Dimensional checks on site remain the contractor’s responsibility prior to fabrication.',
  },
  {
    index: '06',
    title: 'Confidentiality & Governing Law',
    body: 'All client briefs, site records, and project correspondence are held in strict confidence. These Terms and Conditions are governed by and construed in accordance with the laws of Malaysia.',
  },
];

export function TermsModal({ open, onClose }: TermsModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/85 p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="terms-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#F6F6F2] text-[#111111] border-[2px] border-[#111111]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#FFE100] border-b-[1.5px] border-[#111111]">
          <div className="space-y-0.5">
            <p className="text-[11px] font-mono font-bold text-[#111111]">
              {CONSULTANT_PROFILE.studioName} ({CONSULTANT_PROFILE.regNumber})
            </p>
            <h2
              id="terms-modal-title"
              className="font-brutal text-2xl md:text-3xl font-bold uppercase tracking-tight text-[#111111]"
            >
              Terms &amp; Conditions
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Terms and Conditions"
            className="inline-flex items-center justify-center w-9 h-9 border-[1.5px] border-[#111111] bg-[#FFFFFF] text-[#111111] hover:bg-[#F03D25] hover:text-[#FFFFFF] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 md:p-8 bg-[#FFFFFF] divide-y-[1.5px] divide-[#111111]">
          {TERMS_SECTIONS.map((clause) => (
            <div
              key={clause.index}
              className="py-5 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-3"
            >
              <div className="sm:col-span-4 flex items-start gap-3">
                <span className="font-mono text-xs font-bold text-[#F03D25] pt-0.5 tabular-nums">
                  {clause.index}
                </span>
                <h3 className="text-sm font-bold text-[#111111]">{clause.title}</h3>
              </div>
              <p className="sm:col-span-8 text-xs md:text-sm leading-relaxed text-[#262624]">
                {clause.body}
              </p>
            </div>
          ))}
        </div>

        <div className="px-6 py-4 bg-[#F6F6F2] border-t-[1.5px] border-[#111111] flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs font-mono text-[#52524E]">
            Last updated 2026 · {CONSULTANT_PROFILE.email}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-[#111111] text-[#FFFFFF] text-xs font-bold tracking-wide hover:bg-[#F03D25] transition-colors cursor-pointer"
          >
            CLOSE
          </button>
        </div>
      </div>
    </div>
  );
}
