import test from 'node:test';
import assert from 'node:assert/strict';
import { ACTIVITES_QUAND_JAI_FINI } from '../config/emploiDuTemps';
import {
  buildLevelsWithSchedule,
  countClassesForDay,
  filterLevelsByDay,
  filterQuickActivities,
  findClassById,
  formatDaysLong,
  formatDaysShort,
  parseHashRoute,
} from './schedule';

const levels = buildLevelsWithSchedule();

test('all 5 grade levels and 17 classes are present for tous les jours', () => {
  const all = filterLevelsByDay(levels, 'tous');
  assert.equal(all.length, 5);
  assert.equal(countClassesForDay(levels, 'tous'), 17);
});

test('lundi filter returns the exact 5 scheduled classes and hides CE2', () => {
  const monday = filterLevelsByDay(levels, 'lundi');
  const levelIds = monday.map((l) => l.id);
  const classNames = monday.flatMap((l) => l.classes.map((c) => c.nom));

  assert.deepEqual(levelIds, ['ce1', 'cm1', 'cm2', '6eme']);
  assert.deepEqual(classNames, ['CE1 1', 'CM1 3', 'CM2 2', 'CM2 3', '6C']);
  assert.equal(countClassesForDay(levels, 'lundi'), 5);
});

test('mardi filter includes CM1 3 multi-day class and exact 5 classes', () => {
  const tuesday = filterLevelsByDay(levels, 'mardi');
  const classNames = tuesday.flatMap((l) => l.classes.map((c) => c.nom));

  assert.deepEqual(classNames, ['CE1 2', 'CM1 1', 'CM1 2', 'CM1 3', '6D']);
  assert.equal(countClassesForDay(levels, 'mardi'), 5);
});

test('jeudi and vendredi filters match reference screenshot schedule', () => {
  const thursdayNames = filterLevelsByDay(levels, 'jeudi').flatMap((l) =>
    l.classes.map((c) => c.nom)
  );
  const fridayNames = filterLevelsByDay(levels, 'vendredi').flatMap((l) =>
    l.classes.map((c) => c.nom)
  );

  assert.deepEqual(thursdayNames, ['CE1 3', 'CE2 1', 'CM2 1', '6B']);
  assert.deepEqual(fridayNames, ['CE2 2', 'CE2 3', '6A', '6E']);
});

test('schedule changes in config immediately reflect in filtered results', () => {
  const customLevels = buildLevelsWithSchedule(undefined, {
    'ce1-1': ['vendredi'],
    'ce2-1': ['lundi', 'jeudi'],
  });

  const ce1 = findClassById(customLevels, 'ce1-1');
  const ce2 = findClassById(customLevels, 'ce2-1');
  assert.deepEqual(ce1?.jours, ['vendredi']);
  assert.deepEqual(ce2?.jours, ['lundi', 'jeudi']);
  assert.equal(formatDaysShort(ce2?.jours ?? []), 'LUN · JEU');
  assert.equal(formatDaysLong(ce2?.jours ?? []), 'Lundi et Jeudi');
});

test('day formatting handles single, multiple, and empty days', () => {
  assert.equal(formatDaysShort(['lundi']), 'LUNDI');
  assert.equal(formatDaysShort(['lundi', 'mardi']), 'LUN · MAR');
  assert.equal(formatDaysShort([]), 'À DÉFINIR');
  assert.equal(formatDaysLong(['jeudi']), 'Jeudi');
});

test('class lookup finds valid classes case-insensitively and returns undefined otherwise', () => {
  const cm13 = findClassById(levels, 'CM1-3');
  assert.equal(cm13?.nom, 'CM1 3');
  assert.equal(cm13?.niveauNom, 'CM1');
  assert.equal(findClassById(levels, 'inconnue'), undefined);
});

