// Lê content/posts/*.md e gera public/content/ (índice + textos) e public/rss.xml.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const source = path.join(root, 'content', 'posts');
const output = path.join(root, 'public', 'content');
const includeDrafts = process.argv.includes('--drafts');
const host = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || 'http://localhost:3000';
const siteUrl = (host.startsWith('http') ? host : `https://${host}`).replace(/\/$/, '');

function parse(file) {
  const raw = fs.readFileSync(path.join(source, file), 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) throw new Error(`${file}: falta o cabeçalho entre linhas "---"`);

  const meta = {};
  for (const line of match[1].split('\n')) {
    const colon = line.indexOf(':');
    if (colon > 0) meta[line.slice(0, colon).trim()] = line.slice(colon + 1).trim().replace(/^["']|["']$/g, '');
  }
  if (!meta.title || !/^\d{4}-\d{2}-\d{2}$/.test(meta.date || '')) {
    throw new Error(`${file}: "title" e "date" (AAAA-MM-DD) são obrigatórios`);
  }

  const body = match[2].trim();
  return {
    slug: file.replace(/\.md$/, '').replace(/^\d{4}-\d{2}-\d{2}-/, ''),
    title: meta.title,
    date: meta.date,
    summary: meta.summary || '',
    type: meta.type === 'newsletter' ? 'newsletter' : 'artigo',
    tags: (meta.tags || '').replace(/^\[|\]$/g, '').split(',').map((t) => t.trim().toLowerCase()).filter(Boolean),
    draft: meta.draft === 'true',
    minutes: Math.max(1, Math.round(body.split(/\s+/).length / 200)),
    body,
  };
}

const posts = fs.readdirSync(source)
  .filter((f) => f.endsWith('.md'))
  .map(parse)
  .filter((p) => includeDrafts || !p.draft)
  .sort((a, b) => b.date.localeCompare(a.date));

const slugs = new Set();
for (const post of posts) {
  if (slugs.has(post.slug)) throw new Error(`Slug repetido: ${post.slug}`);
  slugs.add(post.slug);
}

// Apaga só os arquivos: recriar a pasta falha no Windows com o servidor aberto.
fs.mkdirSync(output, { recursive: true });
for (const file of fs.readdirSync(output)) fs.rmSync(path.join(output, file));
for (const post of posts) fs.writeFileSync(path.join(output, `${post.slug}.md`), post.body);
fs.writeFileSync(path.join(output, 'index.json'), JSON.stringify(posts.map(({ body, ...rest }) => rest)));

const xml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const items = posts.map((p) => {
  const link = `${siteUrl}/${p.date.replace(/-/g, '/')}/${p.slug}`;
  return `<item><title>${xml(p.title)}</title><link>${link}</link><guid>${link}</guid>` +
    `<pubDate>${new Date(`${p.date}T12:00:00Z`).toUTCString()}</pubDate><description>${xml(p.summary)}</description></item>`;
}).join('\n');
fs.writeFileSync(path.join(root, 'public', 'rss.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel>\n<title>Willian Meireles</title><link>${siteUrl}</link>` +
  `<description>Artigos e newsletter</description><language>pt-BR</language>\n${items}\n</channel></rss>\n`);

console.log(`${posts.length} publicação(ões) geradas${includeDrafts ? ' (com rascunhos)' : ''}`);
