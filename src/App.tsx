/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import type { FiltreJour } from './config/emploiDuTemps';
import {
  buildLevelsWithSchedule,
  findClassById,
  parseHashRoute,
  type AppRoute,
} from './utils/schedule';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { ClassPage } from './components/ClassPage';
import { QuandJaiFiniPage } from './components/QuandJaiFiniPage';
import { DefisPage } from './components/DefisPage';
import { MathOperationHub } from './components/math/MathOperationHub';
import { FractionsHub } from './components/math/FractionsHub';
import { CompteEstBonGame } from './components/math/CompteEstBonGame';
import { ConjugaisonHub } from './components/francais/ConjugaisonHub';
import { AlgoHub } from './components/algo/AlgoHub';
import { PenduInformatiqueGame } from './components/clavier/PenduInformatiqueGame';

const THEME_STORAGE_KEY = 'infotram-theme';

function getInitialTheme(): 'dark' | 'light' {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export default function App() {
  const levels = useMemo(() => buildLevelsWithSchedule(), []);
  const [selectedDay, setSelectedDay] = useState<FiltreJour>('tous');
  const [theme, setTheme] = useState<'dark' | 'light'>(getInitialTheme);
  const [route, setRoute] = useState<AppRoute>(() =>
    parseHashRoute(window.location.hash)
  );

  // Synchronize <html> .dark class & persist theme preference
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage failures
    }
  }, [theme]);

  // Hash-based routing so static hosting on GitHub Pages works on every refresh
  useEffect(() => {
    function handleHashChange() {
      setRoute(parseHashRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  function navigate(hash: string) {
    const normalized = hash.startsWith('#') ? hash : `#${hash}`;
    if (window.location.hash === normalized) {
      setRoute(parseHashRoute(normalized));
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else {
      window.location.hash = normalized;
    }
  }

  function toggleTheme() {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }

  const activeClass =
    route.page === 'classe' ? findClassById(levels, route.classId) : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-[#f3f6ff] text-[#111633] dark:bg-[#070a1c] dark:text-[#f4f7ff] transition-colors duration-200">
      <Navbar
        route={route}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigate={navigate}
      />

      <main className="flex-1">
        {route.page === 'accueil' && (
          <LandingPage
            levels={levels}
            selectedDay={selectedDay}
            onSelectDay={setSelectedDay}
            onNavigate={navigate}
          />
        )}

        {route.page === 'classe' &&
          (activeClass ? (
            <ClassPage classData={activeClass} onNavigate={navigate} />
          ) : (
            <div className="mx-auto max-w-xl px-4 py-16 text-center">
              <h1 className="font-display text-3xl font-bold text-[#111633] dark:text-white">
                Classe introuvable
              </h1>
              <p className="mt-2 text-base text-[#3b4778] dark:text-[#bcc9f5]">
                Cette classe n’existe pas encore dans l’emploi du temps.
              </p>
              <button
                type="button"
                onClick={() => navigate('#/')}
                className="mt-6 inline-flex min-h-11 items-center rounded-xl bg-[#007a99] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#00617a] dark:bg-[#00d4f0] dark:text-[#04141c] cursor-pointer"
              >
                Retour à l’accueil
              </button>
            </div>
          ))}

        {route.page === 'quand-jai-fini' && (
          <QuandJaiFiniPage
            initialCategory={route.categorie}
            onNavigate={navigate}
          />
        )}

        {route.page === 'math-operation' && (
          <MathOperationHub
            operation={route.operation}
            game={route.game}
            theme={theme}
            onNavigate={navigate}
          />
        )}

        {route.page === 'math-fractions' && (
          <FractionsHub game={route.game} onNavigate={navigate} />
        )}

        {route.page === 'math-compte-est-bon' && (
          <CompteEstBonGame onNavigate={navigate} />
        )}

        {route.page === 'francais-conjugaison' && (
          <ConjugaisonHub moduleId={route.moduleId} onNavigate={navigate} />
        )}

        {route.page === 'algo-exercise' && (
          <AlgoHub exercise={route.exercise} onNavigate={navigate} />
        )}

        {route.page === 'clavier-pendu' && (
          <PenduInformatiqueGame onNavigate={navigate} />
        )}

        {route.page === 'defis' && (
          <DefisPage defiId={route.defiId} onNavigate={navigate} />
        )}
      </main>

      <footer className="border-t border-[#cfd7f5] bg-white/80 py-6 dark:border-[#1c2654] dark:bg-[#050818]">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 text-sm text-[#4a578a] dark:text-[#96a6db]">
          <p className="font-display font-bold text-[#111633] dark:text-white">
            Infotram
          </p>
          <p>Portail informatique du CE1 à la 6ème · Hébergeable sur GitHub Pages</p>
        </div>
      </footer>
    </div>
  );
}
