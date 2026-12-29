import React from 'react';
import { formatDate } from '../lib/data';

const RepoCard = ({ repo }) => (
  <article className="item">
    <time dateTime={repo.pushedAt}>Atualizado em {formatDate(repo.pushedAt, { month: 'short', year: 'numeric' })}</time>
    <h3><a href={repo.url} target="_blank" rel="noopener noreferrer">{repo.name}</a></h3>
    {repo.description && <p>{repo.description}</p>}
    <div className="tags">
      {repo.language && <span className="tag">{repo.language}</span>}
      {repo.homepage && <a className="tag" href={repo.homepage} target="_blank" rel="noopener noreferrer">ver online ↗</a>}
    </div>
  </article>
);

export default RepoCard;
