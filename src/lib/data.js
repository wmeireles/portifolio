import { useEffect, useState } from 'react';

export const GITHUB_USER = 'wmeireles';
export const SITE_NAME = 'Willian Meireles';

const cache = {};
function load(key, fetcher) {
  if (!cache[key]) {
    cache[key] = fetcher().catch((error) => {
      delete cache[key];
      throw error;
    });
  }
  return cache[key];
}

async function get(url, type = 'json') {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} em ${url}`);
  const text = await response.text();
  // O servidor devolve o index.html quando o arquivo não existe.
  if (type === 'text' && /^\s*<!doctype html/i.test(text)) throw new Error('Não encontrado');
  return type === 'json' ? JSON.parse(text) : text;
}

function useAsync(key, fetcher) {
  const [state, setState] = useState({ key, loading: true });

  useEffect(() => {
    let active = true;
    load(key, fetcher)
      .then((data) => active && setState({ key, data, loading: false }))
      .catch((error) => active && setState({ key, error, loading: false }));
    return () => { active = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return state.key === key ? state : { key, loading: true };
}

export const usePosts = () => useAsync('posts', () => get(`${process.env.PUBLIC_URL}/content/index.json`));

export const usePostBody = (slug) =>
  useAsync(`post:${slug}`, () => get(`${process.env.PUBLIC_URL}/content/${encodeURIComponent(slug)}.md`, 'text'));

// Repositórios públicos, sem forks. Guardados por 1h para respeitar o limite da API.
async function fetchRepos() {
  const storageKey = 'github-repos';
  let saved;
  try { saved = JSON.parse(localStorage.getItem(storageKey)); } catch { saved = null; }
  if (saved && Date.now() - saved.at < 3600000) return saved.repos;

  try {
    const all = await get(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`);
    const repos = all
      .filter((r) => !r.fork && r.name !== GITHUB_USER)
      .map((r) => ({
        name: r.name,
        description: r.description,
        url: r.html_url,
        homepage: /^https?:\/\//.test(r.homepage || '') ? r.homepage : null,
        language: r.language,
        pushedAt: r.pushed_at,
      }));
    try { localStorage.setItem(storageKey, JSON.stringify({ at: Date.now(), repos })); } catch {}
    return repos;
  } catch (error) {
    if (saved) return saved.repos;
    throw error;
  }
}

export const useRepos = () => useAsync('repos', fetchRepos);

export const postPath = (post) => `/${post.date.replace(/-/g, '/')}/${post.slug}`;

export const formatDate = (date, options = { day: 'numeric', month: 'long', year: 'numeric' }) =>
  new Date(date.length === 10 ? `${date}T12:00:00` : date).toLocaleDateString('pt-BR', options);

export function groupByMonth(posts) {
  const groups = new Map();
  for (const post of posts) {
    const label = formatDate(post.date, { month: 'long', year: 'numeric' }).replace(' de ', ' ');
    const title = label.charAt(0).toUpperCase() + label.slice(1);
    if (!groups.has(title)) groups.set(title, []);
    groups.get(title).push(post);
  }
  return [...groups];
}
