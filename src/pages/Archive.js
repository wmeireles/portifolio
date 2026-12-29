import React from 'react';
import PostList from '../components/PostList';
import { usePosts } from '../lib/data';

const Archive = () => {
  const { data: posts = [], loading } = usePosts();
  return (
    <>
      <h1>Arquivo</h1>
      {!loading && <PostList posts={posts} />}
    </>
  );
};

export default Archive;
