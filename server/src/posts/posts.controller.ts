import type { Request, Response } from 'express';
import { prisma } from '../db/prisma.ts';

export async function listPosts(req: Request, res: Response) {
  const posts = await prisma.post.findMany({ orderBy: { id: 'desc' } });
  res.json(posts);
}

export async function createPost(req: Request, res: Response) {
  const name = String(req.body?.name ?? '').trim();
  const description = String(req.body?.description ?? '').trim();

  if (!name || !description) {
    res.status(400).json({ message: 'El nombre y la descripción son obligatorios' });
    return;
  }

  if (name.length > 100 || description.length > 500) {
    res.status(400).json({ message: 'El nombre o la descripción son muy largos' });
    return;
  }

  const post = await prisma.post.create({ data: { name, description } });
  res.status(201).json(post);
}

export async function deletePost(req: Request, res: Response) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id)) {
    res.status(400).json({ message: 'El id debe ser un número' });
    return;
  }

  const post = await prisma.post.findUnique({ where: { id } });

  if (!post) {
    res.status(404).json({ message: 'El post no existe' });
    return;
  }

  await prisma.post.delete({ where: { id } });
  res.json(post);
}