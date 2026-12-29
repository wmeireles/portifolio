// Uso: npm run new -- "Título"            (artigo)
//      npm run new -- "Título" newsletter (edição da newsletter)
const fs = require('fs');
const path = require('path');

const [title, type] = process.argv.slice(2);
if (!title) {
  console.error('Informe o título: npm run new -- "Meu título"');
  process.exit(1);
}

const now = new Date();
const date = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
const slug = title.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const file = path.join(__dirname, '..', 'content', 'posts', `${date}-${slug}.md`);

fs.writeFileSync(file, `---
title: ${title}
date: ${date}
type: ${type === 'newsletter' ? 'newsletter' : 'artigo'}
tags: ${type === 'newsletter' ? 'newsletter' : ''}
summary: 
draft: true
---

Escreva aqui.
`, { flag: 'wx' });
console.log(`Criado ${file}\nApague "draft: true" para publicar.`);
