import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { postPath, usePosts, useRepos } from '../lib/data';

const normalize = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

const Search = ({ onClose }) => {
  const [query, setQuery] = useState('');
  const { data: posts = [] } = usePosts();
  const { data: repos = [] } = useRepos();

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const q = normalize(query.trim());
  const matches = (...fields) => normalize(fields.join(' ')).includes(q);
  const foundPosts = q ? posts.filter((p) => matches(p.title, p.summary, ...p.tags)).slice(0, 6) : [];
  const foundRepos = q ? repos.filter((r) => matches(r.name, r.description || '', r.language || '')).slice(0, 6) : [];

  return (
    <div className="overlay" onClick={onClose}>
      <div className="dialog" role="dialog" aria-modal="true" aria-label="Busca" onClick={(e) => e.stopPropagation()}>
        <input autoFocus type="search" placeholder="Buscar publicações e projetos…" value={query} onChange={(e) => setQuery(e.target.value)} />
        <ul>
          {foundPosts.map((p) => (
            <li key={p.slug}><Link to={postPath(p)} onClick={onClose}>{p.title}<small>{p.type}</small></Link></li>
          ))}
          {foundRepos.map((r) => (
            <li key={r.name}><a href={r.url} target="_blank" rel="noopener noreferrer">{r.name}<small>projeto</small></a></li>
          ))}
          {q && !foundPosts.length && !foundRepos.length && <li className="muted">Nenhum resultado.</li>}
        </ul>
      </div>
    </div>
  );
};

export default Search;
