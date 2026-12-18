import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from './app/hooks.ts';
import { PostFilter } from './features/posts/PostFilter.tsx';
import { PostForm } from './features/posts/PostForm.tsx';
import { PostList } from './features/posts/PostList.tsx';
import { fetchPosts } from './features/posts/postsSlice.ts';

export default function App() {
  const dispatch = useAppDispatch();
  const error = useAppSelector((state) => state.posts.error);

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <main className="mx-auto grid max-w-4xl gap-6 px-4 py-10">
        <h1 className="text-3xl font-semibold">Posts</h1>
        <PostFilter />
        {error && (
          <p role="alert" className="text-red-800">
            {error}
          </p>
        )}
        <PostList />
        <PostForm />
      </main>
    </div>
  );
}