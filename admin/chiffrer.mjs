// Chiffre le contenu du backoffice dans admin/contenu.json.
// Le contenu en clair et le mot de passe restent hors du repo, qui est public.
//   MDP='...' node admin/chiffrer.mjs /chemin/vers/contenu.mjs
import { webcrypto as c } from 'node:crypto';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const mdp = process.env.MDP, src = process.argv[2];
if (!mdp || !src) { console.error("Usage : MDP='...' node admin/chiffrer.mjs contenu.mjs"); process.exit(1); }
// même nettoyage que dans admin/index.html
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim().replace(/[\s-]+/g, '-');
const b64 = b => Buffer.from(b).toString('base64');

const contenu = (await import(pathToFileURL(resolve(src)))).default;
const tours = 600000, sel = c.getRandomValues(new Uint8Array(16)), iv = c.getRandomValues(new Uint8Array(12));
const base = await c.subtle.importKey('raw', new TextEncoder().encode(norm(mdp)), 'PBKDF2', false, ['deriveKey']);
const cle = await c.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: sel, iterations: tours }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
const data = await c.subtle.encrypt({ name: 'AES-GCM', iv }, cle, new TextEncoder().encode(JSON.stringify(contenu)));
writeFileSync(new URL('contenu.json', import.meta.url), JSON.stringify({ tours, sel: b64(sel), iv: b64(iv), data: b64(data) }) + '\n');
console.log('admin/contenu.json écrit');
