import type { ConditionLevel } from '../algoGames';

export const CONDITIONS_LEVELS: ConditionLevel[] = [
  // --- CE2 (Niveaux 1 à 3) : Conditions simples (1 critère) ---
  {
    level: 1,
    titre: 'Condition simple (Couleur)',
    grade: 'CE2',
    bins: [
      { id: 'A', label: 'Bac A', description: 'Couleur Cyan' },
      { id: 'B', label: 'Bac B', description: 'Toutes les autres couleurs' },
    ],
    codeLines: [
      'SI (couleur == Cyan) ALORS',
      '    envoyer dans Bac A',
      'SINON',
      '    envoyer dans Bac B',
    ],
    evaluate: (item) => (item.color === 'cyan' ? 'A' : 'B'),
    items: [
      { id: 'c1-1', shape: 'circle', color: 'cyan', number: 3, label: 'Cercle cyan 3' },
      { id: 'c1-2', shape: 'star', color: 'orange', number: 7, label: 'Étoile orange 7' },
      { id: 'c1-3', shape: 'square', color: 'cyan', number: 8, label: 'Carré cyan 8' },
      { id: 'c1-4', shape: 'triangle', color: 'magenta', number: 2, label: 'Triangle rose 2' },
      { id: 'c1-5', shape: 'star', color: 'cyan', number: 5, label: 'Étoile cyan 5' },
    ],
  },
  {
    level: 2,
    titre: 'Condition simple (Forme)',
    grade: 'CE2',
    bins: [
      { id: 'A', label: 'Bac A', description: 'Forme Étoile' },
      { id: 'B', label: 'Bac B', description: 'Toutes les autres formes' },
    ],
    codeLines: [
      'SI (forme == Étoile) ALORS',
      '    envoyer dans Bac A',
      'SINON',
      '    envoyer dans Bac B',
    ],
    evaluate: (item) => (item.shape === 'star' ? 'A' : 'B'),
    items: [
      { id: 'c2-1', shape: 'star', color: 'green', number: 4, label: 'Étoile verte 4' },
      { id: 'c2-2', shape: 'circle', color: 'magenta', number: 9, label: 'Cercle rose 9' },
      { id: 'c2-3', shape: 'star', color: 'orange', number: 2, label: 'Étoile orange 2' },
      { id: 'c2-4', shape: 'square', color: 'cyan', number: 6, label: 'Carré cyan 6' },
      { id: 'c2-5', shape: 'triangle', color: 'green', number: 1, label: 'Triangle vert 1' },
    ],
  },
  {
    level: 3,
    titre: 'Comparer un nombre (> 5)',
    grade: 'CE2',
    bins: [
      { id: 'A', label: 'Bac A', description: 'Nombre strictement plus grand que 5' },
      { id: 'B', label: 'Bac B', description: '5 ou plus petit' },
    ],
    codeLines: [
      'SI (nombre > 5) ALORS',
      '    envoyer dans Bac A',
      'SINON',
      '    envoyer dans Bac B',
    ],
    evaluate: (item) => (item.number > 5 ? 'A' : 'B'),
    items: [
      { id: 'c3-1', shape: 'square', color: 'green', number: 8, label: 'Carré vert 8' },
      { id: 'c3-2', shape: 'circle', color: 'cyan', number: 4, label: 'Cercle cyan 4' },
      { id: 'c3-3', shape: 'star', color: 'orange', number: 5, label: 'Étoile orange 5' },
      { id: 'c3-4', shape: 'triangle', color: 'magenta', number: 9, label: 'Triangle rose 9' },
      { id: 'c3-5', shape: 'circle', color: 'green', number: 6, label: 'Cercle vert 6' },
    ],
  },

  // --- CE2 – CM1 (Niveaux 4 à 6) : ≤, != et Parité ---
  {
    level: 4,
    titre: 'Plus petit ou égal (≤ 4)',
    grade: 'CE2 – CM1',
    bins: [
      { id: 'A', label: 'Bac A', description: 'Nombre inférieur ou égal à 4' },
      { id: 'B', label: 'Bac B', description: 'Plus grand que 4' },
    ],
    codeLines: [
      'SI (nombre ≤ 4) ALORS',
      '    envoyer dans Bac A',
      'SINON',
      '    envoyer dans Bac B',
    ],
    evaluate: (item) => (item.number <= 4 ? 'A' : 'B'),
    items: [
      { id: 'c4-1', shape: 'circle', color: 'orange', number: 4, label: 'Cercle orange 4' },
      { id: 'c4-2', shape: 'square', color: 'cyan', number: 7, label: 'Carré cyan 7' },
      { id: 'c4-3', shape: 'triangle', color: 'green', number: 2, label: 'Triangle vert 2' },
      { id: 'c4-4', shape: 'star', color: 'magenta', number: 5, label: 'Étoile rose 5' },
      { id: 'c4-5', shape: 'square', color: 'orange', number: 1, label: 'Carré orange 1' },
    ],
  },
  {
    level: 5,
    titre: 'Différent de (≠ Orange)',
    grade: 'CE2 – CM1',
    bins: [
      { id: 'A', label: 'Bac A', description: 'Tout sauf Orange' },
      { id: 'B', label: 'Bac B', description: 'Couleur Orange uniquement' },
    ],
    codeLines: [
      'SI (couleur ≠ Orange) ALORS',
      '    envoyer dans Bac A',
      'SINON',
      '    envoyer dans Bac B',
    ],
    evaluate: (item) => (item.color !== 'orange' ? 'A' : 'B'),
    items: [
      { id: 'c5-1', shape: 'star', color: 'orange', number: 6, label: 'Étoile orange 6' },
      { id: 'c5-2', shape: 'circle', color: 'green', number: 3, label: 'Cercle vert 3' },
      { id: 'c5-3', shape: 'square', color: 'magenta', number: 8, label: 'Carré rose 8' },
      { id: 'c5-4', shape: 'triangle', color: 'orange', number: 2, label: 'Triangle orange 2' },
      { id: 'c5-5', shape: 'circle', color: 'cyan', number: 9, label: 'Cercle cyan 9' },
    ],
  },
  {
    level: 6,
    titre: 'Nombres pairs',
    grade: 'CM1',
    bins: [
      { id: 'A', label: 'Bac A', description: 'Nombre pair (2, 4, 6, 8…)' },
      { id: 'B', label: 'Bac B', description: 'Nombre impair (1, 3, 5, 7, 9…)' },
    ],
    codeLines: [
      'SI (nombre est PAIR) ALORS',
      '    envoyer dans Bac A',
      'SINON',
      '    envoyer dans Bac B',
    ],
    evaluate: (item) => (item.number % 2 === 0 ? 'A' : 'B'),
    items: [
      { id: 'c6-1', shape: 'triangle', color: 'cyan', number: 6, label: 'Triangle cyan 6' },
      { id: 'c6-2', shape: 'star', color: 'magenta', number: 7, label: 'Étoile rose 7' },
      { id: 'c6-3', shape: 'square', color: 'green', number: 4, label: 'Carré vert 4' },
      { id: 'c6-4', shape: 'circle', color: 'orange', number: 9, label: 'Cercle orange 9' },
      { id: 'c6-5', shape: 'star', color: 'cyan', number: 2, label: 'Étoile cyan 2' },
    ],
  },

  // --- CM1 (Niveaux 7 à 9) : Opérateur logique ET ---
  {
    level: 7,
    titre: 'L’opérateur logique ET',
    grade: 'CM1',
    bins: [
      { id: 'A', label: 'Bac A', description: 'Étoile ET Rose en même temps' },
      { id: 'B', label: 'Bac B', description: 'Sinon' },
    ],
    codeLines: [
      'SI (forme == Étoile ET couleur == Rose) ALORS',
      '    envoyer dans Bac A',
      'SINON',
      '    envoyer dans Bac B',
    ],
    evaluate: (item) => (item.shape === 'star' && item.color === 'magenta' ? 'A' : 'B'),
    items: [
      { id: 'c7-1', shape: 'star', color: 'magenta', number: 4, label: 'Étoile rose 4' },
      { id: 'c7-2', shape: 'star', color: 'cyan', number: 7, label: 'Étoile cyan 7' },
      { id: 'c7-3', shape: 'circle', color: 'magenta', number: 2, label: 'Cercle rose 2' },
      { id: 'c7-4', shape: 'star', color: 'magenta', number: 9, label: 'Étoile rose 9' },
      { id: 'c7-5', shape: 'square', color: 'orange', number: 6, label: 'Carré orange 6' },
    ],
  },
  {
    level: 8,
    titre: 'ET : Couleur + Nombre',
    grade: 'CM1',
    bins: [
      { id: 'A', label: 'Bac A', description: 'Vert ET nombre > 5' },
      { id: 'B', label: 'Bac B', description: 'Sinon' },
    ],
    codeLines: [
      'SI (couleur == Vert ET nombre > 5) ALORS',
      '    envoyer dans Bac A',
      'SINON',
      '    envoyer dans Bac B',
    ],
    evaluate: (item) => (item.color === 'green' && item.number > 5 ? 'A' : 'B'),
    items: [
      { id: 'c8-1', shape: 'circle', color: 'green', number: 8, label: 'Cercle vert 8' },
      { id: 'c8-2', shape: 'square', color: 'green', number: 5, label: 'Carré vert 5' },
      { id: 'c8-3', shape: 'star', color: 'cyan', number: 9, label: 'Étoile cyan 9' },
      { id: 'c8-4', shape: 'triangle', color: 'green', number: 6, label: 'Triangle vert 6' },
      { id: 'c8-5', shape: 'circle', color: 'orange', number: 7, label: 'Cercle orange 7' },
    ],
  },
  {
    level: 9,
    titre: 'ET : Forme + Impair',
    grade: 'CM1 – CM2',
    bins: [
      { id: 'A', label: 'Bac A', description: 'Cercle ET nombre impair' },
      { id: 'B', label: 'Bac B', description: 'Sinon' },
    ],
    codeLines: [
      'SI (forme == Cercle ET nombre est IMPAIR) ALORS',
      '    envoyer dans Bac A',
      'SINON',
      '    envoyer dans Bac B',
    ],
    evaluate: (item) => (item.shape === 'circle' && item.number % 2 !== 0 ? 'A' : 'B'),
    items: [
      { id: 'c9-1', shape: 'circle', color: 'cyan', number: 5, label: 'Cercle cyan 5' },
      { id: 'c9-2', shape: 'circle', color: 'magenta', number: 8, label: 'Cercle rose 8' },
      { id: 'c9-3', shape: 'triangle', color: 'green', number: 3, label: 'Triangle vert 3' },
      { id: 'c9-4', shape: 'circle', color: 'orange', number: 9, label: 'Cercle orange 9' },
      { id: 'c9-5', shape: 'square', color: 'cyan', number: 7, label: 'Carré cyan 7' },
    ],
  },

  // --- CM2 (Niveaux 10 à 12) : Opérateur logique OU & combinaison NON ---
  {
    level: 10,
    titre: 'L’opérateur logique OU',
    grade: 'CM2',
    bins: [
      { id: 'A', label: 'Bac A', description: 'Nombre pair OU forme Carré' },
      { id: 'B', label: 'Bac B', description: 'Sinon' },
    ],
    codeLines: [
      'SI (nombre est PAIR OU forme == Carré) ALORS',
      '    envoyer dans Bac A',
      'SINON',
      '    envoyer dans Bac B',
    ],
    evaluate: (item) => (item.number % 2 === 0 || item.shape === 'square' ? 'A' : 'B'),
    items: [
      { id: 'c10-1', shape: 'square', color: 'orange', number: 3, label: 'Carré orange 3' },
      { id: 'c10-2', shape: 'circle', color: 'cyan', number: 6, label: 'Cercle cyan 6' },
      { id: 'c10-3', shape: 'triangle', color: 'magenta', number: 5, label: 'Triangle rose 5' },
      { id: 'c10-4', shape: 'star', color: 'green', number: 7, label: 'Étoile verte 7' },
      { id: 'c10-5', shape: 'square', color: 'cyan', number: 8, label: 'Carré cyan 8' },
    ],
  },
  {
    level: 11,
    titre: 'OU : Couleur ou grand nombre',
    grade: 'CM2',
    bins: [
      { id: 'A', label: 'Bac A', description: 'Cyan OU nombre ≥ 8' },
      { id: 'B', label: 'Bac B', description: 'Sinon' },
    ],
    codeLines: [
      'SI (couleur == Cyan OU nombre ≥ 8) ALORS',
      '    envoyer dans Bac A',
      'SINON',
      '    envoyer dans Bac B',
    ],
    evaluate: (item) => (item.color === 'cyan' || item.number >= 8 ? 'A' : 'B'),
    items: [
      { id: 'c11-1', shape: 'star', color: 'orange', number: 8, label: 'Étoile orange 8' },
      { id: 'c11-2', shape: 'triangle', color: 'cyan', number: 2, label: 'Triangle cyan 2' },
      { id: 'c11-3', shape: 'square', color: 'magenta', number: 7, label: 'Carré rose 7' },
      { id: 'c11-4', shape: 'circle', color: 'green', number: 9, label: 'Cercle vert 9' },
      { id: 'c11-5', shape: 'star', color: 'green', number: 4, label: 'Étoile verte 4' },
    ],
  },
  {
    level: 12,
    titre: 'ET + Négation (≠)',
    grade: 'CM2',
    bins: [
      { id: 'A', label: 'Bac A', description: 'Triangle ET PAS Vert' },
      { id: 'B', label: 'Bac B', description: 'Sinon' },
    ],
    codeLines: [
      'SI (forme == Triangle ET couleur ≠ Vert) ALORS',
      '    envoyer dans Bac A',
      'SINON',
      '    envoyer dans Bac B',
    ],
    evaluate: (item) => (item.shape === 'triangle' && item.color !== 'green' ? 'A' : 'B'),
    items: [
      { id: 'c12-1', shape: 'triangle', color: 'magenta', number: 5, label: 'Triangle rose 5' },
      { id: 'c12-2', shape: 'triangle', color: 'green', number: 8, label: 'Triangle vert 8' },
      { id: 'c12-3', shape: 'circle', color: 'orange', number: 3, label: 'Cercle orange 3' },
      { id: 'c12-4', shape: 'triangle', color: 'cyan', number: 1, label: 'Triangle cyan 1' },
      { id: 'c12-5', shape: 'square', color: 'magenta', number: 6, label: 'Carré rose 6' },
    ],
  },

  // --- 6ème (Niveaux 13 à 15) : Double embranchement SI / SINON SI / SINON (3 Bacs) ---
  {
    level: 13,
    titre: 'Double embranchement (3 Bacs)',
    grade: '6ème',
    bins: [
      { id: 'A', label: 'Bac A', description: 'Vert ET nombre ≥ 5' },
      { id: 'B', label: 'Bac B', description: 'Sinon, si Triangle' },
      { id: 'C', label: 'Bac C', description: 'Tous les autres' },
    ],
    codeLines: [
      'SI (couleur == Vert ET nombre ≥ 5) ALORS',
      '    envoyer dans Bac A',
      'SINON SI (forme == Triangle) ALORS',
      '    envoyer dans Bac B',
      'SINON',
      '    envoyer dans Bac C',
    ],
    evaluate: (item) => {
      if (item.color === 'green' && item.number >= 5) return 'A';
      if (item.shape === 'triangle') return 'B';
      return 'C';
    },
    items: [
      { id: 'c13-1', shape: 'triangle', color: 'green', number: 8, label: 'Triangle vert 8' },
      { id: 'c13-2', shape: 'triangle', color: 'green', number: 3, label: 'Triangle vert 3' },
      { id: 'c13-3', shape: 'circle', color: 'green', number: 6, label: 'Cercle vert 6' },
      { id: 'c13-4', shape: 'triangle', color: 'cyan', number: 9, label: 'Triangle cyan 9' },
      { id: 'c13-5', shape: 'square', color: 'magenta', number: 4, label: 'Carré rose 4' },
      { id: 'c13-6', shape: 'star', color: 'green', number: 5, label: 'Étoile verte 5' },
    ],
  },
  {
    level: 14,
    titre: '3 Bacs : ET puis OU',
    grade: '6ème',
    bins: [
      { id: 'A', label: 'Bac A', description: 'Cyan ET pair' },
      { id: 'B', label: 'Bac B', description: 'Sinon, si Étoile OU ≥ 8' },
      { id: 'C', label: 'Bac C', description: 'Tous les autres' },
    ],
    codeLines: [
      'SI (couleur == Cyan ET nombre est PAIR) ALORS',
      '    envoyer dans Bac A',
      'SINON SI (forme == Étoile OU nombre ≥ 8) ALORS',
      '    envoyer dans Bac B',
      'SINON',
      '    envoyer dans Bac C',
    ],
    evaluate: (item) => {
      if (item.color === 'cyan' && item.number % 2 === 0) return 'A';
      if (item.shape === 'star' || item.number >= 8) return 'B';
      return 'C';
    },
    items: [
      { id: 'c14-1', shape: 'star', color: 'cyan', number: 8, label: 'Étoile cyan 8' },
      { id: 'c14-2', shape: 'star', color: 'orange', number: 3, label: 'Étoile orange 3' },
      { id: 'c14-3', shape: 'circle', color: 'magenta', number: 9, label: 'Cercle rose 9' },
      { id: 'c14-4', shape: 'triangle', color: 'cyan', number: 5, label: 'Triangle cyan 5' },
      { id: 'c14-5', shape: 'square', color: 'green', number: 6, label: 'Carré vert 6' },
      { id: 'c14-6', shape: 'square', color: 'cyan', number: 4, label: 'Carré cyan 4' },
    ],
  },
  {
    level: 15,
    titre: 'Défi Logicien Expert (3 Bacs)',
    grade: '6ème',
    bins: [
      { id: 'A', label: 'Bac A', description: '(Carré OU Cercle) ET nombre < 5' },
      { id: 'B', label: 'Bac B', description: 'Sinon, si Impair ET ≠ Rose' },
      { id: 'C', label: 'Bac C', description: 'Tous les autres' },
    ],
    codeLines: [
      'SI ((forme == Carré OU forme == Cercle) ET nombre < 5) ALORS',
      '    envoyer dans Bac A',
      'SINON SI (nombre est IMPAIR ET couleur ≠ Rose) ALORS',
      '    envoyer dans Bac B',
      'SINON',
      '    envoyer dans Bac C',
    ],
    evaluate: (item) => {
      if ((item.shape === 'square' || item.shape === 'circle') && item.number < 5) {
        return 'A';
      }
      if (item.number % 2 !== 0 && item.color !== 'magenta') {
        return 'B';
      }
      return 'C';
    },
    items: [
      { id: 'c15-1', shape: 'circle', color: 'green', number: 3, label: 'Cercle vert 3' },
      { id: 'c15-2', shape: 'square', color: 'orange', number: 5, label: 'Carré orange 5' },
      { id: 'c15-3', shape: 'triangle', color: 'magenta', number: 7, label: 'Triangle rose 7' },
      { id: 'c15-4', shape: 'star', color: 'cyan', number: 9, label: 'Étoile cyan 9' },
      { id: 'c15-5', shape: 'square', color: 'magenta', number: 2, label: 'Carré rose 2' },
      { id: 'c15-6', shape: 'triangle', color: 'green', number: 4, label: 'Triangle vert 4' },
    ],
  },
];
