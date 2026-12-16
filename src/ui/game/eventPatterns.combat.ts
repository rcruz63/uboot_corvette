import type { EventPattern } from './eventPatterns';

// Disparos, detección, escoltas, B24, sucesos y daños (los resultados "hit/miss" del libro).
// Motivos de cada tirada (lo que el motor escribe en `roll.purpose`).
const PURPOSES: readonly EventPattern[] = [
  [/^Action points(?: \((\d)\/(\d)\))?$/, 'Puntos de acción'],
  [/^End-of-turn event(?: \(\d\/\d\))?$/, 'Suceso de fin de turno'],
  [/^Crew casualty$/, 'Baja en la tripulación'],
  [/^Critical hit(?: \(\d\/\d\))?$/, 'Impacto crítico'],
  [/^General damage(?: \(\d\/\d\))?$/, 'Daño general'],
  [/^Tubes hit(?: \(\d\/\d\))?$/, 'Tubos alcanzados'],
  [/^(\w+) bombs(?: \(\d\/\d\))?$/, 'Bombardeo de $1'],
  [/^(\w+) damaged movement(?: \(\d\/\d\))?$/, 'Movimiento de $1 dañado'],
  [/^(\w+) depth charge(?: \(\d\/\d\))?$/, 'Cargas de profundidad de $1'],
  [/^(\w+) detection(?: \(\d\/\d\))?$/, 'Detección de $1'],
  [/^(\w+) escort dice(?: \(\d\/\d\))?$/, 'Dados de la escolta $1'],
  [/^Damage to (\w+)(?: \(\d\/\d\))?$/, 'Daño a $1'],
  [/^Deck gun at (\w+)(?: \(\d\/\d\))?$/, 'Cañón de cubierta contra $1'],
  [/^Flak against (\w+)(?: \(\d\/\d\))?$/, 'Antiaéreo contra $1'],
  [/^Torpedo vs (\w+)(?: \(\d\/\d\))?$/, 'Torpedo contra $1'],
];

export const EVENT_PATTERNS_COMBAT: readonly EventPattern[] = [
  ...PURPOSES,
  [
    /^Fires (\d) torpedo\(es\) from tubes (.+)$/,
    'Dispara $1 torpedo(s) desde los tubos $2',
  ],
  [
    /^Torpedo vs (\w+), range (\d), (bow\/stern|side), needs (\d)\+: (hit|miss)$/,
    'Torpedo contra $1, alcance $2, blanco por $3, necesita $4+: $5',
  ],
  [
    /^Deck gun at (\w+), range (\d), needs (\d)\+: (hit|miss)$/,
    'Cañón de cubierta contra $1, alcance $2, necesita $3+: $4',
  ],
  [/^Deck gun fired: DL (\d) -> (\d)$/, 'Disparo del cañón: DL $1 → $2'],
  [/^Torpedo noise\/hits: DL (\d) -> (\d)$/, 'Ruido o impacto de torpedos: DL $1 → $2'],
  [/^(\w+): (sunk|damaged|no relevant damage)$/, 'Daño a $1: $2'],
  [/^(\w+) needs (\d)\+: (detects|fails)$/, '$1 necesita $2+ para detectar: $3'],
  [/^(\w+): DL (\d) -> (\d)$/, '$1 detecta al U-Boat: DL $2 → $3'],
  [/^(\w+) drops depth charges: (.+)$/, '$1 lanza cargas de profundidad: $2'],
  [
    /^(\w+) fires at range (\d): critical hit$/,
    '$1 dispara a alcance $2: impacto crítico',
  ],
  [/^(\w+) opens fire: DL (\d) -> (\d)$/, '$1 abre fuego: DL $2 → $3'],
  [/^(B\d+) enters at (\w+)$/, 'El bombardero $1 entra por el hex $2'],
  [/^(B\d+) flies (\d) hexes$/, '$1 vuela $2 hexes'],
  [/^(B\d+) leaves the map$/, '$1 sale del mapa'],
  [/^(B\d+) turns (left|right)$/, '$1 gira ($2)'],
  [/^(B\d+) attack: (.+)$/, 'Ataque de $1: $2'],
  [/^Flak needs (\d)\+: (B\d+) shot down$/, 'Antiaéreo necesita $1+: $2 derribado'],
  [/^Flak needs (\d)\+: miss$/, 'Antiaéreo necesita $1+: falla'],
  [/^No (B\d+) placed$/, 'No se coloca ningún $1'],
  [/^(B\d+) entry line: (.+)$/, '$1: línea de entrada, $2'],
  [/^Event roll (\d+): (\w+)$/, 'Suceso de fin de turno (tirada $1): $2'],
  [/^Intercepted radio: DL (\d) -> (\d)$/, 'Radio interceptada: DL $1 → $2'],
  [/^Running silent: DL (\d) -> (\d)$/, 'Silencio de máquinas: DL $1 → $2'],
  [/^(Critical hit.*|General damage.*|Hull damage|Crew casualty)$/, 'Daño al U-Boat: $1'],
  [/^(Engine|Deck gun|Flak gun) damaged$/, 'Avería: $1'],
  [/^Tubes damaged: (.+)$/, 'Tubos dañados: $1'],
  [/^(\w+): (KIA|already KIA|saved by the medic)$/, 'Tripulante $1: $2'],
];
