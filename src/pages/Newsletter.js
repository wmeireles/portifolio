import React from 'react';
import PostList from '../components/PostList';
import { usePosts } from '../lib/data';

// Endereço de cadastro do serviço de e-mail (campo "email"), definido em .env.
const SIGNUP_URL = process.env.REACT_APP_NEWSLETTER_URL;

const Newsletter = () => {
  const { data: posts = [], loading } = usePosts();

  return (
    <>
      <h1>Newsletter</h1>
      {SIGNUP_URL ? (
        <>
          <p>Receba as próximas edições por e-mail. Você pode cancelar quando quiser.</p>
          <form className="signup" action={SIGNUP_URL} method="post" target="_blank">
            <input type="email" name="email" placeholder="seu@email.com" aria-label="Seu e-mail" required />
            <button type="submit">Inscrever</button>
          </form>
        </>
      ) : (
        <p>Todas as edições ficam publicadas aqui. Para acompanhar, assine o <a href={`${process.env.PUBLIC_URL}/rss.xml`}>RSS</a>.</p>
      )}
      {!loading && <PostList title="Edições" posts={posts.filter((p) => p.type === 'newsletter')} empty="A primeira edição ainda não saiu." />}
    </>
  );
};

export default Newsletter;
