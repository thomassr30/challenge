import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../../app/store.ts';
import { postsService } from '../../services/postsService.ts';
import type { NewPost, Post } from './types.ts';

interface PostsState {
  items: Post[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string;
  nameFilter: string;
}

const initialState: PostsState = {
  items: [],
  status: 'idle',
  error: '',
  nameFilter: '',
};

export const fetchPosts = createAsyncThunk('posts/fetchPosts', () => postsService.getAll(), {
  // Evita pedir la lista dos veces.
  condition: (_, { getState }) => {
    const { status } = (getState() as RootState).posts;
    return status === 'idle' || status === 'failed';
  },
});

export const addPost = createAsyncThunk('posts/addPost', (post: NewPost) =>
  postsService.create(post),
);

export const removePost = createAsyncThunk('posts/removePost', (id: number) =>
  postsService.remove(id),
);

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    setNameFilter(state, action: PayloadAction<string>) {
      state.nameFilter = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.status = 'loading';
        state.error = '';
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchPosts.rejected, (state) => {
        state.status = 'failed';
        state.error = 'No se pudieron cargar los posts';
      })
      .addCase(addPost.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
        state.error = '';
      })
      .addCase(addPost.rejected, (state) => {
        state.error = 'No se pudo crear el post';
      })
      .addCase(removePost.fulfilled, (state, action) => {
        state.items = state.items.filter((post) => post.id !== action.payload.id);
        state.error = '';
      })
      .addCase(removePost.rejected, (state) => {
        state.error = 'No se pudo eliminar el post';
      });
  },
});

export const { setNameFilter } = postsSlice.actions;
export const postsReducer = postsSlice.reducer;