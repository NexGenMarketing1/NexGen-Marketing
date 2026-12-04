import { lazy, Suspense, useEffect, useState } from 'react';
import { CaseStudyItem, PageId } from './data/agencyData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { AboutPage } from './components/AboutPage';
import { ServicesPage } from './components/ServicesPage';
import { CaseStudiesPage } from './components/CaseStudiesPage';
import { ContactPage } from './components/ContactPage';
import { CaseStudyModal } from './components/CaseStudyModal';

const FullPage3DBackground = lazy(() =>
  import('./components/FullPage3DBackground').then((mod) => ({
    default: mod.FullPage3DBackground,
  }))
);

const PAGE_TITLES: Record<PageId, string> = {
  home: 'NexGen Marketing – All-in-One Digital Marketing & Web Agency',
  about: 'About Us & Leadership | NexGen Marketing',
  services: 'All-in-One Services & Personal Marketers | NexGen Marketing',
  'case-studies': 'Verified Case Studies & Results | NexGen Marketing',
  contact: 'Contact Us | NexGen Marketing',
};

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  if (['home', 'about', 'services', 'case-studies', 'contact'].includes(hash)) {
    return hash;
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() => getPageFromHash());
  const [prefilledService, setPrefilledService] = useState<string | undefined>(undefined);
  const [activeCaseStudy, setActiveCaseStudy] = useState<CaseStudyItem | null>(null);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getPageFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: PageId, service?: string) => {
    setPrefilledService(service);
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-[#040817] text-[#F4F7FC]">
      <Suspense fallback={null}>
        <FullPage3DBackground />
      </Suspense>

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

        <main className="flex-1">
          {currentPage === 'home' && (
            <HomePage
              onNavigate={handleNavigate}
              onSelectCaseStudy={setActiveCaseStudy}
            />
          )}
          {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
          {currentPage === 'services' && <ServicesPage onNavigate={handleNavigate} />}
          {currentPage === 'case-studies' && (
            <CaseStudiesPage
              onNavigate={handleNavigate}
              onSelectCaseStudy={setActiveCaseStudy}
            />
          )}
          {currentPage === 'contact' && <ContactPage prefilledService={prefilledService} />}
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>

      <CaseStudyModal
        study={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
