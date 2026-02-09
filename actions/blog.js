import { db } from "@/libs/prisma";

export async function createBlog({ title, description }) {
  const post = await db.post.create({
    id,
    title,
    description
  });
}
