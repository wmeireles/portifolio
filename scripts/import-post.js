// Cria uma edição da newsletter a partir do texto copiado do LinkedIn.
// Uso: npm run importar -- "Título" [link do LinkedIn] [--publicar]
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const Turndown = require('turndown');

const args = process.argv.slice(2);
const publish = args.includes('--publicar');
const url = args.find((a) => /^https?:\/\//.test(a));
const title = args.find((a) => !a.startsWith('--') && a !== url);

function fail(message) {
  console.error(message);
  process.exit(1);
}

if (!title) fail('Informe o título: npm run importar -- "Título da edição"');

const encoded = execFileSync('powershell', [
  '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.join(__dirname, 'clipboard-html.ps1'),
], { encoding: 'utf8', maxBuffer: 50 * 1024 * 1024 }).trim();

let html = Buffer.from(encoded, 'base64').toString('utf8').replace(/\0+$/, '');
const fragment = html.match(/<!--StartFragment-->([\s\S]*)<!--EndFragment-->/);
html = fragment ? fragment[1] : html;
if (!html.trim()) fail('Nada formatado foi copiado. Abra o artigo no LinkedIn, selecione o texto e aperte Ctrl+C.');

const turndown = new Turndown({ headingStyle: 'atx', bulletListMarker: '-', codeBlockStyle: 'fenced', hr: '---' });
turndown.remove(['style', 'script', 'img', 'button']);

// Os títulos do texto passam a começar em "##", usado pelo índice da página.
const levels = [...html.matchAll(/<h([1-6])[\s>]/gi)].map((m) => Number(m[1]));
const shift = levels.length ? 2 - Math.min(...levels) : 0;
html = html.replace(/<(\/?)h([1-6])(?=[\s>])/gi, (_, slash, n) => `<${slash}h${Math.min(6, Number(n) + shift)}`);

let body = turndown.turndown(html).replace(/ /g, ' ').replace(/^(\s*-) {2,}/gm, '$1 ');

// A linha só com hashtags vira as tags da edição.
const tags = ['newsletter'];
body = body.split('\n').filter((line) => {
  const words = line.replace(/\\/g, '').trim().split(/\s+/);
  const onlyTags = words[0] !== '' && words.every((w) => /^#[\p{L}\p{N}_]+$/u.test(w));
  if (onlyTags) tags.push(...words.map((w) => w.slice(1).toLowerCase()));
  return !onlyTags;
}).join('\n').replace(/\n{3,}/g, '\n\n').trim();

const plain = (text) => text.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_`\\]/g, '').replace(/\s+/g, ' ').trim();
const first = body.split('\n\n').filter((p) => !/^(#|-|\d+\.|>|```)/.test(p)).map(plain).find((p) => p.length > 70) || '';
const summary = first.length > 180 ? `${first.slice(0, 180).replace(/\s+\S*$/, '')}…` : first;

const now = new Date();
const date = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
const slug = title.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70).replace(/-$/, '');

const posts = path.join(__dirname, '..', 'content', 'posts');
if (fs.readdirSync(posts).some((f) => f.slice(11) === `${slug}.md`)) fail(`Já existe uma publicação com o título "${title}".`);

const file = path.join(posts, `${date}-${slug}.md`);
const source = url ? `\n\n---\n\n*Publicado originalmente no [LinkedIn](${url}).*` : '';
fs.writeFileSync(file, `---
title: ${title}
date: ${date}
type: newsletter
tags: ${[...new Set(tags)].slice(0, 5).join(', ')}
summary: ${summary}
---

${body}${source}
`);
console.log(`Criado ${file} (${body.split(/\s+/).length} palavras)`);

if (publish) {
  const git = (...command) => execFileSync('git', command, { cwd: path.join(__dirname, '..'), stdio: 'inherit' });
  git('add', '--', file);
  git('commit', '-m', `Newsletter: ${title}`, '--', file);
  git('push');
  console.log('Enviado para o GitHub.');
} else {
  console.log('Confira com "npm start" e depois faça commit e push.');
}
