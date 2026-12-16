import { h } from '../dom/h';
import { translateResult } from '../game/translateResult';
import { t } from '../i18n/t';
import type { DiceMode, DiceRequest } from '../play/DiceSetup.types';

export interface DiceControlHandle {
  readonly element: HTMLElement;
  update(mode: DiceMode, request: DiceRequest | null, message: string | null): void;
}

/**
 * Dados: automáticos o manuales, alternables en cualquier momento. Con manuales, cuando el
 * motor pide un dado ("introduce 1d6 para X") aparece el campo y el foco va a él.
 */
export function createDiceControl(
  onMode: (mode: DiceMode) => void,
  onValue: (value: number) => void,
): DiceControlHandle {
  const radio = (mode: DiceMode, label: string): HTMLElement =>
    h(
      'label',
      { class: 'radio' },
      h('input', {
        type: 'radio',
        name: 'dice-mode',
        value: mode,
        onchange: () => onMode(mode),
      }),
      label,
    );
  const modes = h(
    'div',
    { class: 'dice-modes', role: 'radiogroup' },
    radio('auto', t('dice.auto')),
    radio('manual', t('dice.manual')),
  );
  const prompt = h('label', { for: 'dice-value' });
  const input = h('input', {
    id: 'dice-value',
    type: 'number',
    min: 1,
    max: 6,
    inputmode: 'numeric',
    required: true,
  });
  const feedback = h('p', { class: 'warn', role: 'alert' });
  const form = h(
    'form',
    { class: 'dice-form', hidden: true },
    prompt,
    input,
    h('button', { type: 'submit' }, t('dice.submit')),
  );
  const element = h(
    'section',
    { class: 'dice-control', 'aria-label': t('dice.title') },
    h('h2', {}, t('dice.title')),
    modes,
    h('p', { class: 'muted' }, t('dice.hint')),
    form,
    feedback,
  );
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const value = Number(input.value);
    input.value = '';
    onValue(value);
  });
  return {
    element,
    update(mode, request, message) {
      modes
        .querySelectorAll<HTMLInputElement>('input')
        .forEach((r) => (r.checked = r.value === mode));
      form.hidden = request === null;
      feedback.textContent = message ?? '';
      if (!request) return;
      prompt.textContent = t('dice.request', {
        sides: request.sides,
        purpose: translateResult(request.purpose),
      });
      input.max = String(request.sides);
      input.focus();
    },
  };
}
