import { useState, type SubmitEvent } from 'react';
import { useAppDispatch } from '../../app/hooks.ts';
import { setNameFilter } from './postsSlice.ts';

export function PostFilter() {
  const dispatch = useAppDispatch();
  const [text, setText] = useState('');

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    dispatch(setNameFilter(text));
  }

  return (
    <form onSubmit={handleSubmit} className="flex justify-between gap-4">
      <input
        aria-label="Filtro de nombre"
        placeholder="Filtro de nombre"
        value={text}
        onChange={(event) => setText(event.target.value)}
        className="w-full max-w-xs border border-stone-500 bg-white px-3 py-2"
      />
      <button
        type="submit"
        className="cursor-pointer border border-stone-900 px-5 py-2 font-medium hover:bg-stone-200"
      >
        Buscar
      </button>
    </form>
  );
}