test('hash route parser handles home, class pages, quand jai fini categories, jeux, and defis', () => {
  assert.deepEqual(parseHashRoute(''), { page: 'accueil' });
  assert.deepEqual(parseHashRoute('#/'), { page: 'accueil' });
  assert.deepEqual(parseHashRoute('#/classe/ce1-1'), { page: 'classe', classId: 'ce1-1' });
  assert.deepEqual(parseHashRoute('#/quand-jai-fini'), { page: 'quand-jai-fini' });
  assert.deepEqual(parseHashRoute('#/quand-jai-fini/math'), {
    page: 'quand-jai-fini',
    categorie: 'math',
  });
  assert.deepEqual(parseHashRoute('#/quand-jai-fini/francais'), {
    page: 'quand-jai-fini',
    categorie: 'francais',
  });
  assert.deepEqual(parseHashRoute('#/quand-jai-fini/algo'), {
    page: 'quand-jai-fini',
    categorie: 'algo',
  });
  assert.deepEqual(parseHashRoute('#/quand-jai-fini/clavier'), {
    page: 'quand-jai-fini',
    categorie: 'clavier',
  });
  assert.deepEqual(parseHashRoute('#/quand-jai-fini/souris'), {
    page: 'quand-jai-fini',
    categorie: 'souris',
  });
  assert.deepEqual(parseHashRoute('#/quand-jai-fini/math/addition'), {
    page: 'math-operation',
    operation: 'addition',
  });
  assert.deepEqual(parseHashRoute('#/quand-jai-fini/math/multiplication/astro'), {
    page: 'math-operation',
    operation: 'multiplication',
    game: 'astro',
  });
  assert.deepEqual(parseHashRoute('#/quand-jai-fini/math/division/memory'), {
    page: 'math-operation',
    operation: 'division',
    game: 'memory',
  });
  assert.deepEqual(parseHashRoute('#/quand-jai-fini/math/soustraction/posee-libre'), {
    page: 'math-operation',
    operation: 'soustraction',
    game: 'posee-libre',
  });
  assert.deepEqual(parseHashRoute('#/quand-jai-fini/math/fractions'), {
    page: 'math-fractions',
  });
  assert.deepEqual(parseHashRoute('#/quand-jai-fini/math/fractions/miam'), {
    page: 'math-fractions',
    game: 'miam',
  });
  assert.deepEqual(parseHashRoute('#/quand-jai-fini/math/fractions/atelier'), {
    page: 'math-fractions',
    game: 'atelier',
  });
  assert.deepEqual(parseHashRoute('#/quand-jai-fini/math/compte-est-bon'), {
    page: 'math-compte-est-bon',
  });
  assert.deepEqual(parseHashRoute('#/quand-jai-fini/francais/conjugaison'), {
    page: 'francais-conjugaison',
  });
  assert.deepEqual(parseHashRoute('#/quand-jai-fini/francais/conjugaison/present'), {
    page: 'francais-conjugaison',
    moduleId: 'present',
  });
  assert.deepEqual(parseHashRoute('#/quand-jai-fini/francais/conjugaison/avoir'), {
    page: 'francais-conjugaison',
    moduleId: 'avoir',
  });
  assert.deepEqual(
    parseHashRoute('#/quand-jai-fini/francais/conjugaison/imperatif-passe'),
    {
      page: 'francais-conjugaison',
      moduleId: 'imperatif-passe',
    }
  );
  assert.deepEqual(parseHashRoute('#/quand-jai-fini/algo/robot-parcours'), {
    page: 'algo-exercise',
    exercise: 'robot-parcours',
  });
  assert.deepEqual(parseHashRoute('#/quand-jai-fini/algo/chasse-bugs'), {
    page: 'algo-exercise',
    exercise: 'chasse-bugs',
  });
  assert.deepEqual(parseHashRoute('#/quand-jai-fini/clavier/pendu'), {
    page: 'clavier-pendu',
  });
  assert.deepEqual(parseHashRoute('#/jeux'), { page: 'accueil' });
  assert.deepEqual(parseHashRoute('#/defis'), { page: 'defis' });
  assert.deepEqual(parseHashRoute('#/defis/1'), { page: 'defis', defiId: 1 });
  assert.deepEqual(parseHashRoute('#/defis/7'), { page: 'defis', defiId: 7 });
  assert.deepEqual(parseHashRoute('#/defis/8'), { page: 'defis', defiId: 8 });
  assert.deepEqual(parseHashRoute('#/defis/16'), { page: 'defis', defiId: 16 });
  assert.deepEqual(parseHashRoute('#/defis/defi-4'), { page: 'defis', defiId: 4 });
  assert.deepEqual(parseHashRoute('#/defis/defi-12'), { page: 'defis', defiId: 12 });
  assert.deepEqual(parseHashRoute('#/defis/99'), { page: 'defis' });
});

test('quick activity filter returns real activities for each of the 5 themes', () => {
  assert.equal(filterQuickActivities(ACTIVITES_QUAND_JAI_FINI, 'math', 'tous').length, 6);
  assert.equal(filterQuickActivities(ACTIVITES_QUAND_JAI_FINI, 'francais', 'tous').length, 1);
  assert.equal(filterQuickActivities(ACTIVITES_QUAND_JAI_FINI, 'algo', 'tous').length, 5);
  assert.equal(filterQuickActivities(ACTIVITES_QUAND_JAI_FINI, 'clavier', 'tous').length, 4);
  const sourisActivities = filterQuickActivities(ACTIVITES_QUAND_JAI_FINI, 'souris', 'tous');
  assert.equal(sourisActivities.length, 2);
  assert.deepEqual(
    sourisActivities.map((a) => a.lien),
    [
      'https://ariock06600.github.io/lesitedesclics/',
      'https://ariock066.github.io/souris-neon/',
    ]
  );
});
