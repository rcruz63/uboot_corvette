import { ContentError } from '../../auth/ContentError';
import type { ContentFiles } from '../../auth/content.types';
import { fetchBytes } from '../../auth/fetchBytes';
import { encryptedUrls } from '../../auth/encryptedUrls';
import { isDevContent } from '../../auth/isDevContent';
import { loadDevContent } from '../../auth/loadDevContent';
import { loadContent } from '../../auth/loadContent';
import { h } from '../dom/h';
import { t } from '../i18n/t';
import { tDyn } from '../i18n/tDyn';

async function obtainFiles(password: string): Promise<ContentFiles> {
  const dev = await loadDevContent();
  if (dev) return dev;
  return loadContent(encryptedUrls(), password, fetchBytes);
}

function errorText(error: unknown): string {
  return error instanceof ContentError
    ? tDyn(`login.error.${error.code}`)
    : t('login.error.unknown');
}

/** Pantalla de entrada: usuario (separa partidas) y contraseña (descifra el contenido en memoria). */
export function showLogin(
  root: HTMLElement,
  onDone: (user: string, files: ContentFiles) => void,
): void {
  const user = h('input', {
    id: 'user',
    name: 'user',
    autocomplete: 'username',
    required: true,
  });
  const pass = h('input', {
    id: 'pass',
    name: 'pass',
    type: 'password',
    autocomplete: 'current-password',
    required: !isDevContent(),
  });
  const status = h('p', { class: 'warn', role: 'alert' });
  const submit = h('button', { type: 'submit' }, t('login.submit'));
  const form = h(
    'form',
    { class: 'login' },
    h('h1', {}, t('login.title')),
    h('p', {}, t('login.intro')),
    h('label', { for: 'user' }, t('login.user')),
    user,
    h('label', { for: 'pass' }, t('login.password')),
    pass,
    submit,
    status,
    h('p', { class: 'muted' }, t('login.honesty')),
    isDevContent() ? h('p', { class: 'muted' }, t('login.dev')) : null,
  );
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!user.value.trim())
      return void (status.textContent = t('login.error.empty_user'));
    submit.disabled = true;
    status.textContent = t('login.loading');
    try {
      onDone(user.value.trim(), await obtainFiles(pass.value));
    } catch (error) {
      status.textContent = errorText(error);
      submit.disabled = false;
    }
  });
  root.replaceChildren(form);
  user.focus();
}
