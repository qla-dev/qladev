import React, { useEffect, useState } from 'react';
import { Boxes, BriefcaseBusiness, CalendarDays, LayoutGrid, Menu, Phone, Ticket, User, Users, X } from 'lucide-react';
import { Language, Translations } from '../types';
import type { TechparkRoute } from './techpark/types';
import { LazyImage } from './LazyImage';
import { IntegrationsMenu } from './IntegrationsMenu';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  route: string;
  activeHomeSection?: string | null;
  t: Translations['nav'];
  primaryActionLabel: string;
  onNavigateHomeSection: (id: string) => void;
  onNavigateIntegration: (category: string, title: string) => void;
  onNavigateHomeTop: () => void;
  onNavigateRoute: (path: TechparkRoute) => void;
  onNavigateTechparkSection: (sectionId: string) => void;
  onPrimaryAction: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  setLang,
  route,
  activeHomeSection,
  t,
  primaryActionLabel,
  onNavigateHomeSection,
  onNavigateIntegration,
  onNavigateHomeTop,
  onNavigateRoute,
  onNavigateTechparkSection,
  onPrimaryAction,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isHomeRoute = route === '/';
  const isTechparkRoute = route.startsWith('/techpark');
  const techparkPeopleCount = '0/15';
  const showMobileMainBottomNav = isHomeRoute;
  const showMobileTechparkBottomNav = isTechparkRoute;
  const logoSrc = isTechparkRoute ? '/logo-techpark.png' : '/qla-wordmark.png';
  const logoAlt = isTechparkRoute ? 'qla.dev Techpark' : 'qla.dev';
  const logoClassName = isTechparkRoute
    ? 'block h-auto w-44 sm:w-48'
    : 'block h-auto w-28 sm:w-32';

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset || 0;
      setIsScrolled(scrollY > 50);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const scrollY = window.scrollY || window.pageYOffset || 0;
    setIsScrolled(scrollY > 50);
  }, [route]);

  const integrationsLink = { id: 'api-integrations', label: lang === 'bs' ? 'INTEGRACIJE' : 'INTEGRATIONS' };
  const scenariosLink = { id: 'workflows', label: lang === 'bs' ? 'SCENARIJI' : 'SCENARIOS' };
  const navLinks = [
    integrationsLink,
    scenariosLink,
    { id: 'projects', label: lang === 'bs' ? 'PROJEKTI' : 'PROJECTS' },
    { id: 'portfolio', label: t.portfolio },
    { id: 'delivery', label: lang === 'bs' ? 'REALIZACIJA' : 'DELIVERY' },
    { id: 'news', label: t.news },
    { id: 'contact', label: t.contact },
  ];
  const techparkNavLinks = [
    { id: 'techpark-ambijent', label: lang === 'bs' ? 'AMBIJENT' : 'AMBIENT' },
    { id: 'techpark-sadrzaj', label: lang === 'bs' ? 'SADRŽAJ' : 'AMENITIES' },
    { id: 'techpark-lokacija', label: lang === 'bs' ? 'LOKACIJA' : 'LOCATION' },
    { id: 'techpark-pricing', label: lang === 'bs' ? 'CJENOVNIK' : 'PRICING' },
  ];

  const techparkFloatingActions = [
    {
      path: '/techpark/boot-camp' as const,
      label: 'BOOT-CAMP',
      icon: CalendarDays,
      variant: 'primary' as const,
    },
    {
      path: '/techpark/membership' as const,
      label: lang === 'bs' ? 'ČLANSTVO' : 'MEMBERSHIP',
      icon: Ticket,
      variant: 'secondary' as const,
    },
  ];

  const techparkBottomNavItems = [
    {
      path: '/techpark' as const,
      label: 'TECHPARK',
      icon: LayoutGrid,
    },
    {
      path: '/techpark/boot-camp' as const,
      label: 'BOOT-CAMP',
      icon: CalendarDays,
    },
    {
      path: '/techpark/membership' as const,
      label: lang === 'bs' ? 'ČLANSTVO' : 'MEMBERSHIP',
      icon: Ticket,
    },
    {
      path: '/techpark/sign-in' as const,
      label: lang === 'bs' ? 'MOJ PROFIL' : 'MY PROFILE',
      icon: User,
    },
  ];

  const mainBottomNavItems = [
    {
      ...integrationsLink,
      icon: BriefcaseBusiness,
      onClick: () => onNavigateHomeSection(integrationsLink.id),
      isActive: activeHomeSection === integrationsLink.id,
    },
    {
      ...scenariosLink,
      icon: Boxes,
      onClick: () => onNavigateHomeSection(scenariosLink.id),
      isActive: activeHomeSection === scenariosLink.id,
    },
    {
      id: 'contact',
      label: t.contact,
      icon: Phone,
      onClick: () => onNavigateHomeSection('contact'),
      isActive: activeHomeSection === 'contact',
    },
    {
      id: 'techpark',
      label: 'TECHPARK',
      icon: LayoutGrid,
      onClick: () => onNavigateRoute('/techpark'),
      isActive: false,
    },
  ];

  const handleNavClick = (link: (typeof navLinks)[number]) => {
    onNavigateHomeSection(link.id);
    setIsMobileMenuOpen(false);
  };

  const FlagIcon = ({ countryCode }: { countryCode: string }) => (
    <LazyImage
      src={`https://flagsapi.com/${countryCode}/flat/64.png`}
      alt={`${countryCode} Flag`}
      containerClassName="h-6 w-6"
      className="h-full w-full object-contain"
    />
  );

  const LiveDot = () => (
    <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
      <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping"></span>
      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]"></span>
    </span>
  );

  return (
    <>
      <nav className={`fixed w-full z-50 transition-colors duration-200 ${isScrolled ? 'bg-black/95 border-b border-white/10' : isHomeRoute ? 'border-b border-white/10 bg-[#050912]/70' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20" data-site-nav-bar>
            <button
              onClick={() => {
                if (isTechparkRoute) {
                  onNavigateRoute('/techpark');
                } else {
                  onNavigateHomeSection('hero');
                }
                setIsMobileMenuOpen(false);
              }}
              className="flex-shrink-0 flex items-center cursor-pointer"
              aria-label={logoAlt}
            >
              <img
                src={logoSrc}
                alt={logoAlt}
                width={876}
                height={isTechparkRoute ? 330 : 251}
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                className={logoClassName}
              />
            </button>

            <div className="hidden xl:block">
              <div className={`flex ${isTechparkRoute ? 'ml-10 items-baseline space-x-4' : 'items-center'}`}>
                {isTechparkRoute ? (
                  <>
                    <button
                      onClick={() => {
                        onNavigateHomeTop();
                        setIsMobileMenuOpen(false);
                      }}
                      className="relative px-3 py-2 text-sm font-medium font-mono text-gray-300 hover:text-white transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-blue-500 after:transition-all after:duration-300 hover:after:w-full"
                    >
                      qla.dev
                    </button>
                    {techparkNavLinks.map((link) => (
                      <button
                        key={link.id}
                        onClick={() => {
                          onNavigateTechparkSection(link.id);
                          setIsMobileMenuOpen(false);
                        }}
                        className="relative px-3 py-2 text-sm font-medium font-mono text-gray-300 hover:text-white transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-blue-500 after:transition-all after:duration-300 hover:after:w-full"
                      >
                        {link.label}
                      </button>
                    ))}
                  </>
                ) : (
                  navLinks.map((link) => link.id === 'api-integrations' ? (
                    <IntegrationsMenu key={link.id} lang={lang} label={link.label} onBrowse={() => handleNavClick(link)} onSelect={onNavigateIntegration} />
                  ) : (
                    <button
                      key={link.id}
                      onClick={() => handleNavClick(link)}
                      className="relative px-3 py-2 text-sm font-medium font-mono text-gray-400 hover:text-white transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-blue-500 after:transition-all after:duration-300 hover:after:w-full"
                    >
                      {link.label}
                    </button>
                  ))
                )}
              </div>
            </div>

            <div className="hidden xl:flex items-center gap-4">
              {isTechparkRoute && (
                <div className="inline-flex h-10 items-center gap-2 rounded border border-white/20 px-3 text-white">
                  <LiveDot />
                  <Users className="h-4 w-4 text-blue-300" />
                  <span className="font-mono text-sm font-bold tracking-[0.14em]">{techparkPeopleCount}</span>
                </div>
              )}
              <button
                onClick={() => setLang(lang === 'en' ? 'bs' : 'en')}
                className="inline-flex h-10 items-center gap-2 rounded border border-white/20 px-3 text-sm font-mono text-gray-300 transition-colors hover:text-white"
              >
                <FlagIcon countryCode={lang === 'en' ? 'US' : 'BA'} />
                <span className="leading-none">{lang.toUpperCase()}</span>
              </button>
              {!isTechparkRoute && (
                <button
                  onClick={() => {
                  onNavigateRoute('/techpark');
                  setIsMobileMenuOpen(false);
                }}
                  className="inline-flex h-9 shrink-0 items-center justify-center whitespace-nowrap rounded-sm border border-white/20 px-5 font-mono text-sm font-bold leading-none text-gray-200 transition-colors hover:border-blue-500 hover:text-white"
                >
                  {t.techpark}
                </button>
              )}
              <button
                onClick={() => {
                  if (isTechparkRoute) {
                    onPrimaryAction();
                  } else {
                    window.location.assign('https://business.qla.dev/');
                  }
                  setIsMobileMenuOpen(false);
                }}
                className="inline-flex h-9 shrink-0 items-center justify-center whitespace-nowrap rounded-sm bg-blue-600 px-5 text-sm font-bold font-mono leading-none text-white transition-all hover:bg-blue-700 hover:shadow-[0_0_15px_rgba(37,99,235,0.6)]"
              >
                {primaryActionLabel}
              </button>
            </div>

            <div className="-mr-2 flex xl:hidden items-center gap-2">
              {!isTechparkRoute && (
                <button
                  onClick={() => {
                    onNavigateRoute('/techpark');
                    setIsMobileMenuOpen(false);
                  }}
                  className="rounded-sm border border-white/20 px-3 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-gray-200 transition-colors hover:border-blue-500 hover:text-white"
                >
                  {t.techpark}
                </button>
              )}
              {isTechparkRoute && (
                <div className="inline-flex items-center gap-1.5 rounded border border-white/20 px-3 py-2 text-white">
                  <LiveDot />
                  <Users className="h-3.5 w-3.5 text-blue-300" />
                  <span className="font-mono text-[11px] font-bold tracking-[0.14em]">{techparkPeopleCount}</span>
                </div>
              )}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-expanded={isMobileMenuOpen}
                aria-label={lang === 'bs' ? 'Navigacija' : 'Navigation menu'}
                className="inline-flex h-[33px] w-[33px] shrink-0 items-center justify-center rounded-sm bg-gray-900 text-gray-400 transition-colors hover:bg-gray-800 hover:text-white focus:outline-none"
              >
                {isMobileMenuOpen ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
              </button>
            </div>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="max-h-[calc(100dvh-9rem)] overflow-y-auto overscroll-contain border-b border-white/10 bg-black xl:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {isTechparkRoute ? (
                <>
                  <button
                    onClick={() => {
                      onNavigateHomeTop();
                      setIsMobileMenuOpen(false);
                    }}
                    className="text-gray-300 hover:text-white block w-full text-left px-3 py-4 rounded-md text-base font-medium font-mono border-b border-gray-800"
                  >
                    qla.dev
                  </button>
                  {techparkNavLinks.map((link) => (
                    <button
                      key={link.id}
                      onClick={() => {
                        onNavigateTechparkSection(link.id);
                        setIsMobileMenuOpen(false);
                      }}
                      className="text-gray-300 hover:text-white block w-full text-left px-3 py-4 rounded-md text-base font-medium font-mono border-b border-gray-800"
                    >
                      {link.label}
                    </button>
                  ))}
                </>
              ) : (
                navLinks.map((link) => link.id === 'api-integrations' ? (
                  <IntegrationsMenu
                    key={link.id}
                    lang={lang}
                    label={link.label}
                    compact
                    onBrowse={() => handleNavClick(link)}
                    onSelect={(category, title) => {
                      setIsMobileMenuOpen(false);
                      onNavigateIntegration(category, title);
                    }}
                  />
                ) : (
                  <button
                    key={link.id}
                    onClick={() => handleNavClick(link)}
                    className="text-gray-300 hover:text-white block w-full text-left px-3 py-4 rounded-md text-base font-medium font-mono border-b border-gray-800"
                  >
                    {link.label}
                  </button>
                ))
              )}

              <div className="flex items-center justify-between px-3 pt-4 gap-4">
                <button
                  onClick={() => setLang(lang === 'en' ? 'bs' : 'en')}
                  className="text-gray-300 hover:text-white flex items-center gap-2 text-sm font-mono border border-white/20 px-3 py-2 rounded"
                >
                  <FlagIcon countryCode={lang === 'en' ? 'US' : 'BA'} />
                  <span className="leading-none">{lang.toUpperCase()}</span>
                </button>
              </div>
              <div className="grid grid-cols-1 gap-3 px-3 py-4">
                {!isTechparkRoute && (
                  <button
                    onClick={() => {
                      onNavigateRoute('/techpark');
                      setIsMobileMenuOpen(false);
                    }}
                    className="rounded-sm border border-white/20 px-5 py-3 font-mono text-sm font-bold leading-none text-gray-200 transition-colors hover:border-blue-500 hover:text-white"
                  >
                    {t.techpark}
                  </button>
                )}
                <button
                  onClick={() => {
                    if (isTechparkRoute) {
                      onPrimaryAction();
                    } else {
                      window.location.assign('https://business.qla.dev/');
                    }
                    setIsMobileMenuOpen(false);
                  }}
                  className="rounded-sm bg-blue-600 px-5 py-3 font-bold font-mono text-sm leading-none text-white whitespace-nowrap hover:bg-blue-700"
                >
                  {primaryActionLabel}
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {showMobileMainBottomNav && (
        <nav className="techpark-bottom-nav fixed bottom-0 left-0 right-0 z-[5000] grid h-16 grid-cols-4 items-center border-t border-white/10 bg-black px-2 py-1.5 shadow-[0_-10px_40px_rgba(0,0,0,0.8)] xl:hidden">
          {mainBottomNavItems.map((action) => {
            const Icon = action.icon;

            return (
              <button
                key={action.id}
                onClick={() => {
                  action.onClick();
                  setIsMobileMenuOpen(false);
                }}
                className={`flex w-full flex-col items-center justify-center gap-1 transition-colors ${
                  action.isActive ? 'text-blue-400' : 'text-slate-500'
                }`}
              >
                <Icon size={18} />
                <span className="w-full truncate px-1 text-center text-[9px] font-bold uppercase tracking-widest">
                  {action.label}
                </span>
              </button>
            );
          })}
        </nav>
      )}

      {showMobileTechparkBottomNav && (
        <nav className="techpark-bottom-nav fixed bottom-0 left-0 right-0 z-[5000] grid h-16 grid-cols-4 items-center border-t border-white/10 bg-black px-2 py-1.5 shadow-[0_-10px_40px_rgba(0,0,0,0.8)] xl:hidden">
          {techparkBottomNavItems.map((action) => {
            const isActive = route === action.path;
            const Icon = action.icon;

            return (
              <button
                key={action.path}
                onClick={() => {
                  onNavigateRoute(action.path);
                  setIsMobileMenuOpen(false);
                }}
                className={`flex w-full flex-col items-center justify-center gap-1 transition-colors ${
                  isActive ? 'text-blue-400' : 'text-slate-500'
                }`}
              >
                <Icon size={18} />
                <span className="w-full truncate px-1 text-center text-[9px] font-bold uppercase tracking-widest">
                  {action.label}
                </span>
              </button>
            );
          })}
        </nav>
      )}
    </>
  );
};
