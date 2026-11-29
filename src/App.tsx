import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, Menu, X } from 'lucide-react';
import {
  CV_PDF_URL,
  HERO_IMAGE_URL,
  NEWSLETTER_FORMSPREE_ENDPOINT,
  PROJECTS,
  PUBLICATIONS,
  SUBSTACK_HANDLE,
  SUBSTACK_URL,
  type ProjectCategory,
  type ProjectItem,
  type PublicationGroup,
} from './data/portfolio';

function SubstackMark({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z" />
    </svg>
  );
}

export default function App() {
  const [projectFilter, setProjectFilter] = useState<'all' | ProjectCategory>('all');
  const [pubFilter, setPubFilter] = useState<'published' | 'talks' | 'all'>('published');
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedSubstack, setCopiedSubstack] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<
    'idle' | 'submitting' | 'success' | 'error'
  >('idle');
  const [newsletterMessage, setNewsletterMessage] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState('');

  const matchesProjectFilter = (project: ProjectItem) =>
    projectFilter === 'all' ||
    project.category === projectFilter ||
    Boolean(project.secondaryCategories?.includes(projectFilter));

  const featuredProjects = PROJECTS.filter((p) => p.image !== null);
  const visibleFeatured = featuredProjects.filter(matchesProjectFilter);

  const visibleRepos = PROJECTS.filter(matchesProjectFilter);

  const visiblePublications =
    pubFilter === 'all'
      ? PUBLICATIONS
      : PUBLICATIONS.filter((p) => p.group === (pubFilter as PublicationGroup));

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveModalProject(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (activeModalProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeModalProject]);

  const handleCopySubstack = async () => {
    try {
      await navigator.clipboard.writeText(SUBSTACK_URL);
      setCopiedSubstack(true);
      window.setTimeout(() => setCopiedSubstack(false), 2000);
    } catch {
      setCopiedSubstack(false);
    }
  };

  const handleNewsletterSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanedEmail = newsletterEmail.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!cleanedEmail || !emailPattern.test(cleanedEmail)) {
      setNewsletterStatus('error');
      setNewsletterMessage('Please enter a valid email address.');
      return;
    }

    setNewsletterStatus('submitting');
    setNewsletterMessage('');

    if (NEWSLETTER_FORMSPREE_ENDPOINT) {
      try {
        const res = await fetch(NEWSLETTER_FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            email: cleanedEmail,
            source: 'winnie-hsiung.github.io',
          }),
        });

        if (!res.ok) {
          throw new Error('Submission failed');
        }

        setSubscribedEmail(cleanedEmail);
        setNewsletterEmail('');
        setNewsletterStatus('success');
        setNewsletterMessage('Subscribed — thank you for joining the newsletter.');
      } catch {
        setNewsletterStatus('error');
        setNewsletterMessage(
          'Could not submit right now. You can also subscribe directly on Substack.'
        );
      }
      return;
    }

    // Interactive preview flow when Formspree endpoint is not yet configured
    window.setTimeout(() => {
      setSubscribedEmail(cleanedEmail);
      setNewsletterEmail('');
      setNewsletterStatus('success');
      setNewsletterMessage(
        'Email captured in preview mode. Connect a Formspree endpoint to receive live signups, or follow directly on Substack.'
      );
    }, 180);
  };

  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-[#f6f8f7] text-[#101c1a]">
      {/* 3-Zone Top Bar Contract: Brand | 5 Nav Links | 1 Primary CTA */}
      <header className="sticky top-0 z-40 border-b border-[#101c1a]/11 bg-[#f6f8f7]/92 backdrop-blur-md">
        <div className="mx-auto flex h-14 md:h-16 w-full max-w-[1180px] items-center justify-between gap-4 md:gap-8 px-4 md:px-6">
          <a
            href="#top"
            className="font-[var(--font-display)] text-[1.1875rem] font-semibold tracking-[-0.02em] text-[#101c1a] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d7a6f]"
          >
            Winnie Hsiung
          </a>

          <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
            {[
              { href: '#work', label: 'Selected Work' },
              { href: '#publications', label: 'Publications' },
              { href: '#writing', label: 'Writing' },
              { href: '#cv', label: 'CV' },
              { href: '#contact', label: 'Contact' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 text-sm font-medium text-[#394d4a] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#101c1a] after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-[#0d7a6f] after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d7a6f]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="https://winnie-hsiung.github.io/Pharmacy-pill-id-game/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] md:min-h-[40px] items-center justify-center rounded-[10px] bg-[#0d7a6f] px-3.5 md:px-5 py-2 text-[0.8125rem] md:text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#095e55] active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d7a6f]"
            >
              Play RxBench
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-[10px] border border-[#101c1a]/11 bg-white text-[#101c1a]"
            >
              {mobileMenuOpen ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            id="mobile-drawer"
            aria-label="Mobile navigation"
            className="md:hidden border-t border-[#101c1a]/11 bg-white px-6 pt-4 pb-5"
          >
            <div className="flex flex-col">
              {[
                { href: '#work', label: 'Selected Work' },
                { href: '#publications', label: 'Publications' },
                { href: '#writing', label: 'Writing (Substack)' },
                { href: '#cv', label: 'Curriculum Vitae' },
                { href: '#contact', label: 'Contact' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center border-b border-[#101c1a]/11 text-[0.9375rem] font-medium text-[#101c1a]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={SUBSTACK_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center gap-2 border-b border-[#101c1a]/11 text-[0.9375rem] font-medium text-[#0d7a6f]"
              >
                <SubstackMark className="h-3.5 w-3.5" />
                <span>Substack ({SUBSTACK_HANDLE}) ↗</span>
              </a>
              <a
                href={CV_PDF_URL}
                download="CV_Shih-Yi_Hsiung.pdf"
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center text-[0.9375rem] font-medium text-[#101c1a]"
              >
                Download CV (PDF)
              </a>
            </div>
          </nav>
        )}
      </header>

      <main id="top">
        {/* Split-Screen Editorial Hero */}
        <section className="pt-7 pb-6 md:pt-12 md:pb-10">
          <div className="mx-auto w-full max-w-[1180px] px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] items-stretch gap-7 lg:gap-12">
              <div className="flex flex-col justify-between gap-7 py-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-[0.8125rem] font-medium text-[#596d69]">
                    <span>Ph.D. in Pharmacy</span>
                    <span aria-hidden="true">·</span>
                    <span>Postdoctoral Fellow, Soka University (Tokyo)</span>
                  </div>
                  <h1 className="mt-3 font-[var(--font-display)] text-[clamp(2.4rem,4.2vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#101c1a] [text-wrap:balance]">
                    Shih-Yi (Winnie) Hsiung
                  </h1>
                  <p className="mt-5 max-w-[54ch] text-[1.0625rem] leading-[1.65] text-[#394d4a]">
                    Computational biologist applying machine learning, glycoinformatics, and
                    multi-omics data integration on the Human Glycome Atlas Project—combining
                    wet-lab polysaccharide profiling with open-source biomedical NLP tools and
                    interactive web applications.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="#work"
                    className="inline-flex min-h-[40px] items-center justify-center rounded-[10px] bg-[#0d7a6f] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#095e55]"
                  >
                    Explore Selected Work
                  </a>
                  <a
                    href={CV_PDF_URL}
                    download="CV_Shih-Yi_Hsiung.pdf"
                    className="inline-flex min-h-[40px] items-center justify-center rounded-[10px] border border-[#101c1a]/22 bg-white px-5 py-2.5 text-sm font-semibold text-[#101c1a] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#101c1a] hover:bg-[#eef2f1]"
                  >
                    Download CV (PDF)
                  </a>
                  <a
                    href={SUBSTACK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border-b border-[#101c1a]/22 py-1.5 text-sm font-semibold text-[#101c1a] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#0d7a6f] hover:text-[#0d7a6f]"
                  >
                    <SubstackMark className="h-3.5 w-3.5 text-[#FF6719]" />
                    <span>Substack ↗</span>
                  </a>
                  <a
                    href="https://github.com/Winnie-Hsiung"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border-b border-[#101c1a]/22 py-1.5 text-sm font-semibold text-[#101c1a] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#0d7a6f] hover:text-[#0d7a6f]"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>

              <figure className="relative m-0 min-h-[260px] lg:min-h-[360px] aspect-[4/3] lg:aspect-auto overflow-hidden rounded-2xl border border-[#101c1a]/11 bg-[#e4eae8]">
                <img
                  src={HERO_IMAGE_URL}
                  alt="Translucent geometric hexagonal molecular sculpture beside clinical glassware on pale stone"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#101c1a]/80 via-[#101c1a]/25 to-transparent px-5 pt-7 pb-4 text-xs tracking-[0.01em] text-[#f3f7f6]">
                  The Human Glycome Atlas Project · Computational Glycoscience &amp; Biomedical AI
                </figcaption>
              </figure>
            </div>

            {/* Full-Width 4-Column Quantitative Proof Strip Below Split */}
            <div
              className="mt-10 grid grid-cols-2 lg:grid-cols-4 border-y border-[#101c1a]/11"
              aria-label="Research and software highlights"
            >
              <div className="border-r border-b lg:border-b-0 border-[#101c1a]/11 py-5 pr-4 lg:pr-6">
                <div className="font-[var(--font-mono)] text-2xl font-semibold tabular-nums leading-tight text-[#101c1a]">
                  6
                </div>
                <div className="mt-1 text-[0.8125rem] font-semibold text-[#394d4a]">
                  Published &amp; Accepted Works
                </div>
                <div className="mt-0.5 text-xs text-[#596d69]">
                  Glycobiology · Carbohydrate Polymers · Planta · CRC Press
                </div>
              </div>
              <div className="lg:border-r border-b lg:border-b-0 border-[#101c1a]/11 py-5 pl-4 lg:px-6">
                <div className="font-[var(--font-mono)] text-2xl font-semibold tabular-nums leading-tight text-[#101c1a]">
                  &gt;0.9
                </div>
                <div className="mt-1 text-[0.8125rem] font-semibold text-[#394d4a]">
                  Ph.D. Tissue Classification AUC
                </div>
                <div className="mt-0.5 text-xs text-[#596d69]">
                  AI-assisted polysaccharide structural profiling
                </div>
              </div>
              <div className="border-r border-[#101c1a]/11 py-5 pr-4 lg:px-6">
                <div className="font-[var(--font-mono)] text-2xl font-semibold tabular-nums leading-tight text-[#101c1a]">
                  500
                </div>
                <div className="mt-1 text-[0.8125rem] font-semibold text-[#394d4a]">
                  NIH Medications in RxBench
                </div>
                <div className="mt-0.5 text-xs text-[#596d69]">
                  56 drug classes · live browser &amp; PWA app
                </div>
              </div>
              <div className="py-5 pl-4 lg:pl-6">
                <div className="font-[var(--font-mono)] text-2xl font-semibold tabular-nums leading-tight text-[#101c1a]">
                  4
                </div>
                <div className="mt-1 text-[0.8125rem] font-semibold text-[#394d4a]">
                  Research Institutions
                </div>
                <div className="mt-0.5 text-xs text-[#596d69]">
                  Soka Univ · TMU · Academia Sinica · UC Berkeley
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 01. Selected Work & Interactive Filterable Showcase */}
        <section id="work" className="py-11 md:py-16">
          <div className="mx-auto w-full max-w-[1180px] px-4 md:px-6">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
              <div>
                <div className="text-[0.8125rem] font-medium text-[#0d7a6f]">
                  01. Software &amp; Research Tools
                </div>
                <h2 className="mt-1.5 font-[var(--font-display)] text-[clamp(1.75rem,2.8vw,2.25rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-[#101c1a] [text-wrap:balance]">
                  Selected Work
                </h2>
                <p className="mt-2 max-w-[60ch] text-[0.9375rem] text-[#596d69]">
                  Interactive applications built for pharmacy students and researchers alongside
                  open-source glycoinformatics and biomedical NLP pipelines.
                </p>
              </div>

              <div
                className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-[10px] border border-[#101c1a]/11 bg-[#eef2f1] p-1"
                role="tablist"
                aria-label="Filter projects by track"
              >
                {(
                  [
                    { key: 'all', label: 'All Work' },
                    { key: 'apps', label: 'Interactive Apps' },
                    { key: 'nlp', label: 'Glycoinformatics & NLP' },
                    { key: 'pipelines', label: 'Bio-Data Pipelines' },
                  ] as const
                ).map((tab) => {
                  const active = projectFilter === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setProjectFilter(tab.key)}
                      className={`min-h-[36px] rounded-[7px] px-3.5 py-2 text-[0.8125rem] whitespace-nowrap shrink-0 transition-colors duration-150 ${
                        active
                          ? 'bg-white font-semibold text-[#101c1a] shadow-[0_1px_2px_rgba(16,28,26,0.08)]'
                          : 'font-medium text-[#394d4a] hover:text-[#101c1a]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Featured Visual Bento Showcase */}
            {visibleFeatured.length > 0 && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {visibleFeatured.map((project) => {
                  const isFeatured = Boolean(project.featured);
                  return (
                    <article
                      key={project.id}
                      className={`group overflow-hidden rounded-2xl border border-[#101c1a]/11 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#101c1a]/22 ${
                        isFeatured
                          ? 'lg:col-span-12 grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]'
                          : 'lg:col-span-6 flex flex-col'
                      }`}
                    >
                      <div
                        className={`relative overflow-hidden bg-[#e4eae8] ${
                          isFeatured
                            ? 'min-h-[240px] lg:min-h-[320px] aspect-[16/10] lg:aspect-auto'
                            : 'aspect-[4/3]'
                        }`}
                      >
                        {project.image && (
                          <img
                            src={project.image}
                            alt={project.imageAlt}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        )}
                      </div>

                      <div
                        className={`flex flex-col justify-between gap-[18px] ${
                          isFeatured ? 'p-5 md:p-8' : 'p-5 md:p-6'
                        }`}
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#596d69]">
                            <span>{project.categoryLabel}</span>
                            <span aria-hidden="true">·</span>
                            <span>{isFeatured ? 'Pharmacy Education' : project.language}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-[var(--font-mono)] tabular-nums">
                              {project.year}
                            </span>
                          </div>
                          <h3
                            className={`mt-2 font-[var(--font-display)] font-semibold leading-[1.22] tracking-[-0.015em] text-[#101c1a] ${
                              isFeatured ? 'text-[clamp(1.6rem,2.3vw,2rem)]' : 'text-[1.45rem]'
                            }`}
                          >
                            {project.name}
                          </h3>
                          <p className="mt-2.5 text-[0.9375rem] leading-[1.6] text-[#394d4a]">
                            {isFeatured
                              ? 'An adaptive pharmacy exam trainer built around 500 real U.S. National Library of Medicine pill macro photographs across 56 drug classes, featuring a 2.1× inspection loupe and error-weighted spaced repetition.'
                              : project.shortDesc}
                          </p>
                          {isFeatured && (
                            <ul className="mt-3.5 flex flex-col gap-1.5 text-[0.84375rem] text-[#596d69]">
                              {project.highlights.slice(0, 3).map((item) => (
                                <li key={item} className="flex items-baseline gap-2">
                                  <span className="shrink-0 text-[#0d7a6f]" aria-hidden="true">
                                    —
                                  </span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-4 border-t border-[#101c1a]/11 pt-4">
                          {project.liveUrl && isFeatured && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[40px] items-center justify-center rounded-[10px] bg-[#0d7a6f] px-5 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#095e55]"
                            >
                              {project.liveLabel}
                            </a>
                          )}
                          {project.liveUrl && !isFeatured && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center py-1 text-[0.84375rem] font-semibold text-[#0d7a6f] whitespace-nowrap transition-colors hover:text-[#095e55]"
                            >
                              {project.liveLabel}
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => setActiveModalProject(project)}
                            className={`inline-flex items-center py-1 text-[0.84375rem] whitespace-nowrap transition-colors ${
                              project.liveUrl && !isFeatured
                                ? 'font-medium text-[#394d4a] hover:text-[#101c1a]'
                                : 'font-semibold text-[#0d7a6f] hover:text-[#095e55]'
                            }`}
                          >
                            Project Details
                          </button>
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center py-1 text-[0.84375rem] font-medium text-[#394d4a] whitespace-nowrap transition-colors hover:text-[#101c1a]"
                          >
                            {project.liveUrl ? 'GitHub ↗' : 'View Repository ↗'}
                          </a>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Complete Open-Source Repository Index */}
            <div id="index" className="mt-12">
              <div className="mb-4 flex items-baseline justify-between gap-4">
                <h3 className="font-[var(--font-display)] text-xl font-semibold text-[#101c1a]">
                  Complete Open-Source Code Index
                </h3>
                <span className="font-[var(--font-mono)] text-[0.8125rem] tabular-nums text-[#596d69]">
                  {visibleRepos.length}{' '}
                  {visibleRepos.length === 1 ? 'repository' : 'repositories'}
                </span>
              </div>

              <div className="border-t border-[#101c1a]/11">
                {visibleRepos.map((project) => (
                  <div
                    key={project.id}
                    className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1.85fr)_auto_auto] items-center gap-2 lg:gap-5 border-b border-[#101c1a]/11 px-1 lg:px-2 py-4 transition-colors duration-150 hover:bg-white/75"
                  >
                    <div className="min-w-0">
                      <button
                        type="button"
                        onClick={() => setActiveModalProject(project)}
                        className="text-left text-[0.9375rem] font-semibold text-[#101c1a] transition-colors hover:text-[#0d7a6f]"
                      >
                        {project.name}
                      </button>
                      <div className="mt-0.5 text-xs text-[#596d69]">{project.categoryLabel}</div>
                    </div>

                    <div className="min-w-0 text-sm text-[#394d4a]">{project.shortDesc}</div>

                    <div className="font-[var(--font-mono)] text-xs tabular-nums text-[#596d69] whitespace-nowrap">
                      {project.language} · {project.year}
                    </div>

                    <div className="mt-1 lg:mt-0 flex items-center justify-start lg:justify-end gap-3.5 whitespace-nowrap">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[0.84375rem] font-semibold text-[#0d7a6f] hover:text-[#095e55]"
                        >
                          Live ↗
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setActiveModalProject(project)}
                        className="text-[0.84375rem] font-medium text-[#394d4a] hover:text-[#101c1a]"
                      >
                        Details
                      </button>
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[0.84375rem] font-medium text-[#394d4a] hover:text-[#101c1a]"
                      >
                        GitHub ↗
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 02. Selected Articles & Publications */}
        <section
          id="publications"
          className="border-y border-[#101c1a]/11 bg-white py-11 md:py-16"
        >
          <div className="mx-auto w-full max-w-[1180px] px-4 md:px-6">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
              <div>
                <div className="text-[0.8125rem] font-medium text-[#0d7a6f]">
                  02. Publications &amp; Speaking
                </div>
                <h2 className="mt-1.5 font-[var(--font-display)] text-[clamp(1.75rem,2.8vw,2.25rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-[#101c1a] [text-wrap:balance]">
                  Selected Articles
                </h2>
                <p className="mt-2 max-w-[60ch] text-[0.9375rem] text-[#596d69]">
                  Peer-reviewed journal articles, book chapters, preprints, and conference talks
                  spanning computational glycoscience, machine learning, and palynology.
                </p>
              </div>

              <div
                className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-[10px] border border-[#101c1a]/11 bg-[#eef2f1] p-1"
                role="tablist"
                aria-label="Filter publications"
              >
                {(
                  [
                    { key: 'published', label: 'Published & Accepted (6)' },
                    { key: 'talks', label: 'Talks, Posters & In Prep (13)' },
                    { key: 'all', label: 'All (19)' },
                  ] as const
                ).map((tab) => {
                  const active = pubFilter === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setPubFilter(tab.key)}
                      className={`min-h-[36px] rounded-[7px] px-3.5 py-2 text-[0.8125rem] whitespace-nowrap shrink-0 transition-colors duration-150 ${
                        active
                          ? 'bg-white font-semibold text-[#101c1a] shadow-[0_1px_2px_rgba(16,28,26,0.08)]'
                          : 'font-medium text-[#394d4a] hover:text-[#101c1a]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-[#101c1a]/11">
              {visiblePublications.map((pub) => (
                <article
                  key={`${pub.year}-${pub.title}`}
                  className="grid grid-cols-1 lg:grid-cols-[96px_minmax(0,1fr)_auto] items-baseline gap-1.5 lg:gap-6 border-b border-[#101c1a]/11 px-1 lg:px-2 py-5 transition-colors duration-150 hover:bg-[#f6f8f7]/75"
                >
                  <div className="font-[var(--font-mono)] text-[0.8125rem] font-medium tabular-nums text-[#596d69] whitespace-nowrap">
                    {pub.year}
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#0d7a6f]">
                      <span>{pub.type}</span>
                      <span aria-hidden="true" className="font-medium text-[#596d69]">
                        ·
                      </span>
                      <span className="font-medium text-[#596d69]">{pub.venue}</span>
                    </div>
                    <h3 className="mt-1.5 font-[var(--font-display)] text-[1.125rem] font-semibold leading-[1.35] text-[#101c1a]">
                      {pub.title}
                    </h3>
                    <p className="mt-1.5 text-[0.84375rem] leading-[1.55] text-[#394d4a]">
                      {pub.authors.map((part, i) =>
                        typeof part === 'string' ? (
                          <span key={i}>{part}</span>
                        ) : (
                          <strong key={i} className="font-semibold text-[#101c1a]">
                            {part.me}
                          </strong>
                        )
                      )}
                    </p>
                  </div>

                  <div className="mt-1.5 lg:mt-0 whitespace-nowrap">
                    {pub.url && (
                      <a
                        href={pub.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-[0.84375rem] font-semibold text-[#0d7a6f] hover:text-[#095e55]"
                      >
                        {pub.urlLabel || 'View ↗'}
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>

            {/* Integrated Substack Writing & Essays Callout Band */}
            <div
              id="writing"
              className="mt-10 rounded-2xl border border-[#101c1a]/11 bg-[#f6f8f7] p-6 md:p-8 scroll-mt-24"
            >
              <div className="flex flex-wrap items-center justify-between gap-6">
                <div className="max-w-[60ch]">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#596d69]">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#0d7a6f]">
                      <SubstackMark className="h-3.5 w-3.5 text-[#FF6719]" />
                      <span>Substack Newsletter</span>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-[var(--font-mono)]">{SUBSTACK_HANDLE}</span>
                    <span aria-hidden="true">·</span>
                    <span>Essays &amp; Field Notes</span>
                  </div>
                  <h3 className="mt-2 font-[var(--font-display)] text-[clamp(1.35rem,2.2vw,1.7rem)] font-semibold leading-[1.2] tracking-[-0.015em] text-[#101c1a] [text-wrap:balance]">
                    Writing &amp; Research Reflections on Substack
                  </h3>
                  <p className="mt-2 text-[0.9375rem] leading-[1.6] text-[#394d4a]">
                    Alongside peer-reviewed manuscripts, I publish essays, commentary, and research
                    notes on Substack covering computational biology, glycomics, open science tools,
                    and academic life across Tokyo, Taipei, and California.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href={SUBSTACK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-[10px] bg-[#0d7a6f] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#095e55]"
                  >
                    <SubstackMark className="h-3.5 w-3.5" />
                    <span>Read on Substack ↗</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopySubstack}
                    className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-[10px] border border-[#101c1a]/22 bg-white px-4 py-2.5 text-sm font-semibold text-[#101c1a] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#101c1a] hover:bg-[#eef2f1]"
                  >
                    {copiedSubstack ? (
                      <>
                        <Check className="h-4 w-4 text-[#0d7a6f]" />
                        <span>URL Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-[#596d69]" />
                        <span>Copy Link</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Newsletter Email Signup Form */}
              <div className="mt-6 border-t border-[#101c1a]/11 pt-5">
                {newsletterStatus === 'success' ? (
                  <div
                    role="status"
                    className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#101c1a]"
                  >
                    <div className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0d7a6f]" aria-hidden="true" />
                      <div>
                        <span className="font-semibold text-[#101c1a]">{subscribedEmail}</span>
                        <span className="mx-1.5 text-[#596d69]" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-[#394d4a]">{newsletterMessage}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setNewsletterStatus('idle');
                        setNewsletterMessage('');
                        setSubscribedEmail('');
                      }}
                      className="text-[0.8125rem] font-semibold text-[#0d7a6f] whitespace-nowrap hover:text-[#095e55]"
                    >
                      Add another email
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleNewsletterSubmit}
                    noValidate
                    className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between"
                  >
                    <div>
                      <div className="text-sm font-semibold text-[#101c1a]">
                        Get new essays by email
                      </div>
                      <p className="mt-0.5 text-xs text-[#596d69]">
                        Occasional dispatches on glycoinformatics, biomedical AI, and open tools. No
                        spam.
                      </p>
                    </div>

                    <div className="flex w-full max-w-[440px] flex-col gap-2 sm:flex-row sm:items-center">
                      <label htmlFor="newsletter-email-input" className="sr-only">
                        Email address
                      </label>
                      <input
                        id="newsletter-email-input"
                        type="email"
                        name="email"
                        value={newsletterEmail}
                        onChange={(e) => {
                          setNewsletterEmail(e.target.value);
                          if (newsletterStatus === 'error') {
                            setNewsletterStatus('idle');
                            setNewsletterMessage('');
                          }
                        }}
                        placeholder="you@university.edu"
                        autoComplete="email"
                        required
                        aria-invalid={newsletterStatus === 'error'}
                        aria-describedby={
                          newsletterStatus === 'error' ? 'newsletter-error-msg' : undefined
                        }
                        className="min-h-[42px] w-full flex-1 rounded-[10px] border border-[#101c1a]/22 bg-white px-3.5 py-2 text-sm text-[#101c1a] placeholder:text-[#596d69]/75 transition-colors focus:border-[#0d7a6f] focus:outline-2 focus:outline-offset-0 focus:outline-[#0d7a6f]/30"
                      />
                      <button
                        type="submit"
                        disabled={newsletterStatus === 'submitting'}
                        className="inline-flex min-h-[42px] items-center justify-center rounded-[10px] bg-[#101c1a] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#0d7a6f] disabled:opacity-60"
                      >
                        {newsletterStatus === 'submitting' ? 'Subscribing…' : 'Subscribe'}
                      </button>
                    </div>
                  </form>
                )}

                {newsletterStatus === 'error' && newsletterMessage && (
                  <p
                    id="newsletter-error-msg"
                    role="alert"
                    className="mt-2.5 text-xs font-medium text-[#b42318]"
                  >
                    {newsletterMessage}
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 03. Curriculum Vitae */}
        <section id="cv" className="bg-[#f6f8f7] py-11 md:py-16">
          <div className="mx-auto w-full max-w-[1180px] px-4 md:px-6">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
              <div>
                <div className="text-[0.8125rem] font-medium text-[#0d7a6f]">
                  03. Curriculum Vitae
                </div>
                <h2 className="mt-1.5 font-[var(--font-display)] text-[clamp(1.75rem,2.8vw,2.25rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-[#101c1a] [text-wrap:balance]">
                  Experience, Education &amp; Skills
                </h2>
                <p className="mt-2 max-w-[60ch] text-[0.9375rem] text-[#596d69]">
                  Interdisciplinary training spanning computational biology, pharmacy, integrative
                  biology, and earth sciences across Japan, Taiwan, and the United States.
                </p>
              </div>

              <a
                href={CV_PDF_URL}
                download="CV_Shih-Yi_Hsiung.pdf"
                className="inline-flex min-h-[40px] items-center justify-center rounded-[10px] bg-[#0d7a6f] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#095e55]"
              >
                Download Full CV (PDF)
              </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] items-start gap-9 lg:gap-14">
              {/* Left Column: Research Experience & Education */}
              <div>
                <div>
                  <h3 className="mb-3.5 font-[var(--font-display)] text-[1.3rem] font-semibold text-[#101c1a]">
                    Research Experience
                  </h3>
                  <div className="border-t border-[#101c1a]/11">
                    <div className="border-b border-[#101c1a]/11 py-[18px]">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                        <h4 className="text-[0.96875rem] font-semibold text-[#101c1a]">
                          Postdoctoral Fellow — The Human Glycome Atlas Project (HGA)
                        </h4>
                        <span className="font-[var(--font-mono)] text-xs tabular-nums text-[#596d69] whitespace-nowrap">
                          Oct 2024 – Present
                        </span>
                      </div>
                      <div className="mt-1 text-[0.84375rem] font-medium text-[#0d7a6f]">
                        Soka University · Tokyo, Japan
                      </div>
                      <ul className="mt-2 flex flex-col gap-1 text-[0.84375rem] text-[#394d4a]">
                        {[
                          'Developing computational pipelines for human glycome data integration and analysis.',
                          'Implementing database frameworks correlating human glycan structures with genomic data.',
                          'Applying machine learning models to identify glycomic patterns across human tissues.',
                        ].map((bullet) => (
                          <li key={bullet} className="flex items-baseline gap-2">
                            <span className="shrink-0 text-[#0d7a6f]" aria-hidden="true">
                              —
                            </span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="border-b border-[#101c1a]/11 py-[18px]">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                        <h4 className="text-[0.96875rem] font-semibold text-[#101c1a]">
                          Research Assistant — Polysaccharides in Taiwanese Medicinal Plants
                        </h4>
                        <span className="font-[var(--font-mono)] text-xs tabular-nums text-[#596d69] whitespace-nowrap">
                          Feb 2021 – Jul 2024
                        </span>
                      </div>
                      <div className="mt-1 text-[0.84375rem] font-medium text-[#0d7a6f]">
                        Taipei Medical University · Taipei, Taiwan
                      </div>
                      <p className="mt-2 text-sm leading-[1.6] text-[#394d4a]">
                        Extracted and structurally profiled cell-wall polysaccharides from medicinal
                        plants using HPLC, HPAEC-PAD, MALDI-TOF MS, and machine learning classifiers.
                      </p>
                    </div>

                    <div className="border-b border-[#101c1a]/11 py-[18px]">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                        <h4 className="text-[0.96875rem] font-semibold text-[#101c1a]">
                          Research Assistant — Liquid-Liquid Phase Separation (LLPS)
                        </h4>
                        <span className="font-[var(--font-mono)] text-xs tabular-nums text-[#596d69] whitespace-nowrap">
                          Feb 2020 – Dec 2020
                        </span>
                      </div>
                      <div className="mt-1 text-[0.84375rem] font-medium text-[#0d7a6f]">
                        Institute of Biomedical Sciences, Academia Sinica · Taipei, Taiwan
                      </div>
                      <p className="mt-2 text-sm leading-[1.6] text-[#394d4a]">
                        Conducted bacterial transformation, recombinant protein expression, and
                        purification workflows supporting LLPS biophysical experiments.
                      </p>
                    </div>

                    <div className="border-b border-[#101c1a]/11 py-[18px]">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                        <h4 className="text-[0.96875rem] font-semibold text-[#101c1a]">
                          Graduate Student Researcher &amp; Instructor
                        </h4>
                        <span className="font-[var(--font-mono)] text-xs tabular-nums text-[#596d69] whitespace-nowrap">
                          Aug 2011 – Aug 2017
                        </span>
                      </div>
                      <div className="mt-1 text-[0.84375rem] font-medium text-[#0d7a6f]">
                        University of California, Berkeley &amp; UCMP · Visiting Scholar, Univ. of
                        Exeter (2014)
                      </div>
                      <ul className="mt-2 flex flex-col gap-1 text-[0.84375rem] text-[#394d4a]">
                        <li className="flex items-baseline gap-2">
                          <span className="shrink-0 text-[#0d7a6f]" aria-hidden="true">
                            —
                          </span>
                          <span>
                            Established Late Pleistocene pollen records across 120 Clear Lake
                            sediment cores (385 UCMP samples).
                          </span>
                        </li>
                        <li className="flex items-baseline gap-2">
                          <span className="shrink-0 text-[#0d7a6f]" aria-hidden="true">
                            —
                          </span>
                          <span>
                            Created a California native pollen reference atlas for 80 species
                            (University &amp; Jepson Herbaria) and analyzed 23{' '}
                            <em>Quercus</em> species via SEM.
                          </span>
                        </li>
                        <li className="flex items-baseline gap-2">
                          <span className="shrink-0 text-[#0d7a6f]" aria-hidden="true">
                            —
                          </span>
                          <span>
                            Digitized 950 California honeybee specimens (Essig Museum) and taught
                            Biology 1B lab &amp; discussion sections (2014–2017).
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="mt-10">
                  <h3 className="mb-3.5 font-[var(--font-display)] text-[1.3rem] font-semibold text-[#101c1a]">
                    Education
                  </h3>
                  <div className="border-t border-[#101c1a]/11">
                    <div className="border-b border-[#101c1a]/11 py-[18px]">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                        <h4 className="text-[0.96875rem] font-semibold text-[#101c1a]">
                          Ph.D. in Pharmacy
                        </h4>
                        <span className="font-[var(--font-mono)] text-xs tabular-nums text-[#596d69] whitespace-nowrap">
                          Jul 2024
                        </span>
                      </div>
                      <div className="mt-1 text-[0.84375rem] font-medium text-[#0d7a6f]">
                        Taipei Medical University · Taipei, Taiwan
                      </div>
                      <p className="mt-2 text-sm leading-[1.6] text-[#394d4a]">
                        Thesis:{' '}
                        <em>
                          AI-Assisted Structural Profiling of Polysaccharides for Plant Phylogeny
                          and Tissue-Specific Identification
                        </em>{' '}
                        — built novel structural pattern-recognition algorithms achieving &gt;0.9
                        AUC in tissue classification.
                      </p>
                    </div>

                    <div className="border-b border-[#101c1a]/11 py-[18px]">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                        <h4 className="text-[0.96875rem] font-semibold text-[#101c1a]">
                          M.A. in Integrative Biology
                        </h4>
                        <span className="font-[var(--font-mono)] text-xs tabular-nums text-[#596d69] whitespace-nowrap">
                          Aug 2017
                        </span>
                      </div>
                      <div className="mt-1 text-[0.84375rem] font-medium text-[#0d7a6f]">
                        University of California, Berkeley · California, USA
                      </div>
                      <p className="mt-2 text-sm leading-[1.6] text-[#394d4a]">
                        Research: Late Pleistocene pollen signals in Clear Lake, California and
                        morphological studies of California oak pollen.
                      </p>
                    </div>

                    <div className="border-b border-[#101c1a]/11 py-[18px]">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                        <h4 className="text-[0.96875rem] font-semibold text-[#101c1a]">
                          M.S. in Geology and Geophysics
                        </h4>
                        <span className="font-[var(--font-mono)] text-xs tabular-nums text-[#596d69] whitespace-nowrap">
                          Aug 2011
                        </span>
                      </div>
                      <div className="mt-1 text-[0.84375rem] font-medium text-[#0d7a6f]">
                        Texas A&amp;M University · College Station, Texas, USA
                      </div>
                      <p className="mt-2 text-sm leading-[1.6] text-[#394d4a]">
                        Thesis:{' '}
                        <em>Mid-Cretaceous palynoflora from central Mid-Pacific Ocean</em>.
                      </p>
                    </div>

                    <div className="border-b border-[#101c1a]/11 py-[18px]">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                        <h4 className="text-[0.96875rem] font-semibold text-[#101c1a]">
                          B.S. in Earth Science (Minor in Life Science)
                        </h4>
                        <span className="font-[var(--font-mono)] text-xs tabular-nums text-[#596d69] whitespace-nowrap">
                          Jun 2005
                        </span>
                      </div>
                      <div className="mt-1 text-[0.84375rem] font-medium text-[#0d7a6f]">
                        National Taiwan Normal University · Taipei, Taiwan
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Skills, Research Interests & Grants/Honors */}
              <aside aria-label="Technical skills, interests, and awards">
                <div>
                  <h3 className="mb-3.5 font-[var(--font-display)] text-[1.3rem] font-semibold text-[#101c1a]">
                    Technical Skills
                  </h3>

                  <div className="border-t border-[#101c1a]/11">
                    {[
                      {
                        heading: 'Programming & Data Analysis',
                        items:
                          'R · Python · SQL · Machine Learning · Deep Learning · Statistical Modeling · JavaScript / React · Progressive Web Apps',
                      },
                      {
                        heading: 'Bioinformatics & Glycomics',
                        items:
                          'Genomic Analysis · Structural Profiling · Sequence Analysis · Multi-Omics Data Integration · Biomedical NER · PubAnnotation · NCBI · KEGG · UniProt · dbCAN · GlyCosmos',
                      },
                      {
                        heading: 'Laboratory Techniques',
                        items:
                          'Polysaccharide Profiling · HPLC · HPAEC-PAD · MALDI-TOF MS · Protein Purification · Scanning Electron Microscopy (SEM)',
                      },
                      {
                        heading: 'Visualization & Design',
                        items: 'Data Visualization · Tilia · Adobe Photoshop · Scientific UI Design',
                      },
                    ].map((group) => (
                      <div key={group.heading} className="border-b border-[#101c1a]/11 py-4">
                        <div className="text-[0.8125rem] font-semibold text-[#101c1a]">
                          {group.heading}
                        </div>
                        <p className="mt-1 text-[0.84375rem] leading-[1.6] text-[#596d69]">
                          {group.items}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-10">
                  <h3 className="mb-3.5 font-[var(--font-display)] text-[1.3rem] font-semibold text-[#101c1a]">
                    Research Interests
                  </h3>
                  <ul className="flex flex-col gap-1.5 text-[0.84375rem] text-[#394d4a]">
                    {[
                      'AI & machine learning applications in healthcare and biomedical sciences',
                      'Computational analysis of glycan structures, polysaccharides, and sequences',
                      'Integrative multi-omics data modeling and biological pattern recognition',
                      'Computational approaches to understanding disease mechanisms',
                    ].map((interest) => (
                      <li key={interest} className="flex items-baseline gap-2">
                        <span className="shrink-0 text-[#0d7a6f]" aria-hidden="true">
                          —
                        </span>
                        <span>{interest}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-10">
                  <h3 className="mb-3.5 font-[var(--font-display)] text-[1.3rem] font-semibold text-[#101c1a]">
                    Peer Review &amp; Service
                  </h3>
                  <ul className="border-t border-[#101c1a]/11">
                    <li className="grid grid-cols-[76px_minmax(0,1fr)] gap-3 border-b border-[#101c1a]/11 py-[11px] text-[0.84375rem] text-[#394d4a]">
                      <span className="font-[var(--font-mono)] text-xs tabular-nums text-[#596d69] whitespace-nowrap">
                        2026
                      </span>
                      <span>
                        <strong className="font-semibold text-[#101c1a]">
                          ICML 2026 Workshop
                        </strong>
                        <span className="mx-1.5 text-[#596d69]" aria-hidden="true">
                          ·
                        </span>
                        <span>Reviewer</span>
                      </span>
                    </li>
                    <li className="grid grid-cols-[76px_minmax(0,1fr)] gap-3 border-b border-[#101c1a]/11 py-[11px] text-[0.84375rem] text-[#394d4a]">
                      <span className="font-[var(--font-mono)] text-xs text-[#596d69] whitespace-nowrap">
                        Journal
                      </span>
                      <span>
                        <strong className="font-semibold text-[#101c1a]">
                          Journal of Ethnopharmacology
                        </strong>
                        <span className="mx-1.5 text-[#596d69]" aria-hidden="true">
                          ·
                        </span>
                        <span>Peer Reviewer</span>
                      </span>
                    </li>
                    <li className="grid grid-cols-[76px_minmax(0,1fr)] gap-3 border-b border-[#101c1a]/11 py-[11px] text-[0.84375rem] text-[#394d4a]">
                      <span className="font-[var(--font-mono)] text-xs text-[#596d69] whitespace-nowrap">
                        Journal
                      </span>
                      <span>
                        <a
                          href="https://emerginginvestigators.org/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#101c1a] underline decoration-[#101c1a]/25 underline-offset-2 transition-colors hover:text-[#0d7a6f] hover:decoration-[#0d7a6f]"
                        >
                          Journal of Emerging Investigators ↗
                        </a>
                        <span className="mx-1.5 text-[#596d69]" aria-hidden="true">
                          ·
                        </span>
                        <span>Peer Reviewer</span>
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="mt-10">
                  <h3 className="mb-3.5 font-[var(--font-display)] text-[1.3rem] font-semibold text-[#101c1a]">
                    Selected Grants &amp; Honors
                  </h3>
                  <ul className="border-t border-[#101c1a]/11">
                    {[
                      {
                        year: '2015',
                        text: 'UCMP Graduate Student Research Grant — Clear Lake surface sample study',
                      },
                      {
                        year: '2012–2014',
                        text: 'Lawrence R. Heckard Endowment Fund, Jepson Herbarium — California plant & pollen collection',
                      },
                      {
                        year: '2012–2014',
                        text: 'UCMP & Integrative Biology Summer Graduate Student Research Awards (5× recipient)',
                      },
                      {
                        year: '2012',
                        text: 'UC Berkeley Graduate Division Non-Resident Tuition (NRST) Award',
                      },
                      {
                        year: '2006',
                        text: 'Award of Excellence, Ministry of Education & Taipei City Bureau of Education Teaching Materials Competitions · Certified Teacher (Taiwan, ROC)',
                      },
                    ].map((honor) => (
                      <li
                        key={`${honor.year}-${honor.text}`}
                        className="grid grid-cols-[76px_minmax(0,1fr)] gap-3 border-b border-[#101c1a]/11 py-[11px] text-[0.84375rem] text-[#394d4a]"
                      >
                        <span className="font-[var(--font-mono)] text-xs tabular-nums text-[#596d69] whitespace-nowrap">
                          {honor.year}
                        </span>
                        <span>{honor.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Collaboration & Contact Band */}
        <section id="contact" className="py-11 md:py-16">
          <div className="mx-auto w-full max-w-[1180px] px-4 md:px-6">
            <div className="flex flex-wrap items-center justify-between gap-7 rounded-2xl bg-[#0f2422] p-6 md:p-9 text-[#f4f7f6]">
              <div>
                <div className="text-[0.8125rem] font-medium text-[#6fd3c6]">
                  Open to Research Collaboration
                </div>
                <h2 className="mt-1.5 font-[var(--font-display)] text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold leading-[1.2] tracking-[-0.015em] text-white [text-wrap:balance]">
                  Let&apos;s collaborate on biomedical informatics, glycomics, or scientific
                  software.
                </h2>
                <p className="mt-2.5 max-w-[56ch] text-[0.9375rem] text-[#c5d6d2]">
                  Reach out via academic email (
                  <strong className="font-semibold text-white">hsiung@soka.ac.jp</strong> or{' '}
                  <strong className="font-semibold text-white">shsiung@berkeley.edu</strong>),
                  follow my essays on Substack, or connect on LinkedIn and GitHub.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="mailto:hsiung@soka.ac.jp"
                  className="inline-flex min-h-[42px] items-center justify-center rounded-[10px] bg-white px-5 py-2.5 text-sm font-semibold text-[#101c1a] whitespace-nowrap transition-colors duration-150 hover:bg-[#e7f3f1]"
                >
                  Email hsiung@soka.ac.jp
                </a>
                <a
                  href={SUBSTACK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-[10px] border border-white/24 px-[18px] py-2.5 text-sm font-medium text-[#f4f7f6] whitespace-nowrap transition-colors duration-150 hover:border-white/55 hover:bg-white/8"
                >
                  <SubstackMark className="h-3.5 w-3.5 text-[#FF6719]" />
                  <span>Substack ↗</span>
                </a>
                <a
                  href="https://linkedin.com/in/shihyi-hsiung-winnie"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center rounded-[10px] border border-white/24 px-[18px] py-2.5 text-sm font-medium text-[#f4f7f6] whitespace-nowrap transition-colors duration-150 hover:border-white/55 hover:bg-white/8"
                >
                  LinkedIn ↗
                </a>
                <a
                  href="https://github.com/Winnie-Hsiung"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center rounded-[10px] border border-white/24 px-[18px] py-2.5 text-sm font-medium text-[#f4f7f6] whitespace-nowrap transition-colors duration-150 hover:border-white/55 hover:bg-white/8"
                >
                  GitHub ↗
                </a>
                <a
                  href="https://twitter.com/anaslaaa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center rounded-[10px] border border-white/24 px-[18px] py-2.5 text-sm font-medium text-[#f4f7f6] whitespace-nowrap transition-colors duration-150 hover:border-white/55 hover:bg-white/8"
                >
                  X / @anaslaaa ↗
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#101c1a]/11 py-8 text-[0.8125rem] text-[#596d69]">
        <div className="mx-auto flex w-full max-w-[1180px] flex-wrap items-center justify-between gap-4 px-4 md:px-6">
          <div>
            © {currentYear} Shih-Yi (Winnie) Hsiung, Ph.D. · Soka University, Tokyo
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={CV_PDF_URL}
              download="CV_Shih-Yi_Hsiung.pdf"
              className="transition-colors hover:text-[#101c1a]"
            >
              CV (PDF)
            </a>
            <a
              href={SUBSTACK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#101c1a]"
            >
              <SubstackMark className="h-3 w-3 text-[#FF6719]" />
              <span>Substack</span>
            </a>
            <a
              href="https://winnie-hsiung.github.io/Pharmacy-pill-id-game/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#101c1a]"
            >
              RxBench
            </a>
            <a
              href="https://winnie-hsiung.github.io/glycovir-app/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#101c1a]"
            >
              glycovir-app
            </a>
            <a
              href="https://winnie-hsiung.github.io/Phd-postdoc-board/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#101c1a]"
            >
              PhD–Postdoc Board
            </a>
            <a
              href="https://github.com/Winnie-Hsiung"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#101c1a]"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/shihyi-hsiung-winnie"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#101c1a]"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>

      {/* Project Detail Lightbox Modal */}
      {activeModalProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveModalProject(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101c1a]/72 p-3 md:p-5 backdrop-blur-[4px]"
        >
          <div className="max-h-[90dvh] w-full max-w-[720px] overflow-y-auto rounded-2xl border border-[#101c1a]/11 bg-white text-[#101c1a] shadow-[0_24px_64px_rgba(0,0,0,0.28)]">
            {activeModalProject.image && (
              <div className="aspect-video w-full overflow-hidden bg-[#e4eae8]">
                <img
                  src={activeModalProject.image}
                  alt={activeModalProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <div className="p-5 md:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#596d69]">
                    <span>{activeModalProject.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeModalProject.language}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-[var(--font-mono)] tabular-nums">
                      {activeModalProject.year}
                    </span>
                  </div>
                  <h3
                    id="modal-title"
                    className="mt-1.5 font-[var(--font-display)] text-[1.65rem] font-semibold leading-[1.2] text-[#101c1a]"
                  >
                    {activeModalProject.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveModalProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[10px] border border-[#101c1a]/11 text-[#394d4a] transition-colors hover:bg-[#eef2f1] hover:text-[#101c1a]"
                >
                  <X className="h-[18px] w-[18px]" />
                </button>
              </div>

              <p className="mt-3.5 text-[0.95rem] leading-[1.65] text-[#394d4a]">
                {activeModalProject.longDesc}
              </p>

              <ul className="mt-[18px] flex flex-col gap-2 border-t border-[#101c1a]/11 pt-4 text-sm text-[#394d4a]">
                {activeModalProject.highlights.map((item) => (
                  <li key={item} className="flex items-baseline gap-2.5">
                    <span className="shrink-0 text-[#0d7a6f]" aria-hidden="true">
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#101c1a]/11 pt-[18px]">
                {activeModalProject.liveUrl && (
                  <a
                    href={activeModalProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center justify-center rounded-[10px] bg-[#0d7a6f] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#095e55]"
                  >
                    {activeModalProject.liveLabel || 'Open Live App ↗'}
                  </a>
                )}
                <a
                  href={activeModalProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    activeModalProject.liveUrl
                      ? 'inline-flex min-h-[40px] items-center justify-center rounded-[10px] border border-[#101c1a]/22 bg-white px-5 py-2.5 text-sm font-semibold text-[#101c1a] whitespace-nowrap transition-colors hover:border-[#101c1a] hover:bg-[#eef2f1]'
                      : 'inline-flex min-h-[40px] items-center justify-center rounded-[10px] bg-[#0d7a6f] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#095e55]'
                  }
                >
                  View on GitHub ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
