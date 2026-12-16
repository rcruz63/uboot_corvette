import { createManualDice, type Dice } from '../../../src/engine';
import { applyAction, createGame, resolveAutomatic } from '../../../src/games/uboat';
import type { Action, GameData, GameState } from '../../../src/games/uboat';

/** Aplica una acción esperando que sea legal. */
export function act(state: GameState, action: Action, dice: Dice): GameState {
  const result = applyAction(state, action, dice);
  if (!result.ok) throw new Error(result.error.message);
  return result.state;
}

/** Partida con SETUP hecho (mira al N, Superficie) y los AP ya tirados con `apDice`. */
export function startedGame(
  data: GameData,
  apDice: readonly number[],
  seed = 1,
): GameState {
  const dice = createManualDice(apDice);
  const ready = act(
    createGame(data, seed),
    { type: 'SETUP', facing: 1, depth: 'surface' },
    dice,
  );
  return resolveAutomatic(ready, dice);
}
