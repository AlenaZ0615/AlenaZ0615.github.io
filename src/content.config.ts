import { defineCollection, z } from "astro:content";

const blog = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    heroImage: z.string().optional(),
    tags: z.array(z.string()).default([]),
    subgroup: z.string().optional(),
    category: z.string().optional(),
    order: z.number().optional(),
    group: z.array(z.string()).optional(),
    draft: z.boolean().default(false),
  }),
});

const links = defineCollection({
  type: "data",
  schema: z.object({
    title: z.string(),
    url: z.string(),
    category: z.enum([
      "官方组织",
      "法律维权",
      "性别媒体",
      "身心健康",
      "学术/数据",
      "社区/社群",
    ]),
    description: z.string(),
    logo: z.string().optional(),
    reason: z.string().optional(),
    status: z.enum(["推荐", "热门", "新上线"]).optional(),
    isFeatured: z.boolean().default(false),
  }),
});

export const collections = { blog, links };
