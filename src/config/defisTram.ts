import type { CouleurNiveau } from './emploiDuTemps';

export type DefiShapeId =
  | 'square'
  | 'triangle'
  | 'circle'
  | 'hexagon'
  | 'dodecagon'
  | 'house'
  | 'rosette'
  | 'arrows'
  | 'chase'
  | 'parrot'
  | 'dinos'
  | 'guardian'
  | 'comet'
  | 'galactic'
  | 'rocket'
  | 'quiz';

export type DefiDifficultyGroup =
  | 'geometrie'
  | 'mouvement'
  | 'logique'
  | 'variables';

export type ScratchBlockStyle =
  | 'event'
  | 'control'
  | 'motion'
  | 'looks'
  | 'sensing'
  | 'operator'
  | 'variable'
  | 'pen'
  | 'sprite'
  | 'highlight';

export interface ConsignePart {
  text: string;
  block?: ScratchBlockStyle;
  bold?: boolean;
}

export interface DefiConsigne {
  numero: number;
  titre: string;
  parts: ConsignePart[];
}

export interface DefiRobotScratch {
  id: number;
  slug: string;
  numeroLabel: string;
  titre: string;
  sousTitre: string;
  themeLabel: string;
  groupe: DefiDifficultyGroup;
  groupeLabel: string;
  niveaux: string;
  couleur: CouleurNiveau;
  shape: DefiShapeId;
  isGeometryRadar: boolean;
  previewLabel: string;
  radarHint: string;
  scratchUrl: string;
  briquesLibres: string;
  objectifLigne1: ConsignePart[];
  objectifLigne2: ConsignePart[];
  consignes: DefiConsigne[];
}

