// Lee la contraseña de CONTENT_PASSPHRASE o la pide por terminal sin mostrarla. Nunca se imprime.
import { createInterface } from 'node:readline';
import { Writable } from 'node:stream';

function askHidden(question) {
  let muted = false;
  const output = new Writable({
    write(chunk, _enc, done) {
      if (!muted) process.stderr.write(chunk);
      done();
    },
  });
  const rl = createInterface({ input: process.stdin, output, terminal: true });
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close();
      process.stderr.write('\n');
      resolve(answer);
    });
    muted = true;
  });
}

export async function readPassphrase() {
  const fromEnv = process.env.CONTENT_PASSPHRASE;
  if (fromEnv) return fromEnv;
  if (!process.stdin.isTTY)
    throw new Error('Define CONTENT_PASSPHRASE o ejecuta en una terminal.');
  const first = await askHidden('Contraseña del contenido: ');
  const second = await askHidden('Repite la contraseña: ');
  if (first !== second || first.length === 0)
    throw new Error('Las contraseñas no coinciden.');
  return first;
}
