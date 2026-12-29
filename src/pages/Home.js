import React from 'react';
import { Link } from 'react-router-dom';
import PostList from '../components/PostList';
import RepoCard from '../components/RepoCard';
import { usePosts, useRepos } from '../lib/data';

// Repositórios que aparecem em "Destaques".
const FEATURED = ['EvidenceLab', 'DataShield-CLI', 'Plataforma-Corporativa-de-Dados-Agentes-de-IA'];

const Home = () => {
  const { data: posts = [], loading, error } = usePosts();
  const { data: repos = [] } = useRepos();
  const featured = FEATURED.map((name) => repos.find((r) => r.name === name)).filter(Boolean);

  return (
    <>
      <p className="tagline">Willian Meireles sobre backend em Python, agentes de IA, automação e o que estou construindo.</p>

      {featured.length > 0 && (
        <section>
          <div className="section-head"><h2>Destaques</h2><Link to="/projetos">Todos os projetos →</Link></div>
          <div className="grid featured">{featured.map((r) => <RepoCard key={r.name} repo={r} />)}</div>
        </section>
      )}

      {!loading && (
        <PostList title="Publicações recentes" posts={posts.slice(0, 20)}
          empty={error ? 'Não foi possível carregar as publicações.' : undefined} />
      )}
    </>
  );
};

export default Home;
