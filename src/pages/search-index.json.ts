import { getCollection } from "astro:content";

export async function GET() {
  const posts = await getCollection("blog", ({ data }) => !data.draft);
  const index = posts
    .sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime())
    .map((post) => ({
      title: post.data.title,
      description: post.data.description,
      url: `/blog/${post.slug}/`,
      date: post.data.pubDate.toLocaleDateString("zh-CN", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      tags: post.data.tags,
    }));
  return new Response(JSON.stringify(index), {
    headers: { "Content-Type": "application/json" },
  });
}
