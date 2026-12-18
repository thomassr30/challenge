import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks.ts';
import { fetchPosts, removePost } from './postsSlice.ts';

export function PostList() {
  const dispatch = useAppDispatch();
  const { items, status, nameFilter } = useAppSelector((state) => state.posts);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const search = nameFilter.trim().toLowerCase();
  const filteredPosts = items.filter((post) =>
    post.name.toLowerCase().includes(search),
  );

  async function handleDelete(id: number) {
    setDeletingId(id);
    await dispatch(removePost(id));
    setDeletingId(null);
  }

  if (status === 'idle' || status === 'loading') {
    return <p>Cargando posts…</p>;
  }

  if (status === 'failed') {
    return (
      <button
        type="button"
        onClick={() => dispatch(fetchPosts())}
        className="cursor-pointer underline"
      >
        Reintentar la carga
      </button>
    );
  }

  if (filteredPosts.length === 0) {
    return <p>No hay posts para mostrar.</p>;
  }

  return (
    <table className="w-full table-fixed border border-stone-900 text-left">
      <thead className="bg-stone-300">
        <tr>
          <th className="w-1/3 px-3 py-2">Nombre</th>
          <th className="border-x border-stone-900 px-3 py-2">Descripción</th>
          <th className="w-24 px-3 py-2">Acción</th>
        </tr>
      </thead>
      <tbody>
        {filteredPosts.map((post) => (
          <tr key={post.id} className="align-top odd:bg-stone-100 even:bg-white">
            <td className="px-3 py-2 wrap-break-word">{post.name}</td>
            <td className="border-x border-stone-900 px-3 py-2 wrap-break-word">
              {post.description}
            </td>
            <td className="px-3 py-2">
              <button
                type="button"
                disabled={deletingId === post.id}
                onClick={() => handleDelete(post.id)}
                className="cursor-pointer text-red-800 underline disabled:opacity-50"
              >
                Eliminar
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}