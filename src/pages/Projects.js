import React, { useState } from 'react';
import RepoCard from '../components/RepoCard';
import { projects } from '../data/projects';
import { GITHUB_USER, useRepos } from '../lib/data';

// Trabalhos de design que não estão no GitHub.
const design = projects.filter((p) => p.github.includes('behance.net'));

const Projects = () => {
  const { data: repos = [], loading, error } = useRepos();
  const [language, setLanguage] = useState('Todos');
  const languages = ['Todos', ...new Set(repos.map((r) => r.language).filter(Boolean))];
  const visible = repos.filter((r) => language === 'Todos' || r.language === language);

  return (
    <>
      <h1>Projetos</h1>
      <p className="muted">Carregados automaticamente do <a href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noopener noreferrer">GitHub</a>.</p>

      {loading && <p className="muted">Carregando…</p>}
      {error && <p className="muted">O GitHub não respondeu agora. Veja os repositórios direto no perfil.</p>}

      {repos.length > 0 && (
        <div className="filters">
          {languages.map((l) => <button key={l} aria-pressed={l === language} onClick={() => setLanguage(l)}>{l}</button>)}
        </div>
      )}
      <div className="grid">{visible.map((r) => <RepoCard key={r.name} repo={r} />)}</div>

      <h2>Design</h2>
      <div className="grid">
        {design.map((p) => (
          <article className="item" key={p.id}>
            <img src={p.image} alt="" loading="lazy" />
            <h3><a href={p.github} target="_blank" rel="noopener noreferrer">{p.title}</a></h3>
            <p>{p.description}</p>
          </article>
        ))}
      </div>
    </>
  );
};

export default Projects;
