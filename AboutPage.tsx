import { ArrowUpRight } from 'lucide-react';
import { AGENCY_INFO, LEADERSHIP, PageId } from '../data/agencyData';
import { TiltCard3D } from './TiltCard3D';
import { LinkedInLogo, WhatsAppLogo } from './SocialBrandIcons';

interface AboutPageProps {
  onNavigate: (page: PageId, prefillService?: string) => void;
}

const METHODOLOGY_STEPS = [
  {
    step: '01',
    title: 'Audit & Unit Economics',
    description:
      'Before launching campaigns, we evaluate margins, customer lifetime value, existing pixel/GA4 tracking, and historical creative performance to establish clear break-even targets.',
  },
  {
    step: '02',
    title: 'Channel & Creative Architecture',
    description:
      'We match platform strengths to buyer intent—pairing Meta and TikTok storytelling with high-intent Google Search and conversion-focused landing pages.',
  },
  {
    step: '03',
    title: 'Disciplined Testing & Scale',
    description:
      'Weekly creative sprints, bid and audience refinements, and transparent reporting turn winning combinations into repeatable, profitable growth.',
  },
];

const TRUST_PRINCIPLES = [
  {
    title: 'Client-Owned Ad Accounts',
    detail: 'You retain full administrative ownership of your Meta Business Manager, Google Ads, TikTok Ads, and analytics assets at all times.',
  },
  {
    title: 'No Vanity Metric Smoke Screens',
    detail: 'Reporting focuses on qualified leads, pipeline velocity, cost per acquisition, and return on ad spend rather than inflated impressions.',
  },
  {
    title: 'International Market Readiness',
    detail: 'Campaign localization, multi-currency attribution awareness, and cross-border creative frameworks tailored for regional and global expansion.',
  },
  {
    title: 'Direct Executive Communication',
    detail: 'Structured weekly updates paired with responsive WhatsApp and email access directly with the leadership team overseeing your growth.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* Intro Header */}
      <section className="border-b border-sky-200/10">
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-medium tracking-[0.16em] text-[#38BDF8]">
                About NexGen Marketing
              </p>
              <h1
                className="mt-4 font-display font-semibold tracking-tight text-[#F4F7FC] text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)', lineHeight: 1.08 }}
              >
                Turning clicks into customers through accountable growth systems.
              </h1>
              <p className="mt-6 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
                NexGen Marketing was founded on a straightforward premise: digital marketing should operate as a transparent, all-in-one revenue engine. We unite Meta, TikTok, and Google paid acquisition, custom website design & development, SEO, and dedicated personal digital marketers under one accountable roof.
              </p>
            </div>

            <div className="flex justify-start lg:col-span-4 lg:justify-end">
              <TiltCard3D className="w-full max-w-[280px] overflow-hidden rounded-2xl border border-sky-400/25 bg-[#020512]/90 p-6 text-center shadow-[0_0_50px_-14px_rgba(56,189,248,0.3)]">
                <img
                  src={AGENCY_INFO.logoUrl}
                  alt="NexGen Marketing NGM Official Emblem"
                  referrerPolicy="no-referrer"
                  className="mx-auto h-36 w-36 rounded-full border border-[#38BDF8]/50 object-cover shadow-[0_0_28px_rgba(56,189,248,0.35)]"
                />
                <p className="mt-4 text-xs font-semibold tracking-wider text-[#38BDF8]">
                  Strategy · Ads · Growth
                </p>
                <p className="mt-1 text-xs text-[#94A3B8]">NexGen Marketing</p>
              </TiltCard3D>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership: Founder & Co-Founder with LinkedIn */}
      <section className="border-b border-sky-200/10 bg-[#060B1E]/65">
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.16em] text-[#38BDF8]">Leadership</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F4F7FC] text-balance sm:text-4xl">
              Founder-led strategy and hands-on campaign governance.
            </h2>
            <p className="mt-3 text-sm text-[#94A3B8]">
              Every client partnership is directly overseen by our Founder and Co-Founder.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {LEADERSHIP.map((leader) => (
              <TiltCard3D
                key={leader.role}
                className="flex flex-col justify-between rounded-2xl border border-sky-200/10 bg-[#0A1128]/90 p-7 transition-colors duration-200 hover:border-[#38BDF8]/45 sm:p-8"
              >
                <article className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
                      <div className="relative shrink-0">
                        <div
                          aria-hidden="true"
                          className="absolute -inset-1 rounded-full bg-gradient-to-tr from-[#2563EB]/50 to-[#38BDF8]/50 blur-md"
                        />
                        <img
                          src={leader.image}
                          alt={leader.imageAlt}
                          referrerPolicy="no-referrer"
                          className="relative h-32 w-32 rounded-full border-2 border-[#38BDF8]/55 object-cover object-top"
                        />
                      </div>

                      <div>
                        <p className="text-xs font-semibold tracking-wider text-[#38BDF8]">
                          {leader.role}
                        </p>
                        <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#F4F7FC]">
                          {leader.title}
                        </h3>
                        <p className="mt-1.5 text-xs text-[#94A3B8]">{leader.handle}</p>
                      </div>
                    </div>

                    <p className="mt-6 text-sm leading-relaxed text-[#94A3B8]">{leader.bio}</p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-sky-200/10 pt-4">
                    <p className="text-xs text-[#F4F7FC]">{leader.focus.join(' · ')}</p>
                    <a
                      href={leader.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-[#38BDF8]/35 bg-[#0F193B] px-4 py-2 text-xs font-semibold text-[#F4F7FC] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8] hover:bg-[#38BDF8] hover:text-[#040817] hover:shadow-[0_4px_18px_rgba(56,189,248,0.35)]"
                    >
                      <LinkedInLogo className="h-3.5 w-3.5" />
                      <span>LinkedIn</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </TiltCard3D>
            ))}
          </div>
        </div>
      </section>

      {/* Working Approach */}
      <section className="border-b border-sky-200/10">
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.16em] text-[#38BDF8]">
              Working Approach
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F4F7FC] text-balance sm:text-4xl">
              Three disciplined phases from audit to profitable scale.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {METHODOLOGY_STEPS.map((item) => (
              <TiltCard3D
                key={item.step}
                className="rounded-2xl border border-sky-200/10 bg-[#0A1128]/90 p-6 transition-colors duration-200 hover:border-[#38BDF8]/40"
              >
                <span className="font-mono text-sm tabular-nums text-[#38BDF8]">{item.step}.</span>
                <h3 className="mt-3 text-lg font-semibold text-[#F4F7FC]">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                  {item.description}
                </p>
              </TiltCard3D>
            ))}
          </div>
        </div>
      </section>

      {/* Why Businesses Trust Us */}
      <section className="bg-[#060B1E]/65">
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.16em] text-[#38BDF8]">
                Client Trust & Governance
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F4F7FC] text-balance sm:text-4xl">
                Why growing businesses trust NexGen Marketing with their acquisition budget.
              </h2>
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="btn-soft-primary inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#0EA5E9] px-6 py-2.5 text-sm font-semibold text-[#040817] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#7DD3FC] hover:to-[#38BDF8]"
                >
                  <span>Work With Us</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={AGENCY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-sky-200/15 bg-[#0A1128]/80 px-5 py-2.5 text-sm font-medium text-[#F4F7FC] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/60 hover:text-[#38BDF8]"
                >
                  <WhatsAppLogo className="h-4 w-4 text-[#38BDF8]" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
              {TRUST_PRINCIPLES.map((item) => (
                <TiltCard3D
                  key={item.title}
                  className="rounded-2xl border border-sky-200/10 bg-[#0A1128]/90 p-6 transition-colors duration-200 hover:border-[#38BDF8]/40"
                >
                  <h3 className="text-base font-semibold text-[#F4F7FC]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">{item.detail}</p>
                </TiltCard3D>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
