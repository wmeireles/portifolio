import React from 'react';
import { Link, useParams } from 'react-router-dom';
import PostList from '../components/PostList';
import { usePosts } from '../lib/data';

const Tags = () => {
  const { tag } = useParams();
  const { data: posts = [], loading } = usePosts();

  if (tag) {
    return (
      <>
        <h1>#{tag}</h1>
        {!loading && <PostList posts={posts.filter((p) => p.tags.includes(tag))} />}
      </>
    );
  }

  const counts = {};
  posts.forEach((p) => p.tags.forEach((t) => { counts[t] = (counts[t] || 0) + 1; }));

  return (
    <>
      <h1>Tags</h1>
      {!loading && posts.length === 0 && <p className="muted">Nada publicado ainda.</p>}
      <div className="tags large">
        {Object.entries(counts).sort().map(([t, n]) => (
          <Link key={t} to={`/tags/${encodeURIComponent(t)}`} className="tag">#{t} ({n})</Link>
        ))}
      </div>
    </>
  );
};

export default Tags;
