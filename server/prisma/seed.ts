import { prisma } from '../src/db/prisma.ts';

const topics = ['React', 'Redux', 'Node.js', 'Express', 'PostgreSQL', 'Docker'];
const count = Number(process.argv[2] ?? 20);

const posts = Array.from({ length: count }, (_, index) => ({
  name: `Post ${index + 1}: ${topics[index % topics.length]}`,
  description: `Descripción del post número ${index + 1}`,
}));

await prisma.$executeRaw`TRUNCATE TABLE posts RESTART IDENTITY`;
await prisma.post.createMany({ data: posts });
await prisma.$disconnect();

console.log(`Seed lista: ${posts.length} posts insertados.`);