import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { CASE_STUDIES, CaseStudyItem, PageId } from '../data/agencyData';
import { ResilientImage } from './ResilientImage';
import { TiltCard3D } from './TiltCard3D';

interface CaseStudiesPageProps {
  onNavigate: (page: PageId, prefillService?: string) => void;
  onSelectCaseStudy: (study: CaseStudyItem) => void;
}

type CaseFilter = 'All' | CaseStudyItem['category'];

const CASE_FILTERS: CaseFilter[] = ['All', 'Paid Social', 'Social & Content', 'E-Commerce'];

export function CaseStudiesPage({ onNavigate, onSelectCaseStudy }: CaseStudiesPageProps) {
  const [filter, setFilter] = useState<CaseFilter>('All');

  const visibleStudies =
    filter === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((study) => study.category === filter);

  return (
    <div>
      {/* Header */}
      <section className="border-b border-sky-200/10">
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.16em] text-[#38BDF8]">
              Verified Case Studies & Results
            </p>
            <h1
              className="mt-4 font-display font-semibold tracking-tight text-[#F4F7FC] text-balance"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)', lineHeight: 1.08 }}
            >
              Real client campaigns, verified metrics, and profitable outcomes.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#94A3B8]">
              Explore real campaign dashboards and brand transformations across Food & Beverage, Infrastructure Construction, and E-Commerce.
            </p>
          </div>

          {/* Soft Interactive Filter Tabs */}
          <div className="mt-10 flex flex-wrap items-center gap-2.5" role="tablist" aria-label="Filter case studies">
            {CASE_FILTERS.map((item) => {
              const isActive = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(item)}
                  className={`min-h-[42px] rounded-xl px-5 py-2 text-xs font-medium whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? 'btn-soft-primary bg-gradient-to-r from-[#38BDF8] to-[#0EA5E9] text-[#040817] font-semibold'
                      : 'border border-sky-200/15 bg-[#0A1128]/90 text-[#94A3B8] hover:border-[#38BDF8]/45 hover:text-[#F4F7FC]'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Case Studies Showcase */}
      <section className="border-b border-sky-200/10 bg-[#060B1E]/60">
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="space-y-8">
            {visibleStudies.map((study) => (
              <TiltCard3D
                key={study.id}
                maxTilt={3}
                className="overflow-hidden rounded-2xl border border-sky-200/10 bg-[#0A1128]/92 transition-colors duration-200 hover:border-[#38BDF8]/45"
              >
                <article className="grid lg:grid-cols-12">
                  <div className="flex items-center justify-center border-b border-sky-200/10 bg-[#030718] p-4 lg:col-span-5 lg:border-b-0 lg:border-r">
                    <ResilientImage
                      src={study.image}
                      alt={study.imageAlt}
                      fallbackLabel={study.title}
                      className="max-h-[360px] w-full rounded-xl object-contain"
                    />
                  </div>

                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
                        <span className="text-[#38BDF8]">{study.industry}</span>
                        <span aria-hidden="true">·</span>
                        <span>Duration: {study.duration}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">Budget Tier: {study.priceRange}</span>
                      </div>

                      <h2 className="mt-2 font-display text-2xl font-semibold text-[#F4F7FC] sm:text-3xl">
                        {study.title}
                      </h2>

                      <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">{study.summary}</p>

                      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                        {study.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs text-[#F4F7FC]/85">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 grid gap-4 border-t border-sky-200/10 pt-5 sm:grid-cols-3">
                        {study.metrics.map((metric) => (
                          <div key={metric.label} className="rounded-xl border border-sky-200/10 bg-[#060B1E]/90 p-3.5">
                            <p className="font-mono text-base font-semibold tabular-nums text-[#38BDF8]">
                              {metric.value}
                            </p>
                            <p className="mt-1 text-xs font-medium text-[#F4F7FC]">{metric.label}</p>
                            <p className="mt-0.5 text-[11px] text-[#94A3B8]">{metric.detail}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-sky-200/10 pt-5">
                      <p className="text-xs text-[#94A3B8]">
                        Services: <span className="text-[#F4F7FC]">{study.channels.join(' · ')}</span>
                      </p>
                      <div className="flex flex-wrap gap-3">
                        <button
                          type="button"
                          onClick={() => onSelectCaseStudy(study)}
                          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-sky-200/15 bg-[#080F26] px-4 py-2 text-xs font-medium text-[#F4F7FC] transition-all duration-200 hover:border-[#38BDF8]/60 hover:text-[#38BDF8]"
                        >
                          <span>Full Breakdown</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onNavigate('contact', study.channels[0])}
                          className="btn-soft-primary inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#0EA5E9] px-5 py-2 text-xs font-semibold text-[#040817] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#7DD3FC] hover:to-[#38BDF8]"
                        >
                          <span>Request Similar Result</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              </TiltCard3D>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