export const DEFIS_ROBOT_SCRATCH: DefiRobotScratch[] = [
  // =========================================================================
  // CHAPITRE 1 : GÉOMÉTRIE & BOUCLES (#1 à #7)
  // =========================================================================
  {
    id: 1,
    slug: 'defi-1',
    numeroLabel: 'Défi #1',
    titre: 'Mission Géométrie',
    sousTitre: 'Le Carré Parfait',
    themeLabel: 'Scratch 3.0 · Programmation',
    groupe: 'geometrie',
    groupeLabel: 'Géométrie',
    niveaux: 'CE2 – CM1 – CM2 – 6ème',
    couleur: 'cyan',
    shape: 'square',
    isGeometryRadar: true,
    previewLabel: 'Aperçu carré',
    radarHint: 'Survole ou clique sur Aperçu pour voir le tracé bleu recouvrir le carré rouge.',
    scratchUrl: 'https://scratch.mit.edu/projects/855475890/editor/',
    briquesLibres: '5 briques libres',
    objectifLigne1: [
      { text: 'Sur la scène quadrillée de droite, un ' },
      { text: 'carré rouge', bold: true },
      { text: ' est déjà dessiné.' },
    ],
    objectifLigne2: [
      { text: 'Ta mission est de programmer le lutin (' },
      { text: 'Sprite1', block: 'sprite' },
      { text: ') pour qu’il trace exactement le même carré par-dessus (' },
      { text: 'en bleu', block: 'highlight' },
      { text: ').' },
    ],
    consignes: [
      {
        numero: 1,
        titre: 'Observe la zone de programmation',
        parts: [
          {
            text: "Toutes les briques nécessaires sont déjà sorties dans l'espace de travail. Tu n'as pas besoin d'en chercher d'autres dans les menus à gauche.",
          },
        ],
      },
      {
        numero: 2,
        titre: 'Analyse le point de départ',
        parts: [
          { text: 'Le début du programme est déjà assemblé sous le bloc ' },
          { text: 'quand je reçois [start]', block: 'event' },
          { text: '. Lis-le attentivement pour comprendre comment le stylo est préparé.' },
        ],
      },
      {
        numero: 3,
        titre: 'Assemble le programme',
        parts: [
          { text: 'Emboîte les ' },
          { text: '5 briques libres', block: 'highlight' },
          { text: ' au bon endroit et dans le bon ordre pour tracer le carré.' },
        ],
      },
      {
        numero: 4,
        titre: 'Teste ton code',
        parts: [
          { text: 'Clique sur le ' },
          { text: 'drapeau vert', block: 'pen' },
          { text: ' (ou déclenche le message ' },
          { text: 'start', block: 'event' },
          { text: ') pour vérifier que le tracé bleu recouvre parfaitement le carré rouge.' },
        ],
      },
    ],
  },
  {
    id: 2,
    slug: 'defi-2',
    numeroLabel: 'Défi #2',
    titre: 'Mission Triangle Équilatéral',
    sousTitre: '3 côtés égaux',
    themeLabel: 'Scratch 3.0 · Géométrie & Boucles',
    groupe: 'geometrie',
    groupeLabel: 'Géométrie',
    niveaux: 'CE2 – CM1 – CM2 – 6ème',
    couleur: 'magenta',
    shape: 'triangle',
    isGeometryRadar: true,
    previewLabel: 'Aperçu triangle',
    radarHint: 'Survole ou clique sur Aperçu pour voir le tracé bleu recouvrir le triangle rouge.',
    scratchUrl: 'https://scratch.mit.edu/projects/855485425/editor/',
    briquesLibres: '3 briques libres',
    objectifLigne1: [
      { text: 'Sur la scène quadrillée de droite, un ' },
      { text: 'triangle rouge', bold: true },
      { text: ' apparaît au lancement.' },
    ],
    objectifLigne2: [
      { text: 'Ta mission est de programmer le lutin (' },
      { text: 'Sprite1', block: 'sprite' },
      { text: ') pour qu’il trace exactement le même triangle par-dessus (' },
      { text: 'en bleu', block: 'highlight' },
      { text: ').' },
    ],
    consignes: [
      {
        numero: 1,
        titre: 'Observe la zone de programmation',
        parts: [
          {
            text: "Toutes les briques nécessaires sont déjà sorties dans l'espace de travail. Tu n'as pas besoin d'en chercher d'autres dans les menus à gauche.",
          },
        ],
      },
      {
        numero: 2,
        titre: 'Analyse le point de départ',
        parts: [
          { text: 'Le début du programme est déjà assemblé sous le bloc ' },
          { text: 'quand je reçois [start]', block: 'event' },
          { text: " jusqu'au " },
          { text: "stylo en position d'écriture", block: 'pen' },
          { text: '. Lis-le attentivement.' },
        ],
      },
      {
        numero: 3,
        titre: 'Assemble le programme',
        parts: [
          { text: 'Emboîte les ' },
          { text: '3 briques libres', block: 'highlight' },
          { text: ' au bon endroit et dans le bon ordre pour tracer le triangle équilatéral.' },
        ],
      },
      {
        numero: 4,
        titre: 'Teste ton code',
        parts: [
          { text: 'Clique sur le ' },
          { text: 'drapeau vert', block: 'pen' },
          {
            text: ' pour afficher le modèle rouge et vérifier que ton tracé bleu le recouvre parfaitement.',
          },
        ],
      },
    ],
  },
  {
    id: 3,
    slug: 'defi-3',
    numeroLabel: 'Défi #3',
    titre: 'Le Cercle Parfait',
    sousTitre: '36 × 10° = 360°',
    themeLabel: 'Scratch 3.0 · Rotations & Répétitions',
    groupe: 'geometrie',
    groupeLabel: 'Géométrie',
    niveaux: 'CM1 – CM2 – 6ème',
    couleur: 'violet',
    shape: 'circle',
    isGeometryRadar: true,
    previewLabel: 'Aperçu 360°',
    radarHint: 'Survole ou clique sur Aperçu pour voir le tracé bleu recouvrir le cercle rouge.',
    scratchUrl: 'https://scratch.mit.edu/projects/855490401/editor/',
    briquesLibres: '3 briques libres',
    objectifLigne1: [
      { text: 'Sur la scène quadrillée de droite, un ' },
      { text: 'cercle rouge', bold: true },
      { text: ' est déjà dessiné (il apparaît quand tu cliques sur le drapeau vert).' },
    ],
    objectifLigne2: [
      { text: 'Ta mission est de programmer le lutin (' },
      { text: 'Sprite1', block: 'sprite' },
      { text: ') pour qu’il trace exactement le même cercle par-dessus (' },
      { text: 'en bleu', block: 'highlight' },
      { text: ').' },
    ],
    consignes: [
      {
        numero: 1,
        titre: 'Observe la zone de programmation',
        parts: [
          {
            text: "Toutes les briques nécessaires sont déjà sorties dans l'espace de travail. Tu n'as pas besoin d'en chercher d'autres dans les menus à gauche.",
          },
        ],
      },
      {
        numero: 2,
        titre: 'Analyse le point de départ',
        parts: [
          { text: 'Le début du programme est déjà assemblé sous le bloc ' },
          { text: 'quand je reçois [start]', block: 'event' },
          { text: " jusqu'à " },
          { text: "stylo en position d'écriture", block: 'pen' },
          { text: '. Lis-le attentivement pour comprendre comment le stylo est préparé.' },
        ],
      },
      {
        numero: 3,
        titre: 'Assemble le programme',
        parts: [
          { text: 'Emboîte les ' },
          { text: '3 briques libres', block: 'highlight' },
          { text: ' (' },
          { text: 'répéter 36 fois', block: 'control' },
          { text: ', ' },
          { text: 'avancer de 10 pas', block: 'motion' },
          { text: ', ' },
          { text: 'tourner ↻ de 10 degrés', block: 'motion' },
          { text: ') au bon endroit et dans le bon ordre pour tracer le cercle complet (' },
          { text: '36 × 10° = 360°', bold: true },
          { text: ').' },
        ],
      },
      {
        numero: 4,
        titre: 'Teste ton code',
        parts: [
          { text: 'Clique sur le ' },
          { text: 'drapeau vert', block: 'pen' },
          { text: ' (ou déclenche le message ' },
          { text: 'start', block: 'event' },
          { text: ') pour vérifier que le tracé bleu recouvre parfaitement le cercle rouge.' },
        ],
      },
    ],
  },
  {
    id: 4,
    slug: 'defi-4',
    numeroLabel: 'Défi #4',
    titre: "L'Hexagone Parfait",
    sousTitre: '6 côtés × 60°',
    themeLabel: 'Scratch 3.0 · Polygones & Séquences',
    groupe: 'geometrie',
    groupeLabel: 'Géométrie',
    niveaux: 'CM1 – CM2 – 6ème',
    couleur: 'green',
    shape: 'hexagon',
    isGeometryRadar: true,
    previewLabel: 'Aperçu 6 côtés',
    radarHint: "Survole ou clique sur Aperçu pour voir le tracé bleu recouvrir l'hexagone rouge.",
    scratchUrl: 'https://scratch.mit.edu/projects/856710876/editor/',
    briquesLibres: '6 briques libres',
    objectifLigne1: [
      { text: 'Sur la scène quadrillée de droite, un ' },
      { text: 'hexagone rouge', bold: true },
      { text: ' est déjà dessiné.' },
    ],
    objectifLigne2: [
      { text: 'Ta mission est de programmer le lutin (' },
      { text: 'Sprite1', block: 'sprite' },
      { text: ') pour qu’il trace exactement le même hexagone par-dessus (' },
      { text: 'en bleu', block: 'highlight' },
      { text: ').' },
    ],
    consignes: [
      {
        numero: 1,
        titre: 'Observe la zone de programmation',
        parts: [
          {
            text: "Toutes les briques nécessaires sont déjà sorties dans l'espace de travail. Tu n'as pas besoin d'en chercher d'autres dans les menus à gauche.",
          },
        ],
      },
      {
        numero: 2,
        titre: 'Analyse le point de départ',
        parts: [
          { text: 'Le début du programme est déjà assemblé sous le bloc ' },
          { text: 'quand je reçois [start]', block: 'event' },
          { text: '. Lis-le attentivement pour comprendre comment le stylo est préparé.' },
        ],
      },
      {
        numero: 3,
        titre: 'Assemble le programme',
        parts: [
          { text: 'Emboîte les ' },
          { text: '6 briques libres', block: 'highlight' },
          {
            text: " au bon endroit et dans le bon ordre pour tracer l'hexagone (pense à choisir la couleur bleue, placer le stylo, écrire et répéter 6 fois).",
          },
        ],
      },
      {
        numero: 4,
        titre: 'Teste ton code',
        parts: [
          { text: 'Clique sur le ' },
          { text: 'drapeau vert', block: 'pen' },
          { text: ' (ou déclenche le message ' },
          { text: 'start', block: 'event' },
          { text: ") pour vérifier que le tracé bleu recouvre parfaitement l'hexagone rouge." },
        ],
      },
    ],
  },
  {
    id: 5,
    slug: 'defi-5',
    numeroLabel: 'Défi #5',
    titre: 'Le Dodécagone Parfait',
    sousTitre: '12 côtés × 30°',
    themeLabel: 'Scratch 3.0 · Polygones · 12 côtés',
    groupe: 'geometrie',
    groupeLabel: 'Géométrie',
    niveaux: 'CM1 – CM2 – 6ème',
    couleur: 'orange',
    shape: 'dodecagon',
    isGeometryRadar: true,
    previewLabel: 'Aperçu 12 côtés',
    radarHint: 'Survole ou clique sur Aperçu pour voir les 12 segments bleus recouvrir la figure rouge.',
    scratchUrl: 'https://scratch.mit.edu/projects/856715533/editor/',
    briquesLibres: '5 briques libres',
    objectifLigne1: [
      { text: 'Clique sur le drapeau vert en haut à droite de la scène : un ' },
      { text: 'dodécagone rouge', bold: true },
      { text: ' (polygone à 12 côtés) va apparaître sur la grille.' },
    ],
    objectifLigne2: [
      { text: 'Ta mission est de programmer le lutin (' },
      { text: 'Sprite1', block: 'sprite' },
      { text: ') pour qu’il trace exactement le même polygone à 12 côtés par-dessus (' },
      { text: 'en bleu', block: 'highlight' },
      { text: ').' },
    ],
    consignes: [
      {
        numero: 1,
        titre: 'Observe la zone de programmation',
        parts: [
          {
            text: "Toutes les briques nécessaires sont déjà sorties dans l'espace de travail. Tu n'as pas besoin d'en chercher d'autres dans les menus à gauche.",
          },
        ],
      },
      {
        numero: 2,
        titre: 'Analyse le point de départ',
        parts: [
          { text: 'Le début du programme est déjà assemblé sous le bloc ' },
          { text: 'quand je reçois [start]', block: 'event' },
          { text: " jusqu'à " },
          { text: 'mettre la couleur du stylo à [bleu]', block: 'pen' },
          { text: '. Lis-le attentivement pour comprendre comment le stylo est préparé.' },
        ],
      },
      {
        numero: 3,
        titre: 'Assemble le programme',
        parts: [
          { text: 'Emboîte les ' },
          { text: '5 briques libres', block: 'highlight' },
          { text: ' au bon endroit et dans le bon ordre sous ' },
          { text: 'mettre la couleur du stylo à [bleu]', block: 'pen' },
          { text: ' pour tracer les 12 côtés (' },
          { text: 'répéter 12 fois', block: 'control' },
          { text: ' avec ' },
          { text: 'avancer de 30 pas', block: 'motion' },
          { text: ' et ' },
          { text: 'tourner ↻ de 30 degrés', block: 'motion' },
          { text: ').' },
        ],
      },
      {
        numero: 4,
        titre: 'Teste ton code',
        parts: [
          { text: 'Clique sur le ' },
          { text: 'drapeau vert', block: 'pen' },
          {
            text: ' pour faire apparaître le dodécagone rouge et vérifier que ton tracé bleu le recouvre parfaitement.',
          },
        ],
      },
    ],
  },
  {
    id: 6,
    slug: 'defi-6',
    numeroLabel: 'Défi #6',
    titre: 'La Maison Parfaite',
    sousTitre: 'Carré + Toit triangulaire',
    themeLabel: 'Scratch 3.0 · Combinaison de formes',
    groupe: 'geometrie',
    groupeLabel: 'Géométrie',
    niveaux: 'CM2 – 6ème',
    couleur: 'cyan',
    shape: 'house',
    isGeometryRadar: true,
    previewLabel: 'Aperçu maison',
    radarHint: 'Survole ou clique sur Aperçu pour voir le carré puis le toit recouvrir la maison rouge.',
    scratchUrl: 'https://scratch.mit.edu/projects/856729656/editor/',
    briquesLibres: '2 boucles + 6 briques',
    objectifLigne1: [
      { text: 'Sur la scène de droite, une ' },
      { text: 'maison rouge', bold: true },
      { text: " (composée d'un carré et d'un toit triangulaire) est déjà dessinée." },
    ],
    objectifLigne2: [
      { text: 'Ta mission est de programmer le lutin (' },
      { text: 'Sprite1', block: 'sprite' },
      { text: ') pour qu’il trace exactement la même maison par-dessus (' },
      { text: 'en bleu', block: 'highlight' },
      { text: '), en combinant deux formes géométriques.' },
    ],
    consignes: [
      {
        numero: 1,
        titre: 'Observe la zone de programmation',
        parts: [
          { text: "Toutes les briques nécessaires sont déjà sorties dans l'espace de travail (" },
          { text: '2 boucles et 6 briques de mouvement', block: 'highlight' },
          { text: "). Tu n'as pas besoin d'en chercher d'autres à gauche." },
        ],
      },
      {
        numero: 2,
        titre: 'Analyse le point de départ',
        parts: [
          { text: 'Le début du programme est déjà assemblé sous ' },
          { text: 'quand je reçois [start]', block: 'event' },
          { text: " jusqu'à " },
          { text: "s'orienter à (90)", block: 'motion' },
          { text: ' en bas à gauche (' },
          { text: 'x: -60, y: -60', bold: true },
          { text: '), avec le stylo prêt.' },
        ],
      },
      {
        numero: 3,
        titre: 'Assemble les deux étapes',
        parts: [
          { text: "Emboîte d'abord la boucle " },
          { text: 'répéter (4) fois', block: 'control' },
          { text: ' pour tracer le carré (côté 120 pas, tourner ↺ de 90 degrés), puis place la brique ' },
          { text: 'aller à x: (-60) y: (60)', block: 'motion' },
          { text: ', réoriente le lutin à ' },
          { text: '(90)', block: 'motion' },
          { text: ' et emboîte la boucle ' },
          { text: 'répéter (3) fois', block: 'control' },
          { text: ' pour le toit (avancer de 120 pas, tourner ↻ de -120 degrés).' },
        ],
      },
      {
        numero: 4,
        titre: 'Teste ton code',
        parts: [
          { text: 'Clique sur le ' },
          { text: 'drapeau vert', block: 'pen' },
          {
            text: ' pour afficher le modèle rouge et vérifier que le tracé bleu le recouvre parfaitement.',
          },
        ],
      },
    ],
  },
  {
    id: 7,
    slug: 'defi-7',
    numeroLabel: 'Défi #7',
    titre: 'La Rosace de Cercles',
    sousTitre: 'Spirographe · 18 cercles',
    themeLabel: 'Scratch 3.0 · Boucles imbriquées',
    groupe: 'geometrie',
    groupeLabel: 'Géométrie',
    niveaux: 'CM2 – 6ème',
    couleur: 'magenta',
    shape: 'rosette',
    isGeometryRadar: true,
    previewLabel: 'Aperçu 18 cercles',
    radarHint: 'Survole ou clique sur Aperçu pour voir les 18 cercles bleus recouvrir la rosace rouge.',
    scratchUrl: 'https://scratch.mit.edu/projects/856732265/editor/',
    briquesLibres: '7 briques libres',
    objectifLigne1: [
      { text: 'Sur la scène quadrillée de droite, une ' },
      { text: 'rosace rouge composée de 18 cercles', bold: true },
      { text: ' est déjà dessinée.' },
    ],
    objectifLigne2: [
      { text: 'Ta mission est de programmer le lutin (' },
      { text: 'Sprite1', block: 'sprite' },
      { text: ') pour qu’il trace exactement la même rosace par-dessus (' },
      { text: 'en bleu', block: 'highlight' },
      { text: ') en imbriquant deux boucles.' },
    ],
    consignes: [
      {
        numero: 1,
        titre: 'Observe la zone de programmation',
        parts: [
          {
            text: "Toutes les briques nécessaires sont déjà sorties dans l'espace de travail. Tu n'as pas besoin d'en chercher d'autres dans les menus à gauche.",
          },
        ],
      },
      {
        numero: 2,
        titre: 'Analyse le point de départ',
        parts: [
          { text: 'Le début du programme est déjà assemblé sous le bloc ' },
          { text: 'quand le drapeau vert est cliqué', block: 'event' },
          { text: ' (orientation à 90°, taille du stylo 3, couleur bleue, ' },
          { text: 'relever le stylo', block: 'pen' },
          { text: ').' },
        ],
      },
      {
        numero: 3,
        titre: 'Prépare et imbrique les 7 briques libres',
        parts: [
          { text: "Place d'abord " },
          { text: 'aller à x: 0 y: 0', block: 'motion' },
          { text: ' et ' },
          { text: "stylo en position d'écriture", block: 'pen' },
          { text: ', puis glisse la boucle ' },
          { text: 'répéter 36 fois', block: 'control' },
          { text: ' (contenant ' },
          { text: 'avancer de 10 pas', block: 'motion' },
          { text: ' et ' },
          { text: 'tourner ↺ de 10 degrés', block: 'motion' },
          { text: ') et le bloc ' },
          { text: 'tourner ↻ de 20 degrés', block: 'motion' },
          { text: " à l'intérieur de la grande boucle " },
          { text: 'répéter 18 fois', block: 'control' },
          { text: '.' },
        ],
      },
      {
        numero: 4,
        titre: 'Teste ton code',
        parts: [
          { text: 'Clique sur le ' },
          { text: 'drapeau vert', block: 'pen' },
          { text: ' pour vérifier que le tracé bleu des ' },
          { text: '18 cercles', block: 'highlight' },
          { text: ' recouvre parfaitement la rosace rouge.' },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 2 : MOUVEMENT & ACTION (#8 à #10)
  // =========================================================================
  {
    id: 8,
    slug: 'defi-8',
    numeroLabel: 'Défi #8',
    titre: 'Le Pilote de Flèches',
    sousTitre: 'Contrôle directionnel · Axes X et Y',
    themeLabel: 'Scratch 3.0 · Conditions & Mouvements',
    groupe: 'mouvement',
    groupeLabel: 'Mouvement',
    niveaux: 'CE2 – CM1 – CM2 – 6ème',
    couleur: 'cyan',
    shape: 'arrows',
    isGeometryRadar: false,
    previewLabel: 'Tester les 4 directions',
    radarHint: 'Utilise les boutons fléchés ci-dessous pour déplacer le lutin sur les axes X et Y.',
    scratchUrl: 'https://scratch.mit.edu/projects/609014037/editor/',
    briquesLibres: '4 conditions + 4 mouvements',
    objectifLigne1: [
      { text: 'Sur la scène de droite, le lutin (' },
      { text: 'Sprite1', block: 'sprite' },
      { text: ') attend tes commandes.' },
    ],
    objectifLigne2: [
      { text: 'Ta mission est de programmer le lutin pour qu’il puisse se déplacer dans les ' },
      { text: '4 directions (haut, bas, gauche, droite)', block: 'highlight' },
      { text: ' avec les flèches du clavier.' },
    ],
    consignes: [
      {
        numero: 1,
        titre: 'Observe la zone de programmation',
        parts: [
          { text: "Toutes les briques nécessaires sont déjà sorties dans l'espace de travail (" },
          { text: '4 blocs si ... alors', block: 'control' },
          { text: ' et ' },
          { text: '4 blocs ajouter ...', block: 'motion' },
          { text: "). Tu n'as pas besoin d'en chercher d'autres à gauche." },
        ],
      },
      {
        numero: 2,
        titre: 'Analyse le point de départ',
        parts: [
          { text: 'Le début du programme est déjà assemblé sous ' },
          { text: 'quand ⚑ est cliqué', block: 'event' },
          { text: ' avec une boucle ' },
          { text: 'répéter indéfiniment', block: 'control' },
          { text: ' prête à recevoir les commandes.' },
        ],
      },
      {
        numero: 3,
        titre: 'Associe chaque flèche à son mouvement',
        parts: [
          { text: 'Glisse le bon bloc bleu dans chaque bloc ' },
          { text: 'si <touche ... pressée ?> alors', block: 'control' },
          { text: ' (rappel : ' },
          { text: 'x', bold: true },
          { text: ' gère la gauche et la droite, ' },
          { text: 'y', bold: true },
          { text: ' gère le haut et le bas), puis place les ' },
          { text: '4 blocs', block: 'highlight' },
          { text: ' dans la boucle ' },
          { text: 'répéter indéfiniment', block: 'control' },
          { text: '.' },
        ],
      },
      {
        numero: 4,
        titre: 'Teste ton code',
        parts: [
          { text: 'Clique sur le ' },
          { text: 'drapeau vert', block: 'pen' },
          { text: ' et appuie sur les ' },
          { text: '4 flèches du clavier', block: 'highlight' },
          { text: ' pour vérifier que le lutin se déplace dans le bon sens.' },
        ],
      },
    ],
  },
  {
    id: 9,
    slug: 'defi-9',
    numeroLabel: 'Défi #9',
    titre: 'La Course-Poursuite',
    sousTitre: 'Chat & Souris · Taille 50% & Guidage',
    themeLabel: 'Scratch 3.0 · Boucle infinie & Souris',
    groupe: 'mouvement',
    groupeLabel: 'Mouvement',
    niveaux: 'CE2 – CM1 – CM2 – 6ème',
    couleur: 'magenta',
    shape: 'chase',
    isGeometryRadar: false,
    previewLabel: 'Tester la poursuite',
    radarHint: 'Déplace ta souris dans la grille pour guider le chat vers le curseur.',
    scratchUrl: 'https://scratch.mit.edu/projects/609015980/editor/',
    briquesLibres: '5 briques libres',
    objectifLigne1: [
      { text: 'Sur la scène se trouvent le chat (' },
      { text: 'Sprite1', block: 'sprite' },
      { text: ') et une souris (' },
      { text: 'Mouse1', block: 'sprite' },
      { text: ').' },
    ],
    objectifLigne2: [
      { text: 'Ta mission est de programmer le chat pour qu’il réduise sa ' },
      { text: 'taille à 50 %', bold: true },
      { text: ' et qu’il ' },
      { text: 'suive continuellement le curseur de la souris', block: 'highlight' },
      { text: ' dès que le drapeau vert est cliqué.' },
    ],
    consignes: [
      {
        numero: 1,
        titre: 'Observe la zone de programmation',
        parts: [
          { text: 'Les ' },
          { text: '5 briques nécessaires', block: 'highlight' },
          { text: " sont déjà sorties et séparées dans l'espace de travail (" },
          { text: 'quand ⚑ est cliqué', block: 'event' },
          { text: ', ' },
          { text: 'mettre la taille à (50) %', block: 'looks' },
          { text: ', ' },
          { text: 'répéter indéfiniment', block: 'control' },
          { text: ', ' },
          { text: "s'orienter vers [pointeur de souris]", block: 'motion' },
          { text: ', ' },
          { text: 'avancer de (5) pas', block: 'motion' },
          { text: ').' },
        ],
      },
      {
        numero: 2,
        titre: "Prépare l'initialisation",
        parts: [
          { text: 'Place le bloc ' },
          { text: 'mettre la taille à (50) % de la taille initiale', block: 'looks' },
          { text: ' juste sous le bloc de départ ' },
          { text: 'quand ⚑ est cliqué', block: 'event' },
          { text: " (avant la boucle, car la taille n'a besoin d'être réglée qu'une seule fois)." },
        ],
      },
      {
        numero: 3,
        titre: 'Assemble la poursuite continue',
        parts: [
          { text: 'Accroche la boucle ' },
          { text: 'répéter indéfiniment', block: 'control' },
          { text: " à la suite, puis glisse à l'intérieur les blocs " },
          { text: "s'orienter vers [pointeur de souris]", block: 'motion' },
          { text: ' et ' },
          { text: 'avancer de (5) pas', block: 'motion' },
          { text: '.' },
        ],
      },
      {
        numero: 4,
        titre: 'Teste ton code',
        parts: [
          { text: 'Clique sur le ' },
          { text: 'drapeau vert', block: 'pen' },
          { text: ' et déplace le pointeur de ta souris (ou essaie de rattraper ' },
          { text: 'Mouse1', block: 'sprite' },
          { text: ") pour vérifier que le chat s'oriente et avance sans arrêt vers le curseur." },
        ],
      },
    ],
  },
  {
    id: 10,
    slug: 'defi-10',
    numeroLabel: 'Défi #10',
    titre: 'Le Vol du Perroquet',
    sousTitre: '2 scripts parallèles & costumes',
    themeLabel: 'Scratch 3.0 · Parallélisme & Rebonds',
    groupe: 'mouvement',
    groupeLabel: 'Mouvement',
    niveaux: 'CM1 – CM2 – 6ème',
    couleur: 'green',
    shape: 'parrot',
    isGeometryRadar: false,
    previewLabel: 'Tester le vol',
    radarHint: 'Orientation gauche-droite : le perroquet rebondit sans se retourner la tête en bas.',
    scratchUrl: 'https://scratch.mit.edu/projects/610300027/editor/',
    briquesLibres: '2 scripts parallèles',
    objectifLigne1: [
      { text: 'Dans le décor de la jungle, le perroquet (' },
      { text: 'Parrot', block: 'sprite' },
      { text: ') est prêt à décoller.' },
    ],
    objectifLigne2: [
      { text: 'Ta mission est de le programmer avec ' },
      { text: 'deux scripts qui fonctionnent en même temps', bold: true },
      { text: " pour qu'il vole en aller-retour d'un bord à l'autre de la jungle tout en " },
      { text: 'battant des ailes en continu', block: 'highlight' },
      { text: '.' },
    ],
    consignes: [
      {
        numero: 1,
        titre: 'Observe la zone de programmation',
        parts: [
          { text: "Toutes les briques nécessaires sont déjà sorties dans l'espace de travail (dont " },
          { text: 'deux blocs', bold: true },
          { text: ' ' },
          { text: 'quand ⚑ est cliqué', block: 'event' },
          { text: ' et ' },
          { text: 'deux boucles', bold: true },
          { text: ' ' },
          { text: 'répéter indéfiniment', block: 'control' },
          { text: ').' },
        ],
      },
      {
        numero: 2,
        titre: 'Construis le script de vol',
        parts: [
          { text: 'Sous le premier ' },
          { text: 'quand ⚑ est cliqué', block: 'event' },
          { text: ', place ' },
          { text: 'aller à x: (-123) y: (28)', block: 'motion' },
          { text: ', ' },
          { text: 'fixer le sens de rotation [gauche-droite]', block: 'motion' },
          { text: ', puis ' },
          { text: 'répéter indéfiniment', block: 'control' },
          { text: ' avec ' },
          { text: 'avancer de (10) pas', block: 'motion' },
          { text: ' et ' },
          { text: 'rebondir si le bord est atteint', block: 'motion' },
          { text: '.' },
        ],
      },
      {
        numero: 3,
        titre: "Construis le script d'animation",
        parts: [
          { text: 'Sous le second ' },
          { text: 'quand ⚑ est cliqué', block: 'event' },
          { text: ', place la deuxième boucle ' },
          { text: 'répéter indéfiniment', block: 'control' },
          { text: ' avec ' },
          { text: 'costume suivant', block: 'looks' },
          { text: ' et ' },
          { text: 'attendre (0.2) secondes', block: 'control' },
          { text: '.' },
        ],
      },
      {
        numero: 4,
        titre: 'Teste ton code',
        parts: [
          { text: 'Clique sur le ' },
          { text: 'drapeau vert', block: 'pen' },
          {
            text: " pour vérifier que le perroquet bat des ailes et rebondit sur les bords sans se retrouver la tête à l'envers.",
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 3 : LOGIQUE, CAPTEURS & CLONES (#11 à #14)
  // =========================================================================
  {
    id: 11,
    slug: 'defi-11',
    numeroLabel: 'Défi #11',
    titre: 'Le Dialogue des Dinosaures',
    sousTitre: 'Synchronisation dire & attendre',
    themeLabel: 'Scratch 3.0 · Synchronisation & Dialogue',
    groupe: 'logique',
    groupeLabel: 'Logique & Clones',
    niveaux: 'CM1 – CM2 – 6ème',
    couleur: 'orange',
    shape: 'dinos',
    isGeometryRadar: false,
    previewLabel: 'Aperçu dialogue',
    radarHint: "Quand l'un parle pendant 2 secondes, l'autre attend pendant 2 secondes.",
    scratchUrl: 'https://scratch.mit.edu/projects/610304352/editor/',
    briquesLibres: '2 lutins synchronisés',
    objectifLigne1: [
      { text: 'Sur la scène préhistorique, deux dinosaures (' },
      { text: 'Dinosaur1', block: 'sprite' },
      { text: ' et ' },
      { text: 'Dinosaur3', block: 'sprite' },
      { text: ') doivent discuter ' },
      { text: 'à tour de rôle', bold: true },
      { text: ' sans parler en même temps.' },
    ],
    objectifLigne2: [
      { text: "Ta mission est d'assembler les briques de dialogue (" },
      { text: 'dire', block: 'looks' },
      { text: ') et de temps (' },
      { text: 'attendre', block: 'control' },
      { text: ') pour synchroniser leur conversation.' },
    ],
    consignes: [
      {
        numero: 1,
        titre: 'Observe les deux lutins',
        parts: [
          { text: 'Clique sur ' },
          { text: 'Dinosaur1', block: 'sprite' },
          { text: ' (le diplodocus) puis sur ' },
          { text: 'Dinosaur3', block: 'sprite' },
          {
            text: ' (le ptérodactyle) en bas à droite pour voir les briques déjà préparées dans chacune de leurs zones de programmation.',
          },
        ],
      },
      {
        numero: 2,
        titre: 'Analyse le rythme du dialogue',
        parts: [
          {
            text: "Pour qu'un personnage écoute pendant que l'autre parle pendant 2 secondes, il faut utiliser un bloc ",
          },
          { text: 'attendre (2) secondes', block: 'control' },
          { text: ' au bon moment.' },
        ],
      },
      {
        numero: 3,
        titre: 'Assemble les répliques',
        parts: [
          { text: 'Emboîte les briques ' },
          { text: 'dire [...] pendant (2) secondes', block: 'looks' },
          { text: ' et ' },
          { text: 'attendre (2) secondes', block: 'control' },
          { text: ' sous ' },
          { text: 'quand ⚑ est cliqué', block: 'event' },
          { text: ' dans le bon ordre logique (salutation, question sur le vol, réponse...).' },
        ],
      },
      {
        numero: 4,
        titre: 'Teste la conversation',
        parts: [
          { text: 'Clique sur le ' },
          { text: 'drapeau vert', block: 'pen' },
          {
            text: " pour vérifier que les bulles de dialogue s'affichent à tour de rôle et sans se chevaucher.",
          },
        ],
      },
    ],
  },
  {
    id: 12,
    slug: 'defi-12',
    numeroLabel: 'Défi #12',
    titre: "Le Gardien d'Alerte",
    sousTitre: 'Izual & Sprite1 · Seuil 150 pas',
    themeLabel: 'Scratch 3.0 · Capteur de distance & Si/Sinon',
    groupe: 'logique',
    groupeLabel: 'Logique & Clones',
    niveaux: 'CM1 – CM2 – 6ème',
    couleur: 'violet',
    shape: 'guardian',
    isGeometryRadar: false,
    previewLabel: "Tester l'approche",
    radarHint: 'Glisse le chat vers Izual : sous 150 pas, la branche ALORS déclenche son alerte.',
    scratchUrl: 'https://scratch.mit.edu/projects/610328168/editor/',
    briquesLibres: 'Capteur distance + Si/Sinon',
    objectifLigne1: [
      { text: 'Sur la scène de droite, le gardien ailé (' },
      { text: 'Izual', block: 'sprite' },
      { text: ') surveille le passage face au chat (' },
      { text: 'Sprite1', block: 'sprite' },
      { text: ').' },
    ],
    objectifLigne2: [
      { text: 'Ta mission est de programmer ' },
      { text: 'Izual', block: 'sprite' },
      { text: " pour qu'il " },
      { text: "s'anime dès que Sprite1 s'approche à moins de 150 pas", block: 'highlight' },
      { text: ", et reprenne sa posture de garde dès qu'il s'éloigne." },
    ],
    consignes: [
      {
        numero: 1,
        titre: 'Observe la zone de programmation',
        parts: [
          { text: "Toutes les briques nécessaires sont déjà sorties dans l'espace de travail du lutin " },
          { text: 'Izual', block: 'sprite' },
          { text: ". Tu n'as pas besoin d'en chercher d'autres dans les menus à gauche." },
        ],
      },
      {
        numero: 2,
        titre: 'Prépare le gardien',
        parts: [
          { text: 'Sous le bloc ' },
          { text: 'quand ⚑ est cliqué', block: 'event' },
          { text: ', fixe sa taille à ' },
          { text: '150 %', block: 'looks' },
          { text: ' puis emboîte la boucle ' },
          { text: 'répéter indéfiniment', block: 'control' },
          { text: '.' },
        ],
      },
      {
        numero: 3,
        titre: "Assemble la condition d'alerte",
        parts: [
          { text: 'Glisse le capteur ' },
          { text: 'distance de [Sprite1]', block: 'sensing' },
          { text: " dans la case gauche de l'opérateur " },
          { text: '< 150', block: 'operator' },
          { text: ', puis place ce test vert dans la condition ' },
          { text: 'si < ... > alors ... sinon', block: 'control' },
          { text: " à l'intérieur de la boucle." },
        ],
      },
      {
        numero: 4,
        titre: 'Programme les deux réactions et teste',
        parts: [
          { text: 'Place ' },
          { text: 'costume suivant', block: 'looks' },
          { text: ' dans la partie ' },
          { text: 'alors', bold: true },
          { text: ' (alerte proche) et ' },
          { text: 'basculer sur le costume [Izual16]', block: 'looks' },
          { text: ' dans la partie ' },
          { text: 'sinon', bold: true },
          { text: ' (repos), puis clique sur le ' },
          { text: 'drapeau vert', block: 'pen' },
          { text: ' et déplace ' },
          { text: 'Sprite1', block: 'sprite' },
          { text: ' pour vérifier.' },
        ],
      },
    ],
  },
  {
    id: 13,
    slug: 'defi-13',
    numeroLabel: 'Défi #13',
    titre: 'La Comète Magique',
    sousTitre: 'Clones & Traînée Arc-en-ciel',
    themeLabel: 'Scratch 3.0 · Clonage & Effets couleur',
    groupe: 'logique',
    groupeLabel: 'Logique & Clones',
    niveaux: 'CM2 – 6ème',
    couleur: 'magenta',
    shape: 'comet',
    isGeometryRadar: false,
    previewLabel: 'Tester la comète',
    radarHint: "Survole l'espace étoilé pour guider la balle et observer ses clones arc-en-ciel.",
    scratchUrl: 'https://scratch.mit.edu/projects/855413023/editor/',
    briquesLibres: '11 briques · 2 scripts',
    objectifLigne1: [
      { text: "Dans l'espace étoilé de droite flotte la sphère violette (" },
      { text: 'Ball', block: 'sprite' },
      { text: ').' },
    ],
    objectifLigne2: [
      { text: 'Ta mission est de programmer la balle pour qu’elle ' },
      { text: 'suive le pointeur de la souris', block: 'highlight' },
      { text: ' tout en laissant derrière elle une ' },
      { text: 'traînée magique de clones qui changent de couleur et rétrécissent', bold: true },
      { text: ' avant de disparaître.' },
    ],
    consignes: [
      {
        numero: 1,
        titre: 'Observe les 11 briques libres',
        parts: [
          {
            text: 'Toutes les briques nécessaires sont déjà sorties dans la zone de programmation. Tu vas construire ',
          },
          { text: 'deux scripts distincts', block: 'highlight' },
          { text: ' : un pour déplacer la balle et un pour animer ses clones.' },
        ],
      },
      {
        numero: 2,
        titre: 'Assemble le script principal',
        parts: [
          { text: 'Sous ' },
          { text: 'quand ⚑ est cliqué', block: 'event' },
          { text: ', fixe ' },
          { text: 'mettre la taille à (100) %', block: 'looks' },
          { text: ', puis place une boucle ' },
          { text: 'répéter indéfiniment', block: 'control' },
          { text: ' contenant ' },
          { text: "s'orienter vers [pointeur de souris]", block: 'motion' },
          { text: ', ' },
          { text: 'avancer de (5) pas', block: 'motion' },
          { text: ' et ' },
          { text: 'créer un clone de [moi-même]', block: 'control' },
          { text: '.' },
        ],
      },
      {
        numero: 3,
        titre: 'Assemble le script des clones',
        parts: [
          { text: 'Sous ' },
          { text: 'quand je commence comme un clone', block: 'control' },
          { text: ', place une boucle ' },
          { text: 'répéter (20) fois', block: 'control' },
          { text: " avec à l'intérieur " },
          { text: 'ajouter (-3) à la taille', block: 'looks' },
          { text: ' et ' },
          { text: "ajouter (5) à l'effet [couleur]", block: 'looks' },
          { text: ', puis termine tout en bas par ' },
          { text: 'supprimer ce clone', block: 'control' },
          { text: '.' },
        ],
      },
      {
        numero: 4,
        titre: 'Teste ta comète',
        parts: [
          { text: 'Clique sur le ' },
          { text: 'drapeau vert', block: 'pen' },
          { text: ", déplace ta souris dans l'espace et admire la " },
          { text: 'traînée arc-en-ciel', block: 'highlight' },
          { text: ' qui rétrécit et disparaît derrière la balle.' },
        ],
      },
    ],
  },
  {
    id: 14,
    slug: 'defi-14',
    numeroLabel: 'Défi #14',
    titre: "L'Alerte Galactique",
    sousTitre: 'Clones en chute & Tir au clic',
    themeLabel: 'Scratch 3.0 · Clones & Détection clic',
    groupe: 'logique',
    groupeLabel: 'Logique & Clones',
    niveaux: 'CM2 – 6ème',
    couleur: 'cyan',
    shape: 'galactic',
    isGeometryRadar: false,
    previewLabel: 'Simuler le défi',
    radarHint: 'Clique directement sur les vaisseaux colorés dans le radar pour les neutraliser.',
    scratchUrl: 'https://scratch.mit.edu/projects/855438618/editor/',
    briquesLibres: '2 programmes + chute',
    objectifLigne1: [
      { text: "Dans l'espace intergalactique, une pluie de petits vaisseaux colorés (" },
      { text: 'starwar', block: 'sprite' },
      { text: ') tombe du ciel.' },
    ],
    objectifLigne2: [
      { text: "Ta mission est d'assembler les briques de " },
      { text: 'deux programmes', bold: true },
      { text: ' (générateur de clones et détection de clic) pour ' },
      { text: 'faire apparaître les clones en continu et les détruire au clic', block: 'highlight' },
      { text: '.' },
    ],
    consignes: [
      {
        numero: 1,
        titre: 'Observe la zone de programmation',
        parts: [
          { text: 'Deux zones encadrées de commentaires jaunes (' },
          { text: 'programme 1', block: 'event' },
          { text: ' et ' },
          { text: 'programme 2', block: 'event' },
          { text: ") contiennent toutes les briques libres nécessaires, tandis qu'un " },
          { text: '3e script de chute', block: 'highlight' },
          { text: ' est déjà prêt en bas.' },
        ],
      },
      {
        numero: 2,
        titre: 'Assemble le programme 2 (à droite)',
        parts: [
          { text: 'Sous ' },
          { text: 'quand ⚑ est cliqué', block: 'event' },
          { text: ', cache le lutin original (' },
          { text: 'cacher', block: 'looks' },
          { text: '), puis crée une boucle ' },
          { text: 'répéter indéfiniment', block: 'control' },
          { text: ' contenant ' },
          { text: 'créer un clone de [moi-même]', block: 'control' },
          { text: ' et ' },
          { text: 'attendre (1) secondes', block: 'control' },
          { text: '.' },
        ],
      },
      {
        numero: 3,
        titre: 'Assemble le programme 1 (à gauche)',
        parts: [
          { text: 'Sous ' },
          { text: 'quand je commence comme un clone', block: 'control' },
          { text: ', place ' },
          { text: 'répéter indéfiniment', block: 'control' },
          { text: ' avec une condition ' },
          { text: 'si <touche le [pointeur de souris] ? et souris pressée ?> alors', block: 'control' },
          { text: ' qui exécute ' },
          { text: 'supprimer ce clone', block: 'control' },
          { text: '.' },
        ],
      },
      {
        numero: 4,
        titre: 'Teste ton code',
        parts: [
          { text: 'Clique sur le ' },
          { text: 'drapeau vert', block: 'pen' },
          { text: ' pour lancer la pluie galactique et ' },
          { text: 'clique sur les clones qui tombent', block: 'highlight' },
          { text: ' pour les faire disparaître.' },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 4 : VARIABLES & JEUX (#15 à #16)
  // =========================================================================
  {
    id: 15,
    slug: 'defi-15',
    numeroLabel: 'Défi #15',
    titre: 'Le Décollage de la Fusée',
    sousTitre: 'Variable vitesse & Gravité',
    themeLabel: 'Scratch 3.0 · Propulsion & Variables',
    groupe: 'variables',
    groupeLabel: 'Variables & Jeux',
    niveaux: 'CM2 – 6ème',
    couleur: 'orange',
    shape: 'rocket',
    isGeometryRadar: false,
    previewLabel: 'Maintenir Flèche Haut',
    radarHint: 'Maintiens le bouton (ou la touche Flèche Haut du clavier) pour faire décoller la fusée.',
    scratchUrl: 'https://scratch.mit.edu/projects/855447873/editor/',
    briquesLibres: 'Variable vitesse (-4 à +5)',
    objectifLigne1: [
      { text: 'Sur la base de lancement, la fusée (' },
      { text: 'Rocketship', block: 'sprite' },
      { text: ') attend tes commandes au sol (' },
      { text: 'x: 0, y: -161', bold: true },
      { text: ').' },
    ],
    objectifLigne2: [
      { text: 'Ta mission est de programmer ' },
      { text: 'le moteur et la gravité', bold: true },
      { text: ' pour la faire ' },
      { text: 'décoller avec la flèche haut', block: 'highlight' },
      { text: ', allumer ses réacteurs en montée et retomber doucement quand tu relâches la touche.' },
    ],
    consignes: [
      {
        numero: 1,
        titre: 'Observe la zone de programmation',
        parts: [
          { text: 'Deux scripts à droite gèrent déjà le départ au sol (' },
          { text: 'y: -161', bold: true },
          { text: ') et les limites de vitesse (' },
          { text: 'entre -4 et 5', block: 'highlight' },
          { text: '). Toutes les briques manquantes sont à gauche.' },
        ],
      },
      {
        numero: 2,
        titre: 'Active le déplacement vertical',
        parts: [
          { text: 'Sous ' },
          { text: 'quand ⚑ est cliqué', block: 'event' },
          { text: ' et dans ' },
          { text: 'répéter indéfiniment', block: 'control' },
          { text: ', place ' },
          { text: 'ajouter (vitesse) à y', block: 'motion' },
          { text: ' pour faire monter ou descendre la fusée selon sa vitesse.' },
        ],
      },
      {
        numero: 3,
        titre: 'Gère la poussée et la gravité',
        parts: [
          { text: 'Emboîte le 1er bloc ' },
          { text: 'si <touche [flèche haut] pressée ?> alors ... sinon', block: 'control' },
          { text: ' pour ' },
          { text: 'ajouter (0.2) à [vitesse]', block: 'variable' },
          { text: ' quand on appuie sur la flèche haut, et ' },
          { text: 'ajouter (-0.2) à [vitesse]', block: 'variable' },
          { text: ' sinon.' },
        ],
      },
      {
        numero: 4,
        titre: 'Allume les réacteurs',
        parts: [
          { text: 'Emboîte le 2e bloc ' },
          { text: 'si <(vitesse) > (0)> alors ... sinon', block: 'control' },
          { text: ' pour afficher ' },
          { text: 'rocketship-e2', block: 'looks' },
          { text: ' (flamme) en montée et ' },
          { text: 'Rocketship-a', block: 'looks' },
          { text: ' en descente, puis clique sur le ' },
          { text: 'drapeau vert', block: 'pen' },
          { text: '.' },
        ],
      },
    ],
  },
  {
    id: 16,
    slug: 'defi-16',
    numeroLabel: 'Défi #16',
    titre: 'Le Quiz Sous-Marin',
    sousTitre: 'Tables de multiplication · 10 questions',
    themeLabel: 'Scratch 3.0 · Calcul & Variables',
    groupe: 'variables',
    groupeLabel: 'Variables & Jeux',
    niveaux: 'CM2 – 6ème',
    couleur: 'green',
    shape: 'quiz',
    isGeometryRadar: false,
    previewLabel: 'Nouvelle série',
    radarHint: 'Réponds directement aux multiplications dans le simulateur pour tester les variables J, score et F.',
    scratchUrl: 'https://scratch.mit.edu/projects/857220905/editor/',
    briquesLibres: '6 bulles variables (nb1, nb2)',
    objectifLigne1: [
      { text: 'Sur la scène sous-marine à droite, le plongeur (' },
      { text: 'Sprite1', block: 'sprite' },
      { text: ') te pose ' },
      { text: '10 multiplications au hasard', bold: true },
      { text: '.' },
    ],
    objectifLigne2: [
      { text: 'Ta mission est de glisser les ' },
      { text: '6 bulles de variables', block: 'highlight' },
      { text: ' (' },
      { text: 'nb1', block: 'variable' },
      { text: ' et ' },
      { text: 'nb2', block: 'variable' },
      { text: ') dans les emplacements vides pour vérifier ta réponse et compter les points (' },
      { text: 'score', block: 'variable' },
      { text: ', ' },
      { text: 'J', block: 'variable' },
      { text: ' et ' },
      { text: 'F', block: 'variable' },
      { text: ').' },
    ],
    consignes: [
      {
        numero: 1,
        titre: 'Observe les briques libres',
        parts: [
          { text: 'Repère les ' },
          { text: '6 bulles orange', block: 'highlight' },
          { text: ' (' },
          { text: 'nb1', block: 'variable' },
          { text: ' et ' },
          { text: 'nb2', block: 'variable' },
          { text: ") sorties à droite du programme principal. Tu n'as pas besoin d'en chercher d'autres dans les menus à gauche." },
        ],
      },
      {
        numero: 2,
        titre: 'Complète la question (demander)',
        parts: [
          { text: 'Glisse une bulle ' },
          { text: 'nb1', block: 'variable' },
          { text: ' dans le premier trou de ' },
          { text: 'regrouper', block: 'operator' },
          { text: ' et une bulle ' },
          { text: 'nb2', block: 'variable' },
          { text: ' dans le second trou (après le ' },
          { text: 'X', block: 'operator' },
          { text: ") pour afficher l'opération." },
        ],
      },
      {
        numero: 3,
        titre: 'Vérifie la réponse (si ... alors)',
        parts: [
          { text: 'Place ' },
          { text: 'nb1', block: 'variable' },
          { text: ' et ' },
          { text: 'nb2', block: 'variable' },
          { text: ' dans la multiplication verte ' },
          { text: '( ) * ( )', block: 'operator' },
          { text: ' qui compare le produit à ' },
          { text: 'réponse', block: 'sensing' },
          { text: '.' },
        ],
      },
      {
        numero: 4,
        titre: 'Affiche la correction (sinon) & teste',
        parts: [
          { text: 'Glisse les deux dernières bulles ' },
          { text: 'nb1', block: 'variable' },
          { text: ' et ' },
          { text: 'nb2', block: 'variable' },
          { text: ' dans la multiplication de la bulle ' },
          { text: 'dire', block: 'looks' },
          { text: ' du ' },
          { text: 'sinon', bold: true },
          { text: ', puis clique sur le ' },
          { text: 'drapeau vert', block: 'pen' },
          { text: ' pour tester tes 10 calculs.' },
        ],
      },
    ],
  },
];

const DEFIS_STORAGE_KEY = 'infotram-defis-tram-steps-v1';

export type DefisCheckedMap = Record<string, boolean>;

export function loadDefisProgress(): DefisCheckedMap {
  try {
    const raw = localStorage.getItem(DEFIS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return {};
    const cleaned: DefisCheckedMap = {};
    for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
      if (v === true) {
        cleaned[k] = true;
      }
    }
    return cleaned;
  } catch {
    return {};
  }
}

export function saveDefisProgress(state: DefisCheckedMap): void {
  try {
    localStorage.setItem(DEFIS_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage failures in private browsing mode
  }
}

export function getDefiStepKey(defiId: number, stepNumero: number): string {
  return `defi-${defiId}-step-${stepNumero}`;
}

export function countDefiCompletedSteps(
  defi: DefiRobotScratch,
  checked: DefisCheckedMap
): number {
  return defi.consignes.filter((step) =>
    Boolean(checked[getDefiStepKey(defi.id, step.numero)])
  ).length;
}

export function findDefiById(id: number): DefiRobotScratch | undefined {
  return DEFIS_ROBOT_SCRATCH.find((d) => d.id === id);
}
