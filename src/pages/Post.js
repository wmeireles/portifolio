import React, { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import { Tags } from '../components/PostList';
import NotFound from './NotFound';
import { formatDate, postPath, SITE_NAME, usePostBody, usePosts } from '../lib/data';

const assistants = [
  ['Claude', 'https://claude.ai/new?q='],
  ['ChatGPT', 'https://chatgpt.com/?q='],
  ['Grok', 'https://grok.com/?q='],
];

const Content = ({ post, body, older, newer }) => {
  const ref = useRef();
  const [toc, setToc] = useState([]);

  useEffect(() => {
    document.title = `${post.title} | ${SITE_NAME}`;
    setToc([...ref.current.querySelectorAll('h2')].map((h) => ({ id: h.id, text: h.textContent })));
    return () => { document.title = SITE_NAME; };
  }, [post, body]);

  const prompt = encodeURIComponent(`Faça um resumo deste texto: ${window.location.href}`);

  return (
    <article className="post">
      <Tags tags={post.tags} />
      <h1>{post.title}</h1>
      <p className="muted">{formatDate(post.date)} · {post.minutes} min de leitura{post.draft && ' · rascunho'}</p>

      <p className="tldr">
        Resumo com IA:
        {assistants.map(([name, url]) => <a key={name} href={url + prompt} target="_blank" rel="noopener noreferrer">{name}</a>)}
      </p>

      {toc.length > 1 && (
        <nav className="toc" aria-label="Nesta página">
          <strong>Nesta página</strong>
          <ul>{toc.map((h) => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}</ul>
        </nav>
      )}

      <div className="prose" ref={ref}>
        <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSlug]}>{body}</ReactMarkdown>
      </div>

      <nav className="pager">
        {older ? <Link to={postPath(older)}>← {older.title}</Link> : <span />}
        {newer && <Link to={postPath(newer)}>{newer.title} →</Link>}
      </nav>
    </article>
  );
};

const Post = () => {
  const { slug } = useParams();
  const { data: posts, loading } = usePosts();
  const { data: body, loading: loadingBody, error } = usePostBody(slug);

  if (loading || loadingBody) return <p className="muted">Carregando…</p>;

  const index = posts ? posts.findIndex((p) => p.slug === slug) : -1;
  if (index < 0 || error) return <NotFound />;

  return <Content post={posts[index]} body={body} newer={posts[index - 1]} older={posts[index + 1]} />;
};

export default Post;
