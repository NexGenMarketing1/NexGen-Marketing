import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { PageId, ServiceCategory, SERVICES } from '../data/agencyData';
import { ServiceVisual } from './ServiceVisual';
import { TiltCard3D } from './TiltCard3D';

interface ServicesPageProps {
  onNavigate: (page: PageId, prefillService?: string) => void;
}

const CATEGORIES: ServiceCategory[] = [
  'All',
  'Paid Acquisition',
  'Web & Tech',
  'Personal Marketer',
  'Organic & Content',
];

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('All');

  const filteredServices =
    selectedCategory === 'All'
      ? SERVICES
      : SERVICES.filter((service) => service.category === selectedCategory);

  return (
    <div>
      {/* Services Header */}
      <section className="border-b border-sky-200/10">
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.16em] text-[#38BDF8]">
              All-in-One Growth Agency
            </p>
            <h1
              className="mt-4 font-display font-semibold tracking-tight text-[#F4F7FC] text-balance"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)', lineHeight: 1.08 }}
            >
              Twelve integrated services—from Paid Ads and Website Development to a Personal Digital Marketer.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#94A3B8]">
              Engage NexGen Marketing for individual channels, full custom website builds, or hire a dedicated personal digital marketer embedded directly with your business.
            </p>
          </div>

          {/* Interactive Soft Filter Controls */}
          <div className="mt-10 flex flex-wrap items-center gap-2.5" role="tablist" aria-label="Filter services by discipline">
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[42px] rounded-xl px-5 py-2 text-xs font-medium whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? 'btn-soft-primary bg-gradient-to-r from-[#38BDF8] to-[#0EA5E9] text-[#040817] font-semibold'
                      : 'border border-sky-200/15 bg-[#0A1128]/90 text-[#94A3B8] hover:border-[#38BDF8]/45 hover:text-[#F4F7FC]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="border-b border-sky-200/10 bg-[#060B1E]/60">
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => (
              <TiltCard3D
                key={service.id}
                className="group h-full rounded-2xl border border-sky-200/10 bg-[#0A1128]/90 p-6 transition-colors duration-200 hover:border-[#38BDF8]/45"
              >
                <article className="flex h-full flex-col justify-between">
                  <div>
                    <ServiceVisual
                      type={service.diagramType}
                      image={service.image}
                      alt={service.imageAlt || service.title}
                    />

                    <div className="mt-5 flex items-center gap-2 text-xs text-[#94A3B8]">
                      <span className="font-mono tabular-nums text-[#38BDF8]">{service.number}.</span>
                      <span aria-hidden="true">·</span>
                      <span>{service.category}</span>
                    </div>

                    <h2 className="mt-2 text-xl font-semibold tracking-tight text-[#F4F7FC]">
                      {service.title}
                    </h2>

                    <p className="mt-2 text-sm font-medium text-[#38BDF8]/95">{service.tagline}</p>

                    <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                      {service.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-sky-200/10 pt-4">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#F4F7FC]/85">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-sky-200/10 pt-4">
                    <p className="mb-3 text-xs text-[#94A3B8]">
                      Target outcome: <span className="text-[#F4F7FC]">{service.outcomeFocus}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => onNavigate('contact', service.title)}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#38BDF8]/40 bg-[#0F193B]/90 px-4 py-2 text-xs font-semibold text-[#F4F7FC] transition-all duration-200 hover:bg-gradient-to-r hover:from-[#38BDF8] hover:to-[#0EA5E9] hover:text-[#040817] hover:shadow-[0_6px_24px_-4px_rgba(56,189,248,0.4)]"
                    >
                      <span>Inquire About {service.shortTitle}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </TiltCard3D>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Consultation Prompt */}
      <section>
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#38BDF8]/25 bg-gradient-to-br from-[#0F1B42]/92 to-[#0A1128]/92 p-8 shadow-[0_0_60px_-20px_rgba(56,189,248,0.25)] sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#F4F7FC] sm:text-3xl">
                Need a full custom package or a dedicated personal marketer?
              </h2>
              <p className="mt-2 text-sm text-[#94A3B8]">
                Book a Digital Marketing Consultation and we will recommend the highest-leverage channels and website upgrades for your budget.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact', 'Dedicated Personal Digital Marketer')}
              className="btn-soft-primary inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#0EA5E9] px-6 py-3 text-sm font-semibold text-[#040817] whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:from-[#7DD3FC] hover:to-[#38BDF8]"
            >
              <span>Request Consultation</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
