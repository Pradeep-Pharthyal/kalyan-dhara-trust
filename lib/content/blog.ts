// Server-only: reads blog posts (content/blog/*.mdoc) from disk at build time.
import { createReader } from "@keystatic/core/reader";
import keystaticConfig from "@/keystatic.config";

const reader = createReader(process.cwd(), keystaticConfig);

export async function getPosts() {
  const posts = await reader.collections.posts.all();
  return posts.sort((a, b) => (b.entry.date ?? "").localeCompare(a.entry.date ?? ""));
}

export async function getPost(slug: string) {
  return reader.collections.posts.read(slug);
}

export function formatPostDate(date: string | null) {
  if (!date) return "";
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
