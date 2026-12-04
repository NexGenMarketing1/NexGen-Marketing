import { AGENCY_INFO, LEADERSHIP, PageId } from '../data/agencyData';
import {
  FacebookLogo,
  GmailLogo,
  InstagramLogo,
  LinkedInLogo,
  WhatsAppLogo,
} from './SocialBrandIcons';

interface FooterProps {
  onNavigate: (page: PageId, prefillService?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-sky-200/10 bg-[#030614]/94 text-[#94A3B8]">
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-flex items-center gap-3 text-[#F4F7FC] focus-visible:outline-2 focus-visible:outline-[#38BDF8]"
            >
              <img
                src={AGENCY_INFO.logoUrl}
                alt="NexGen Marketing NGM Logo"
                referrerPolicy="no-referrer"
                className="h-10 w-10 rounded-full border border-[#38BDF8]/50 object-cover shadow-[0_0_20px_rgba(56,189,248,0.3)] shrink-0"
              />
              <span className="font-display text-xl font-semibold tracking-tight">
                {AGENCY_INFO.brandName}
              </span>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#94A3B8]">
              Strategy, Ads & Growth — Turning clicks into customers. All-in-one digital growth agency offering Meta Ads, TikTok Ads, Google Ads, SEO, Website Development, and Dedicated Personal Digital Marketers.
            </p>

            {/* Brand Logo Links */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href={AGENCY_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NexGen Marketing on Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-200/15 bg-[#0A1128] text-[#F4F7FC] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/60 hover:text-[#38BDF8] hover:shadow-[0_0_20px_rgba(56,189,248,0.28)]"
              >
                <FacebookLogo className="h-4 w-4" />
              </a>

              <a
                href={AGENCY_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NexGen Marketing on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-200/15 bg-[#0A1128] text-[#F4F7FC] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/60 hover:text-[#38BDF8] hover:shadow-[0_0_20px_rgba(56,189,248,0.28)]"
              >
                <InstagramLogo className="h-4 w-4" />
              </a>

              <a
                href={AGENCY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message NexGen Marketing on WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-200/15 bg-[#0A1128] text-[#38BDF8] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/60 hover:bg-[#38BDF8]/15 hover:shadow-[0_0_20px_rgba(56,189,248,0.32)]"
              >
                <WhatsAppLogo className="h-4 w-4" />
              </a>

              <a
                href={`mailto:${AGENCY_INFO.email}`}
                aria-label="Email NexGen Marketing"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-200/15 bg-[#0A1128] text-[#F4F7FC] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/60 hover:text-[#38BDF8] hover:shadow-[0_0_20px_rgba(56,189,248,0.28)]"
              >
                <GmailLogo className="h-4 w-4" />
              </a>

              {LEADERSHIP.map((leader) => (
                <a
                  key={leader.role}
                  href={leader.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${leader.role} on LinkedIn`}
                  title={`${leader.role} LinkedIn`}
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-sky-200/15 bg-[#0A1128] px-3 text-xs font-medium text-[#F4F7FC] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/60 hover:text-[#38BDF8] hover:shadow-[0_0_20px_rgba(56,189,248,0.28)]"
                >
                  <LinkedInLogo className="h-3.5 w-3.5 text-[#38BDF8]" />
                  <span>{leader.role}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Mirror */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#F4F7FC]">Agency</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { id: 'home' as PageId, label: 'Home' },
                { id: 'about' as PageId, label: 'About Us' },
                { id: 'services' as PageId, label: 'Services' },
                { id: 'case-studies' as PageId, label: 'Case Studies' },
                { id: 'contact' as PageId, label: 'Contact Us' },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="transition-colors hover:text-[#38BDF8]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact with Brand Logos */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-wider text-[#F4F7FC]">Direct Contact</h3>
            <div className="mt-4 space-y-3 text-sm">
              <a
                href={AGENCY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[#F4F7FC] transition-colors hover:text-[#38BDF8]"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#38BDF8]/12 text-[#38BDF8] shrink-0">
                  <WhatsAppLogo className="h-4 w-4" />
                </span>
                <span className="font-mono tabular-nums">{AGENCY_INFO.whatsappDisplay}</span>
              </a>

              <a
                href={`mailto:${AGENCY_INFO.email}`}
                className="flex items-center gap-3 text-[#94A3B8] transition-colors hover:text-[#F4F7FC]"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#38BDF8]/12 text-[#38BDF8] shrink-0">
                  <GmailLogo className="h-4 w-4" />
                </span>
                <span className="break-all">{AGENCY_INFO.email}</span>
              </a>

              <p className="pt-1 text-xs text-[#94A3B8]/80">{AGENCY_INFO.operatingHours}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-sky-200/10 pt-6 text-xs text-[#94A3B8] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {AGENCY_INFO.brandName}. All rights reserved.</p>
          <p>Strategy · Ads · Growth — Turning Clicks Into Customers</p>
        </div>
      </div>
    </footer>
  );
}
