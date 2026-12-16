import { EVENT_PATTERNS_COMBAT } from './eventPatterns.combat';
import { EVENT_PATTERNS_CORVETTE } from './eventPatterns.corvette';

// Plantillas para traducir los resultados que escribe el motor (en inglés). `$1`, `$2`... son los
// grupos de la expresión. Se amplía al encontrar frases nuevas; lo que no coincide se ve sin traducir.
export type EventPattern = readonly [RegExp, string];

const MOVEMENT: readonly EventPattern[] = [
  [/^Mission (\d+): (.+)$/, 'Misión $1: $2'],
  [
    /^U-Boat starts facing (\d) at (\w+)$/,
    'El U-Boat empieza con la proa en la arista $1, a profundidad: $2',
  ],
  [
    /^AP = (\d+) \+ (\d+) \(captain\) - (\d+) \(forced dive\) = (\d+)$/,
    'PA = $1 + $2 (capitán) - $3 (inmersión forzada) = $4',
  ],
  [/^U-Boat moves to (\w+)$/, 'El U-Boat avanza al hex $1'],
  [
    /^U-Boat turns (left|right) \(facing (\d)\)$/,
    'El U-Boat gira ($1) y queda mirando a la arista $2',
  ],
  [/^U-Boat goes (up|down) to (\w+)$/, 'El U-Boat cambia de profundidad ($1): $2'],
  [/^(\w+) sails to (\w+)$/, 'El mercante $1 navega al hex $2'],
  [/^(\w+) damaged: (moves|stays)$/, '$1 está dañado y $2'],
  [/^(\w+) stays: (\w+) is blocked$/, '$1 no se mueve: $2 está bloqueado'],
  [/^(\w+) leaves the map$/, '$1 sale del mapa'],
  [/^Loaded tubes (.+)$/, 'Tubos cargados: $1'],
  [/^Repaired (.+)$/, 'Reparado: $1'],
  [/^Depth bonus: DL (\d) -> (\d)$/, 'Bonificación de profundidad: DL $1 → $2'],
  [
    /^Forced Dive to (\w+), -(\d) AP next turn$/,
    'Inmersión forzada a $1: −$2 PA el turno siguiente',
  ],
  [/^Forced Dive: DL (\d) -> (\d)$/, 'Inmersión forzada: DL $1 → $2'],
  [/^Forced to rise to (\w+)$/, 'Obligado a subir a $1'],
  [/^Hull damage \+(\d): (\d)\/(\d)$/, 'Daño de casco +$1: $2/$3'],
  [/^(\w+) acts with dice (.+)$/, '$1 actúa con los dados $2'],
  [/^(\w+): die (\d) resolved$/, '$1: resuelto el dado $2'],
  [/^(\w+) moves to (\w+)$/, '$1 avanza al hex $2'],
  [/^(\w+) cannot move: blocked$/, '$1 no puede avanzar: bloqueado'],
  [/^(\w+) does not turn$/, '$1 no gira'],
  [
    /^(\w+) turns (left|right) \(facing (\d)\)$/,
    '$1 gira ($2) y queda mirando a la arista $3',
  ],
  [/^(\w+) random turn: option (\d) of (\d)$/, '$1 gira al azar: opción $2 de $3'],
];

const ENDS: readonly EventPattern[] = [
  [/^WON: Mission objective completed$/, 'Ganas: objetivo de la misión cumplido'],
  [/^LOST: (\w+) escaped before being sunk$/, 'Pierdes: $1 escapó sin ser hundido'],
  [
    /^LOST: Hull destroyed \((\d) damage marks\)$/,
    'Pierdes: casco destruido ($1 marcas de daño)',
  ],
  [
    /^LOST: U-Boat destroyed by a critical hit$/,
    'Pierdes: el U-Boat cae por un impacto crítico',
  ],
  [
    /^LOST: Forced Dive impossible \(shallow water\)$/,
    'Pierdes: inmersión forzada imposible (aguas poco profundas)',
  ],
  [
    /^LOST: Hull damage forces a rise but a ship is overhead$/,
    'Pierdes: el daño obliga a subir pero hay un barco encima',
  ],
  [
    /^LOST: Detection level (\d) \(mission rule\)$/,
    'Pierdes: nivel de detección $1 (regla de la misión)',
  ],
  [/^Mission objective completed$/, 'Objetivo de la misión cumplido'],
  [/^(\w+) escaped before being sunk$/, '$1 escapó sin ser hundido'],
  [/^Hull destroyed \((\d) damage marks\)$/, 'Casco destruido ($1 marcas de daño)'],
  [/^U-Boat destroyed by a critical hit$/, 'El U-Boat cae por un impacto crítico'],
  [
    /^Forced Dive impossible \(shallow water\)$/,
    'Inmersión forzada imposible (aguas poco profundas)',
  ],
  [
    /^Hull damage forces a rise but a ship is overhead$/,
    'El daño obliga a subir pero hay un barco encima',
  ],
  [
    /^Detection level (\d) \(mission rule\)$/,
    'Nivel de detección $1 (regla de la misión)',
  ],
];

export const EVENT_PATTERNS: readonly EventPattern[] = [
  ...EVENT_PATTERNS_CORVETTE,
  ...MOVEMENT,
  ...EVENT_PATTERNS_COMBAT,
  ...ENDS,
];
