import { FormEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Send,
} from 'lucide-react';
import { AGENCY_INFO, LEADERSHIP, SERVICES } from '../data/agencyData';
import {
  FacebookLogo,
  GmailLogo,
  InstagramLogo,
  LinkedInLogo,
  WhatsAppLogo,
} from './SocialBrandIcons';

interface ContactPageProps {
  prefilledService?: string;
}

interface FormState {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const BUDGET_TIERS = [
  'Under $1,500 / month',
  '$1,500 – $5,000 / month',
  '$5,000 – $15,000 / month',
  '$15,000+ / month',
  'One-Time Audit / Consultation',
];

export function ContactPage({ prefilledService }: ContactPageProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    company: '',
    service: prefilledService || SERVICES[0].title,
    budget: BUDGET_TIERS[1],
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledService) {
      setForm((prev) => ({ ...prev, service: prefilledService }));
    }
  }, [prefilledService]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid work or personal email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief overview of your goals (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const whatsappBriefUrl = `${AGENCY_INFO.whatsappUrl}?text=${encodeURIComponent(
    `Hello NexGen Marketing, my name is ${form.name || ''}${
      form.company ? ` from ${form.company}` : ''
    }. I am interested in ${form.service} (${form.budget}). ${form.message}`
  )}`;

  const mailtoUrl = `mailto:${AGENCY_INFO.email}?subject=${encodeURIComponent(
    `Growth Inquiry: ${form.service} — ${form.name || 'New Client'}`
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\nCompany / Website: ${
      form.company || 'N/A'
    }\nService: ${form.service}\nBudget: ${form.budget}\n\nProject Brief:\n${form.message}`
  )}`;

  return (
    <div>
      {/* Header */}
      <section className="border-b border-sky-200/10">
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.16em] text-[#38BDF8]">
              Contact NexGen Marketing
            </p>
            <h1
              className="mt-4 font-display font-semibold tracking-tight text-[#F4F7FC] text-balance"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)', lineHeight: 1.08 }}
            >
              Start a conversation about your next growth phase.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#94A3B8]">
              Share your business objectives below, or message our leadership team directly via WhatsApp, Gmail, Facebook, or Instagram.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="bg-[#060B1E]/65">
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Direct Channels Column with Brand Logos */}
            <aside className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-[#38BDF8]/30 bg-gradient-to-br from-[#0F1B42]/95 to-[#081029]/95 p-6 shadow-[0_0_60px_-20px_rgba(56,189,248,0.28)] sm:p-8">
                <p className="text-xs font-medium tracking-wider text-[#38BDF8]">
                  Fastest Response
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-[#F4F7FC]">
                  Chat directly on WhatsApp
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                  Connect directly with NexGen Marketing on WhatsApp to discuss ad budgets, campaign timelines, or request a strategy review.
                </p>

                <a
                  href={AGENCY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-soft-primary mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#0EA5E9] px-5 py-3 text-sm font-semibold text-[#040817] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#7DD3FC] hover:to-[#38BDF8]"
                >
                  <WhatsAppLogo className="h-4 w-4" />
                  <span className="font-mono tabular-nums">{AGENCY_INFO.whatsappDisplay}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="rounded-2xl border border-sky-200/10 bg-[#0A1128]/92 p-6 sm:p-8 space-y-6">
                <div>
                  <h3 className="text-xs font-semibold tracking-wider text-[#38BDF8]">
                    Official Email
                  </h3>
                  <a
                    href={`mailto:${AGENCY_INFO.email}`}
                    className="mt-3 flex items-center justify-between rounded-xl border border-sky-200/10 bg-[#060B1E]/90 px-4 py-3 text-sm text-[#F4F7FC] transition-all duration-200 hover:border-[#38BDF8]/55 hover:text-[#38BDF8] hover:shadow-[0_0_20px_rgba(56,189,248,0.18)]"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#38BDF8]/12 text-[#38BDF8] shrink-0">
                        <GmailLogo className="h-4 w-4" />
                      </span>
                      <span className="truncate">{AGENCY_INFO.email}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>

                <div className="border-t border-sky-200/10 pt-5">
                  <h3 className="text-xs font-semibold tracking-wider text-[#38BDF8]">
                    Official Social Channels
                  </h3>
                  <div className="mt-3 space-y-3">
                    <a
                      href={AGENCY_INFO.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-sky-200/10 bg-[#060B1E]/90 px-4 py-3 text-sm text-[#F4F7FC] transition-all duration-200 hover:border-[#38BDF8]/55 hover:text-[#38BDF8] hover:shadow-[0_0_20px_rgba(56,189,248,0.18)]"
                    >
                      <span className="flex items-center gap-3">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#38BDF8]/12 text-[#38BDF8] shrink-0">
                          <FacebookLogo className="h-4 w-4" />
                        </span>
                        <span>Facebook · @nexgenmarketing1.0</span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>

                    <a
                      href={AGENCY_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-sky-200/10 bg-[#060B1E]/90 px-4 py-3 text-sm text-[#F4F7FC] transition-all duration-200 hover:border-[#38BDF8]/55 hover:text-[#38BDF8] hover:shadow-[0_0_20px_rgba(56,189,248,0.18)]"
                    >
                      <span className="flex items-center gap-3">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#38BDF8]/12 text-[#38BDF8] shrink-0">
                          <InstagramLogo className="h-4 w-4" />
                        </span>
                        <span>Instagram · @nexgenmarketing1.0</span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>

                    {LEADERSHIP.map((leader) => (
                      <a
                        key={leader.role}
                        href={leader.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between rounded-xl border border-sky-200/10 bg-[#060B1E]/90 px-4 py-3 text-sm text-[#F4F7FC] transition-all duration-200 hover:border-[#38BDF8]/55 hover:text-[#38BDF8] hover:shadow-[0_0_20px_rgba(56,189,248,0.18)]"
                      >
                        <span className="flex items-center gap-3">
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#38BDF8]/12 text-[#38BDF8] shrink-0">
                            <LinkedInLogo className="h-4 w-4" />
                          </span>
                          <span>{leader.role} LinkedIn</span>
                        </span>
                        <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>

                <div className="border-t border-sky-200/10 pt-5">
                  <p className="text-xs text-[#94A3B8]">{AGENCY_INFO.operatingHours}</p>
                </div>
              </div>
            </aside>

            {/* Right Interactive Project Form */}
            <div className="rounded-2xl border border-sky-200/10 bg-[#0A1128]/92 p-6 sm:p-8 lg:col-span-7">
              {submitted ? (
                <div className="py-6">
                  <div className="flex items-center gap-3 text-[#38BDF8]">
                    <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                    <h2 className="font-display text-2xl font-semibold text-[#F4F7FC]">
                      Your project brief is ready to send
                    </h2>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                    Thank you, <span className="text-[#F4F7FC] font-medium">{form.name}</span>. Your brief for{' '}
                    <span className="text-[#F4F7FC] font-medium">{form.service}</span> has been prepared. Send it directly via WhatsApp or your email app so our team can respond immediately.
                  </p>

                  <div className="mt-6 rounded-xl border border-sky-200/10 bg-[#060B1E]/90 p-4 text-xs text-[#94A3B8] space-y-1.5">
                    <p>
                      <span className="text-[#F4F7FC]">Service:</span> {form.service}
                    </p>
                    <p>
                      <span className="text-[#F4F7FC]">Budget Range:</span> {form.budget}
                    </p>
                    <p>
                      <span className="text-[#F4F7FC]">Reply Email:</span> {form.email}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={whatsappBriefUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-soft-primary inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#0EA5E9] px-5 py-2.5 text-sm font-semibold text-[#040817] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#7DD3FC] hover:to-[#38BDF8]"
                    >
                      <WhatsAppLogo className="h-4 w-4" />
                      <span>Send Brief via WhatsApp</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <a
                      href={mailtoUrl}
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-sky-200/15 bg-[#0F193B] px-5 py-2.5 text-sm font-medium text-[#F4F7FC] transition-all duration-200 hover:border-[#38BDF8]/60 hover:text-[#38BDF8]"
                    >
                      <GmailLogo className="h-4 w-4 text-[#38BDF8]" />
                      <span>Send via Email App</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="inline-flex min-h-[46px] items-center rounded-xl px-4 py-2.5 text-xs font-medium text-[#94A3B8] underline-offset-4 hover:text-[#F4F7FC] hover:underline"
                    >
                      Edit Brief
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-[#F4F7FC]">
                      Request a Strategy Proposal
                    </h2>
                    <p className="mt-1 text-sm text-[#94A3B8]">
                      Complete the fields below to outline your marketing priorities.
                    </p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-[#F4F7FC]">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => {
                          setForm({ ...form, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.name)}
                        className="mt-2 block w-full rounded-xl border border-sky-200/15 bg-[#040817]/90 px-4 py-2.5 text-sm text-[#F4F7FC] placeholder:text-[#94A3B8]/50 focus:border-[#38BDF8] focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-sky-300">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-[#F4F7FC]">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="you@company.com"
                        aria-invalid={Boolean(errors.email)}
                        className="mt-2 block w-full rounded-xl border border-sky-200/15 bg-[#040817]/90 px-4 py-2.5 text-sm text-[#F4F7FC] placeholder:text-[#94A3B8]/50 focus:border-[#38BDF8] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-sky-300">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-company" className="block text-xs font-medium text-[#F4F7FC]">
                        Business Name or Website
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        placeholder="https://yourbrand.com"
                        className="mt-2 block w-full rounded-xl border border-sky-200/15 bg-[#040817]/90 px-4 py-2.5 text-sm text-[#F4F7FC] placeholder:text-[#94A3B8]/50 focus:border-[#38BDF8] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-budget" className="block text-xs font-medium text-[#F4F7FC]">
                        Estimated Monthly Budget
                      </label>
                      <select
                        id="contact-budget"
                        value={form.budget}
                        onChange={(e) => setForm({ ...form, budget: e.target.value })}
                        className="mt-2 block w-full rounded-xl border border-sky-200/15 bg-[#040817]/90 px-4 py-2.5 text-sm text-[#F4F7FC] focus:border-[#38BDF8] focus:outline-none"
                      >
                        {BUDGET_TIERS.map((tier) => (
                          <option key={tier} value={tier}>
                            {tier}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-service" className="block text-xs font-medium text-[#F4F7FC]">
                      Primary Service of Interest
                    </label>
                    <select
                      id="contact-service"
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="mt-2 block w-full rounded-xl border border-sky-200/15 bg-[#040817]/90 px-4 py-2.5 text-sm text-[#F4F7FC] focus:border-[#38BDF8] focus:outline-none"
                    >
                      {SERVICES.map((service) => (
                        <option key={service.id} value={service.title}>
                          {service.number}. {service.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-medium text-[#F4F7FC]">
                      Project Goals & Timeline *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => {
                        setForm({ ...form, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: undefined });
                      }}
                      placeholder="Tell us about your product or service, target markets, and what outcomes you want over the next 90 days."
                      aria-invalid={Boolean(errors.message)}
                      className="mt-2 block w-full rounded-xl border border-sky-200/15 bg-[#040817]/90 px-4 py-2.5 text-sm text-[#F4F7FC] placeholder:text-[#94A3B8]/50 focus:border-[#38BDF8] focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-sky-300">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="btn-soft-primary inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#0EA5E9] px-6 py-3 text-sm font-semibold text-[#040817] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#7DD3FC] hover:to-[#38BDF8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Prepare & Submit Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
