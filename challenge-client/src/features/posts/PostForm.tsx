import { useState, type SubmitEvent } from 'react';
import { useAppDispatch } from '../../app/hooks.ts';
import { addPost } from './postsSlice.ts';

export function PostForm() {
  const dispatch = useAppDispatch();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    setIsSaving(true);
    const result = await dispatch(addPost({ name, description }));
    setIsSaving(false);

    // Solo se limpia si la API creó el post.
    if (addPost.fulfilled.match(result)) {
      setName('');
      setDescription('');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-[1fr_2fr_auto]">
      <input
        aria-label="Nombre"
        placeholder="Nombre"
        maxLength={100}
        required
        value={name}
        onChange={(event) => setName(event.target.value)}
        className="border border-stone-500 bg-white px-3 py-2"
      />
      <input
        aria-label="Descripción"
        placeholder="Descripción"
        maxLength={500}
        required
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        className="border border-stone-500 bg-white px-3 py-2"
      />
      <button
        type="submit"
        disabled={isSaving}
        className="cursor-pointer bg-stone-900 px-6 py-2 font-medium text-white hover:bg-stone-700 disabled:opacity-50"
      >
        Crear
      </button>
    </form>
  );
}