import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { AGENCY_INFO, PageId } from '../data/agencyData';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'case-studies', label: 'Case Studies' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-sky-200/10 bg-[#040817]/94">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Logo & Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNav('home');
          }}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38BDF8]"
          aria-label="NexGen Marketing Home"
        >
          <img
            src={AGENCY_INFO.logoUrl}
            alt="NexGen Marketing NGM Logo"
            referrerPolicy="no-referrer"
            className="h-9 w-9 rounded-full border border-[#38BDF8]/50 object-cover shadow-[0_0_18px_rgba(56,189,248,0.35)] shrink-0"
          />
          <span className="font-display text-xl font-semibold tracking-tight text-[#F4F7FC]">
            {AGENCY_INFO.brandName}
          </span>
        </a>

        {/* Zone 2: 5 Clean Single-Line Navigation Links */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.id);
                }}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38BDF8] ${
                  isActive ? 'text-[#38BDF8]' : 'text-[#94A3B8] hover:text-[#F4F7FC]'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[1px] h-[2px] rounded-full bg-[#38BDF8] shadow-[0_0_10px_rgba(56,189,248,0.8)]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Soft Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('contact')}
            className="btn-soft-primary hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#0EA5E9] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#040817] whitespace-nowrap shrink-0 transition-all duration-200 hover:-translate-y-0.5 hover:from-[#7DD3FC] hover:to-[#38BDF8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
          >
            <span>Get Started</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-200/15 bg-[#0A1128]/80 text-[#F4F7FC] transition-colors hover:border-[#38BDF8]/50 md:hidden focus-visible:outline-2 focus-visible:outline-[#38BDF8]"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-sky-200/10 bg-[#070D24]/96 px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.id);
                  }}
                  className={`flex min-h-[44px] items-center justify-between rounded-xl px-3.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#38BDF8]/12 text-[#38BDF8]'
                      : 'text-[#F4F7FC] hover:bg-white/5'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="text-xs text-[#38BDF8]">Active</span>}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="btn-soft-primary mt-3 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#0EA5E9] px-4 py-2.5 text-sm font-semibold text-[#040817] transition-all hover:from-[#7DD3FC] hover:to-[#38BDF8]"
            >
              <span>Get Started</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
