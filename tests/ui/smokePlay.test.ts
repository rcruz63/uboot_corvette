// @vitest-environment happy-dom
import { expect, it } from 'vitest';
import { memoryBackend } from '../../src/storage/memoryBackend';
import { createSession } from '../../src/ui/game/createSession';
import { createDiceSetup } from '../../src/ui/play/createDiceSetup';
import { startPlay } from '../../src/ui/play/startPlay';
import { toSavedGame } from '../../src/ui/play/toSavedGame';
import { showPlay } from '../../src/ui/screens/showPlay';
import { syntheticData } from '../fixtures/uboat/syntheticData';

// Prueba de humo: la pantalla de partida de U-Boat con datos inventados.
const data = syntheticData();
const files = {
  'data/uboat/missions.json': JSON.stringify([data.mission]),
  'data/uboat/tables.json': JSON.stringify(data.tables),
  'data/lore/uboat.es.json': JSON.stringify({
    version: 1,
    game: 'uboat',
    background: 'x',
    missions: [
      {
        id: data.mission.id,
        title: 'Falsa',
        region: 'R',
        briefing: 'B',
        objective: 'O',
        notes: [],
      },
    ],
  }),
  'rules/uboat.es.md': '# Falso\n\n## 3. Preparación (p. 8)\n\nColoca las fichas.\n',
};

it('renderiza mapa, acciones legales, registro y abre la regla desde el registro', () => {
  document.body.innerHTML = '<div id="app"></div>';
  const root = document.getElementById('app') as HTMLElement;
  const state = startPlay(
    createSession('uboat', files, data.mission.id, 7),
    createDiceSetup(7),
  );
  const meta = {
    id: 'p1',
    user: 'ana',
    game: 'uboat' as const,
    missionId: data.mission.id,
    name: 'Falsa',
    createdAt: 1,
  };
  const ctx = {
    root,
    user: 'ana',
    files,
    backend: memoryBackend(),
    go: { games() {}, newGame() {}, play() {}, logout() {} },
  };
  showPlay(ctx, toSavedGame(meta, state, 2));

  expect(root.querySelector('svg.map-svg')).not.toBeNull();
  expect(root.querySelectorAll('.token').length).toBeGreaterThan(1);
  const buttons = root.querySelectorAll<HTMLButtonElement>('.action:not([disabled])');
  expect(buttons.length).toBeGreaterThan(0);
  buttons[0]?.click();
  expect(root.querySelectorAll('.log-list li').length).toBeGreaterThan(0);
  root.querySelector<HTMLButtonElement>('.rule-ref')?.click();
  expect(root.querySelector('.rules-body')?.textContent).toContain('Coloca las fichas');
});
