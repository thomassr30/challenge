import type { NewPost, Post } from '../features/posts/types.ts';
import { api } from './api.ts';

export const postsService = {
  async getAll() {
    const { data } = await api.get<Post[]>('/posts');
    return data;
  },

  async create(post: NewPost) {
    const { data } = await api.post<Post>('/posts', post);
    return data;
  },

  async remove(id: number) {
    const { data } = await api.delete<Post>(`/posts/${id}`);
    return data;
  },
};