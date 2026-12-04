import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  AGENCY_INFO,
  CASE_STUDIES,
  CaseStudyItem,
  LEADERSHIP,
  PageId,
  PARTNERSHIP_STANDARDS,
  SERVICES,
  VERIFIED_RESULTS,
  WHY_CHOOSE_US,
} from '../data/agencyData';
import { ResilientImage } from './ResilientImage';
import { ServiceVisual } from './ServiceVisual';
import { TiltCard3D } from './TiltCard3D';
import {
  FacebookLogo,
  GmailLogo,
  InstagramLogo,
  LinkedInLogo,
  WhatsAppLogo,
} from './SocialBrandIcons';

interface HomePageProps {
  onNavigate: (page: PageId, prefillService?: string) => void;
  onSelectCaseStudy: (study: CaseStudyItem) => void;
}

const CAPABILITY_STRIP = [
  { label: 'Paid Acquisition', value: 'Meta · TikTok · Google Ads' },
  { label: 'Web & Tech', value: 'Custom Websites · E-Commerce · SEO' },
  { label: 'Dedicated Talent', value: 'Personal Digital Marketer 1-on-1' },
  { label: 'Leadership', value: 'Founder-Led Accountability' },
];

export function HomePage({ onNavigate, onSelectCaseStudy }: HomePageProps) {
  const featuredServices = SERVICES.filter((s) => s.featuredOnHome);

  return (
    <div>
      {/* 1. Hero Section floating over the Full-Page 3D WebGL Background */}
      <section className="relative border-b border-sky-200/10">
        <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Proposition Column */}
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="text-xs font-medium tracking-[0.16em] text-[#38BDF8]">
                  All-in-One Digital Growth Agency
                </p>

                <h1
                  className="mt-4 font-display font-semibold tracking-tight text-[#F4F7FC] text-balance"
                  style={{ fontSize: 'clamp(2.35rem, 4.3vw, 3.9rem)', lineHeight: 1.05 }}
                >
                  Turning clicks into customers across ads, web, and brand.
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
                  NexGen Marketing is your all-in-one growth partner—combining Meta, TikTok, and Google Ads with custom website development, SEO, and a dedicated personal digital marketer for your business.
                </p>

                {/* Soft Rounded CTAs with Glow */}
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="btn-soft-primary inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#0EA5E9] px-7 py-3 text-sm font-semibold text-[#040817] whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:from-[#7DD3FC] hover:to-[#38BDF8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
                  >
                    <span>Get Started</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-sky-200/15 bg-[#0A1128]/90 px-7 py-3 text-sm font-medium text-[#F4F7FC] whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/60 hover:text-[#38BDF8] hover:shadow-[0_6px_24px_-6px_rgba(56,189,248,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
                  >
                    <span>Our Services</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Direct Brand Logo Social & Contact Strip */}
                <div className="mt-7 flex flex-wrap items-center gap-2.5">
                  <a
                    href={AGENCY_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp NexGen Marketing"
                    className="inline-flex items-center gap-2 rounded-xl border border-sky-200/15 bg-[#0A1128]/90 px-3.5 py-2 text-xs font-medium text-[#F4F7FC] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/55 hover:text-[#38BDF8] hover:shadow-[0_0_20px_rgba(56,189,248,0.22)]"
                  >
                    <WhatsAppLogo className="h-4 w-4 text-[#38BDF8]" />
                    <span>WhatsApp</span>
                  </a>

                  <a
                    href={`mailto:${AGENCY_INFO.email}`}
                    aria-label="Email NexGen Marketing"
                    className="inline-flex items-center gap-2 rounded-xl border border-sky-200/15 bg-[#0A1128]/90 px-3.5 py-2 text-xs font-medium text-[#F4F7FC] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/55 hover:text-[#38BDF8] hover:shadow-[0_0_20px_rgba(56,189,248,0.22)]"
                  >
                    <GmailLogo className="h-4 w-4 text-[#38BDF8]" />
                    <span>Email</span>
                  </a>

                  <a
                    href={AGENCY_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="NexGen Marketing Facebook"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-sky-200/15 bg-[#0A1128]/90 text-[#F4F7FC] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/55 hover:text-[#38BDF8] hover:shadow-[0_0_20px_rgba(56,189,248,0.22)]"
                  >
                    <FacebookLogo className="h-4 w-4" />
                  </a>

                  <a
                    href={AGENCY_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="NexGen Marketing Instagram"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-sky-200/15 bg-[#0A1128]/90 text-[#F4F7FC] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/55 hover:text-[#38BDF8] hover:shadow-[0_0_20px_rgba(56,189,248,0.22)]"
                  >
                    <InstagramLogo className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="mt-8 border-t border-sky-200/10 pt-5 text-xs text-[#94A3B8]">
                <span>Paid Ads</span>
                <span className="mx-2 text-[#38BDF8]" aria-hidden="true">·</span>
                <span>Website Development</span>
                <span className="mx-2 text-[#38BDF8]" aria-hidden="true">·</span>
                <span>Personal Digital Marketer</span>
                <span className="mx-2 text-[#38BDF8]" aria-hidden="true">·</span>
                <span>SEO</span>
              </div>
            </div>

            {/* Right Column: Official NGM Banner + Verified Campaign Results */}
            <TiltCard3D className="flex flex-col justify-between overflow-hidden rounded-2xl border border-sky-400/25 bg-[#050A1B]/92 shadow-[0_0_70px_-18px_rgba(56,189,248,0.3)] lg:col-span-6">
              <div className="bg-[#020512] p-3 sm:p-4">
                <ResilientImage
                  src={AGENCY_INFO.bannerUrl}
                  alt="NexGen Marketing official banner featuring NGM logo, Facebook and Instagram Ads, Lead Generation, and Digital Marketing"
                  fallbackLabel="NexGen Marketing"
                  className="w-full rounded-xl object-contain"
                />
              </div>

              {/* Verified Campaign Highlights Strip */}
              <div className="grid grid-cols-2 gap-px border-t border-sky-200/10 bg-sky-200/10">
                {VERIFIED_RESULTS.map((stat) => (
                  <div key={stat.label} className="bg-[#080F26] px-5 py-4">
                    <p className="font-mono text-2xl font-semibold tabular-nums text-[#38BDF8]">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#F4F7FC]">{stat.label}</p>
                    <p className="mt-0.5 text-[11px] text-[#94A3B8]">{stat.subtext}</p>
                  </div>
                ))}
              </div>
            </TiltCard3D>
          </div>

          {/* 4-Column Capability Strip */}
          <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-sky-200/10 bg-sky-200/10 sm:grid-cols-2 lg:grid-cols-4">
            {CAPABILITY_STRIP.map((item) => (
              <div key={item.label} className="bg-[#080F26]/90 px-5 py-4">
                <p className="text-xs text-[#94A3B8]">{item.label}</p>
                <p className="mt-1 text-sm font-medium text-[#F4F7FC]">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Featured All-in-One Services (3D Perspective Tilt Bento Grid) */}
      <section className="border-b border-sky-200/10 bg-[#060B1E]/60">
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.16em] text-[#38BDF8]">
                All-in-One Agency Capabilities
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F4F7FC] text-balance sm:text-4xl">
                Ads, Website Development, SEO, and a Personal Digital Marketer in one place.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 self-start rounded-xl border border-sky-200/15 bg-[#0A1128]/90 px-5 py-2.5 text-sm font-medium text-[#38BDF8] whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/55 hover:text-[#7DD3FC] md:self-auto"
            >
              <span>View All 12 Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service, index) => {
              const isWide = index === 0 || index === 3;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: index * 0.05 }}
                  className={isWide ? 'lg:col-span-2' : 'lg:col-span-1'}
                >
                  <TiltCard3D className="group h-full rounded-2xl border border-sky-200/10 bg-[#0A1128]/88 p-6 transition-colors duration-200 hover:border-[#38BDF8]/45">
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
                        <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#F4F7FC]">
                          {service.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                          {service.description}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-sky-200/10 pt-4">
                        <span className="text-xs text-[#94A3B8]">{service.outcomeFocus}</span>
                        <button
                          type="button"
                          onClick={() => onNavigate('contact', service.title)}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#38BDF8]/12 px-3.5 py-1.5 text-xs font-semibold text-[#38BDF8] whitespace-nowrap transition-colors hover:bg-[#38BDF8] hover:text-[#040817]"
                        >
                          <span>Inquire</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </article>
                  </TiltCard3D>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Real Verified Case Studies & Client Results */}
      <section className="border-b border-sky-200/10">
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.16em] text-[#38BDF8]">
                Verified Client Projects & Results
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F4F7FC] text-balance sm:text-4xl">
                Real campaigns delivered across food, construction, and e-commerce.
              </h2>
              <p className="mt-3 text-sm text-[#94A3B8]">
                Inspect verified campaign metrics, ad spend breakdowns, and creative direction from recent client engagements.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('case-studies')}
              className="inline-flex items-center gap-2 self-start rounded-xl border border-sky-200/15 bg-[#0A1128]/90 px-5 py-2.5 text-sm font-medium text-[#38BDF8] whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/55 hover:text-[#7DD3FC] md:self-auto"
            >
              <span>View All Case Studies</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {CASE_STUDIES.map((study, idx) => (
              <motion.div
                key={study.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: idx * 0.06 }}
              >
                <TiltCard3D className="h-full overflow-hidden rounded-2xl border border-sky-200/10 bg-[#0A1128]/90 transition-colors duration-200 hover:border-[#38BDF8]/45">
                  <article className="flex h-full flex-col justify-between">
                    <div>
                      <div className="aspect-[16/10] w-full overflow-hidden border-b border-sky-200/10 bg-[#030718] p-2">
                        <ResilientImage
                          src={study.image}
                          alt={study.imageAlt}
                          fallbackLabel={study.title}
                          className="h-full w-full rounded-lg object-contain"
                        />
                      </div>
                      <div className="p-6">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
                          <span className="text-[#38BDF8]">{study.industry}</span>
                          <span aria-hidden="true">·</span>
                          <span>{study.duration}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{study.priceRange}</span>
                        </div>
                        <h3 className="mt-2 text-lg font-semibold text-[#F4F7FC]">{study.title}</h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">{study.summary}</p>
                      </div>
                    </div>

                    <div className="border-t border-sky-200/10 px-6 py-4">
                      <div className="grid grid-cols-3 gap-3 pb-4">
                        {study.metrics.map((metric) => (
                          <div key={metric.label}>
                            <p className="font-mono text-sm font-semibold tabular-nums text-[#38BDF8]">
                              {metric.value}
                            </p>
                            <p className="mt-0.5 text-[11px] leading-tight text-[#94A3B8]">
                              {metric.label}
                            </p>
                          </div>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectCaseStudy(study)}
                        className="inline-flex w-full items-center justify-between rounded-xl border border-sky-200/15 bg-[#0F193B]/90 px-4 py-2.5 text-xs font-medium text-[#F4F7FC] transition-colors hover:border-[#38BDF8]/55 hover:text-[#38BDF8]"
                      >
                        <span>View Full Case Study</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                </TiltCard3D>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Leadership Team (Founder & Co-Founder with LinkedIn) */}
      <section className="border-b border-sky-200/10 bg-[#060B1E]/60">
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.16em] text-[#38BDF8]">
                Agency Leadership
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F4F7FC] text-balance sm:text-4xl">
                Meet the Founder and Co-Founder leading your growth.
              </h2>
              <p className="mt-3 text-sm text-[#94A3B8]">
                Direct executive oversight on strategy, creative direction, web builds, and performance scaling.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex items-center gap-2 self-start rounded-xl border border-sky-200/15 bg-[#0A1128]/90 px-5 py-2.5 text-sm font-medium text-[#38BDF8] whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/55 hover:text-[#7DD3FC] md:self-auto"
            >
              <span>About NexGen Marketing</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {LEADERSHIP.map((leader, idx) => (
              <motion.div
                key={leader.role}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: idx * 0.08 }}
              >
                <TiltCard3D className="h-full rounded-2xl border border-sky-200/10 bg-[#0A1128]/90 p-7 transition-colors duration-200 hover:border-[#38BDF8]/45 sm:p-8">
                  <article className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
                        <div className="relative shrink-0">
                          <div
                            aria-hidden="true"
                            className="absolute -inset-1 rounded-full bg-gradient-to-tr from-[#2563EB]/55 to-[#38BDF8]/55 blur-md"
                          />
                          <img
                            src={leader.image}
                            alt={leader.imageAlt}
                            referrerPolicy="no-referrer"
                            className="relative h-28 w-28 rounded-full border-2 border-[#38BDF8]/60 object-cover object-top"
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold tracking-wider text-[#38BDF8]">
                            {leader.role}
                          </p>
                          <h3 className="mt-1 font-display text-2xl font-semibold text-[#F4F7FC]">
                            {leader.title}
                          </h3>
                          <p className="mt-1 text-xs text-[#94A3B8]">NexGen Marketing</p>
                        </div>
                      </div>

                      <p className="mt-5 text-sm leading-relaxed text-[#94A3B8]">{leader.bio}</p>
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
                        <span>LinkedIn Profile</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                </TiltCard3D>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us */}
      <section className="border-b border-sky-200/10">
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.16em] text-[#38BDF8]">
                Why NexGen Marketing
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F4F7FC] text-balance sm:text-4xl">
                Built for business owners who need an all-in-one revenue partner.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                Whether you need high-ROAS Meta & TikTok ads, a fast custom website, or a dedicated personal digital marketer running daily execution, everything stays aligned under one team.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
              {WHY_CHOOSE_US.map((pillar, idx) => (
                <motion.div
                  key={pillar.number}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1], delay: idx * 0.05 }}
                >
                  <TiltCard3D className="h-full rounded-2xl border border-sky-200/10 bg-[#0A1128]/88 p-6 transition-colors duration-200 hover:border-[#38BDF8]/40">
                    <span className="font-mono text-xs tabular-nums text-[#38BDF8]">
                      {pillar.number}.
                    </span>
                    <h3 className="mt-3 text-lg font-semibold text-[#F4F7FC]">{pillar.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                      {pillar.description}
                    </p>
                  </TiltCard3D>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Partnership Standards */}
      <section className="border-b border-sky-200/10 bg-[#060B1E]/60">
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.16em] text-[#38BDF8]">
              Partnership Standards
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F4F7FC] text-balance sm:text-4xl">
              Full account ownership, personal support, and transparent scaling.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PARTNERSHIP_STANDARDS.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1], delay: idx * 0.05 }}
              >
                <TiltCard3D className="flex h-full flex-col justify-between rounded-2xl border border-sky-200/10 bg-[#0A1128]/88 p-6 transition-colors duration-200 hover:border-[#38BDF8]/40">
                  <div>
                    <p className="text-xs font-medium text-[#38BDF8]">{item.pillar}</p>
                    <h3 className="mt-2 text-lg font-semibold text-[#F4F7FC]">{item.headline}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">{item.detail}</p>
                  </div>
                  <p className="mt-6 border-t border-sky-200/10 pt-4 text-xs text-[#94A3B8]">
                    {item.scope}
                  </p>
                </TiltCard3D>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Strong Final CTA Section */}
      <section>
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="rounded-2xl border border-[#38BDF8]/30 bg-gradient-to-br from-[#0F1B42]/92 via-[#09112B]/92 to-[#040817]/92 p-8 shadow-[0_0_80px_-20px_rgba(56,189,248,0.28)] sm:p-12 lg:p-16">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="text-xs font-medium tracking-[0.16em] text-[#38BDF8]">
                  Start Your Growth Roadmap
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F4F7FC] text-balance sm:text-5xl">
                  Ready for paid ads, web development, or a personal digital marketer?
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                  Schedule a strategy call with NexGen Marketing or message us directly on WhatsApp to launch your next campaign or website.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="btn-soft-primary inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#0EA5E9] px-6 py-3 text-sm font-semibold text-[#040817] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#7DD3FC] hover:to-[#38BDF8]"
                >
                  <span>Schedule Consultation</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={AGENCY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-sky-200/15 bg-[#080F26]/90 px-6 py-3 text-sm font-medium text-[#F4F7FC] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/60 hover:text-[#38BDF8] hover:shadow-[0_6px_24px_-6px_rgba(56,189,248,0.28)]"
                >
                  <WhatsAppLogo className="h-4 w-4 text-[#38BDF8]" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
