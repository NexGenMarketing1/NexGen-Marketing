import { useEffect } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { CaseStudyItem, PageId } from '../data/agencyData';
import { ResilientImage } from './ResilientImage';

interface CaseStudyModalProps {
  study: CaseStudyItem | null;
  onClose: () => void;
  onNavigate: (page: PageId, prefillService?: string) => void;
}

export function CaseStudyModal({ study, onClose, onNavigate }: CaseStudyModalProps) {
  useEffect(() => {
    if (!study) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [study, onClose]);

  if (!study) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#020512]/88 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-sky-400/25 bg-[#0A1128] shadow-[0_0_70px_-15px_rgba(56,189,248,0.3)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-sky-200/10 px-6 py-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
              <span className="text-[#38BDF8]">{study.industry}</span>
              <span aria-hidden="true">·</span>
              <span>{study.duration}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{study.priceRange}</span>
            </div>
            <h2
              id="case-study-modal-title"
              className="mt-1 font-display text-2xl font-semibold text-[#F4F7FC]"
            >
              {study.title}
            </h2>
            <p className="mt-0.5 text-xs text-[#94A3B8]">{study.clientName}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-200/15 text-[#94A3B8] transition-colors hover:border-[#38BDF8]/60 hover:text-[#F4F7FC]"
            aria-label="Close case study"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex items-center justify-center overflow-hidden rounded-xl border border-sky-200/10 bg-[#030718] p-3">
            <ResilientImage
              src={study.image}
              alt={study.imageAlt}
              fallbackLabel={study.title}
              className="max-h-[380px] w-full rounded-lg object-contain"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {study.metrics.map((metric) => (
              <div key={metric.label} className="rounded-xl border border-sky-200/10 bg-[#0F193B] p-4">
                <p className="font-mono text-lg font-semibold tabular-nums text-[#38BDF8]">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs font-medium text-[#F4F7FC]">{metric.label}</p>
                <p className="mt-0.5 text-[11px] text-[#94A3B8]">{metric.detail}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="text-xs font-semibold tracking-wider text-[#38BDF8]">
                Campaign Situation & Goal
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">{study.challenge}</p>
            </div>
            <div>
              <h3 className="text-xs font-semibold tracking-wider text-[#38BDF8]">
                Execution & Optimization
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">{study.strategy}</p>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wider text-[#38BDF8]">
              Key Deliverables & Results
            </h3>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {study.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs text-[#F4F7FC]/90">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-sky-200/10 pt-5">
            <p className="text-xs text-[#94A3B8]">
              Services deployed:{' '}
              <span className="text-[#F4F7FC]">{study.channels.join(' · ')}</span>
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigate('contact', study.channels[0]);
              }}
              className="btn-soft-primary inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#0EA5E9] px-5 py-2 text-xs font-semibold text-[#040817] transition-all hover:from-[#7DD3FC] hover:to-[#38BDF8]"
            >
              <span>Launch a Similar Campaign</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
