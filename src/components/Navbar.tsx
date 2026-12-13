import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';
import {
  CATEGORIES_QUAND_JAI_FINI,
  type CategorieQuandJaiFini,
} from '../config/emploiDuTemps';
import type { AppRoute } from '../utils/schedule';
import { NEON_PALETTE } from '../utils/neonPalette';

interface NavbarProps {
  route: AppRoute;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onNavigate: (hash: string) => void;
}

export function Navbar({ route, theme, onToggleTheme, onNavigate }: NavbarProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  function go(hash: string) {
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    onNavigate(hash);
  }

  function handleCategoryPick(cat?: CategorieQuandJaiFini) {
    go(cat ? `#/quand-jai-fini/${cat}` : '#/quand-jai-fini');
  }

  const navLinkClass = (active: boolean) =>
    `text-sm md:text-[15px] font-bold transition-colors whitespace-nowrap shrink-0 py-1.5 border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400 ${
      active
        ? 'text-[#006b87] border-[#007a99] dark:text-[#2ef0ff] dark:border-[#00e5ff]'
        : 'text-[#28315c] border-transparent hover:text-[#111633] hover:border-[#c8148c]/60 dark:text-[#dce4ff] dark:hover:text-white dark:hover:border-[#ff2bd6]/70'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-[#cfd7f5] bg-white/95 backdrop-blur-md dark:border-[#1e2959] dark:bg-[#05081a]/95">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 md:gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            go('#/');
          }}
          className="font-display text-xl sm:text-2xl font-bold tracking-wider text-[#111633] dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
        >
          Infotram
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center gap-7"
        >
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              go('#/');
            }}
            className={navLinkClass(route.page === 'accueil' || route.page === 'classe')}
          >
            Classes
          </a>

          {/* Quick-access dropdown for "Quand j'ai fini" */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
              onClick={() => setDropdownOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 cursor-pointer ${navLinkClass(
                route.page === 'quand-jai-fini' ||
                  route.page === 'math-operation' ||
                  route.page === 'math-fractions' ||
                  route.page === 'math-compte-est-bon' ||
                  route.page === 'francais-conjugaison' ||
                  route.page === 'algo-exercise' ||
                  route.page === 'clavier-pendu'
              )}`}
            >
              <span>Quand j'ai fini</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-150 ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {dropdownOpen && (
              <div
                role="menu"
                aria-label="Accès rapide Quand j'ai fini"
                className="absolute left-0 mt-3 w-72 rounded-xl border border-[#cfd7f5] bg-white p-2 shadow-xl dark:border-[#2c3a7a] dark:bg-[#0b102b]"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleCategoryPick(undefined)}
                  className="flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-sm font-bold text-[#111633] hover:bg-[#eef2ff] dark:text-white dark:hover:bg-[#17204d] transition-colors cursor-pointer"
                >
                  <span>Voir les 5 thèmes</span>
                  <span className="text-xs font-normal text-[#006b87] dark:text-[#2ef0ff]">
                    Accueil
                  </span>
                </button>
                <div className="my-1.5 h-px bg-[#e2e7fa] dark:bg-[#1f2a5c]" />
                {CATEGORIES_QUAND_JAI_FINI.map((cat) => {
                  const palette = NEON_PALETTE[cat.couleur];
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="menuitem"
                      onClick={() => handleCategoryPick(cat.id)}
                      className="flex w-full flex-col rounded-lg px-3.5 py-2 text-left hover:bg-[#eef2ff] dark:hover:bg-[#17204d] transition-colors cursor-pointer"
                    >
                      <span className={`text-sm font-bold ${palette.headingText}`}>
                        {cat.label}
                      </span>
                      <span className="text-xs text-[#4b5680] dark:text-[#a8b6e8]">
                        {cat.description}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <a
            href="#/defis"
            onClick={(e) => {
              e.preventDefault();
              go('#/defis');
            }}
            className={navLinkClass(route.page === 'defis')}
          >
            Les défis de la tram
          </a>
        </nav>

        {/* Zone 3: Primary Action (Dark / Light Theme Switch) + Mobile Trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'Passer au thème clair' : 'Passer au thème sombre'
            }
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#c3cef2] bg-[#f4f7ff] px-3.5 py-2 text-sm font-bold text-[#111633] hover:bg-[#e7eeff] dark:border-[#30428a] dark:bg-[#111942] dark:text-[#eef2ff] dark:hover:bg-[#1a2661] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
                <span>Thème clair</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-indigo-700" aria-hidden="true" />
                <span>Thème sombre</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="inline-flex md:hidden min-h-10 min-w-10 items-center justify-center rounded-lg border border-[#c3cef2] bg-[#f4f7ff] text-[#111633] dark:border-[#30428a] dark:bg-[#111942] dark:text-white cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Menu mobile"
          className="md:hidden border-t border-[#cfd7f5] bg-white px-4 py-4 dark:border-[#1e2959] dark:bg-[#070c24]"
        >
          <div className="flex flex-col gap-1.5">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                go('#/');
              }}
              className="rounded-lg px-3.5 py-3 text-base font-bold text-[#111633] hover:bg-[#eef2ff] dark:text-white dark:hover:bg-[#141e4d]"
            >
              Classes et emploi du temps
            </a>
            <a
              href="#/quand-jai-fini"
              onClick={(e) => {
                e.preventDefault();
                go('#/quand-jai-fini');
              }}
              className="rounded-lg px-3.5 py-3 text-base font-bold text-[#006b87] hover:bg-[#eef2ff] dark:text-[#2ef0ff] dark:hover:bg-[#141e4d]"
            >
              Quand j'ai fini — Toutes les activités
            </a>
            <div className="grid grid-cols-2 gap-2 px-2 pb-2">
              {CATEGORIES_QUAND_JAI_FINI.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryPick(cat.id)}
                  className="rounded-lg border border-[#d6def7] bg-[#f7f9ff] px-3 py-2 text-left text-xs font-bold text-[#25305c] dark:border-[#24326e] dark:bg-[#0f163b] dark:text-[#d7e2ff] cursor-pointer"
                >
                  {cat.label}
                </button>
              ))}
            </div>
            <a
              href="#/defis"
              onClick={(e) => {
                e.preventDefault();
                go('#/defis');
              }}
              className="rounded-lg px-3.5 py-3 text-base font-bold text-[#111633] hover:bg-[#eef2ff] dark:text-white dark:hover:bg-[#141e4d]"
            >
              Les défis de la tram
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
