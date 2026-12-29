import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { formatDate, groupByMonth, postPath } from '../lib/data';

export const Tags = ({ tags }) => (
  <div className="tags">
    {tags.map((tag) => <Link key={tag} to={`/tags/${encodeURIComponent(tag)}`} className="tag">#{tag}</Link>)}
  </div>
);

const PostItem = ({ post }) => (
  <article className="item">
    <time dateTime={post.date}>{formatDate(post.date, { day: 'numeric', month: 'short' })}</time>
    <h3><Link to={postPath(post)}>{post.title}</Link>{post.draft && <span className="badge">rascunho</span>}</h3>
    {post.summary && <p>{post.summary}</p>}
    <Tags tags={post.tags} />
  </article>
);

function savedView() {
  try { return localStorage.getItem('view') || 'list'; } catch { return 'list'; }
}

const PostList = ({ posts, title, empty = 'Nada publicado ainda.' }) => {
  const [view, setView] = useState(savedView);
  const choose = (value) => {
    setView(value);
    try { localStorage.setItem('view', value); } catch {}
  };

  return (
    <section>
      <div className="section-head">
        {title ? <h2>{title}</h2> : <span />}
        <div className="toggle" role="group" aria-label="Visualização">
          <button aria-pressed={view === 'list'} onClick={() => choose('list')}>Lista</button>
          <button aria-pressed={view === 'grid'} onClick={() => choose('grid')}>Grade</button>
        </div>
      </div>

      {posts.length === 0 && <p className="muted">{empty}</p>}

      {groupByMonth(posts).map(([month, items]) => (
        <div key={month}>
          <h3 className="month-title">{month} <span>{items.length} {items.length === 1 ? 'publicação' : 'publicações'}</span></h3>
          <div className={view}>
            {items.map((post) => <PostItem key={post.slug} post={post} />)}
          </div>
        </div>
      ))}
    </section>
  );
};

export default PostList;
