import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";
const shared = {
  title: z.string(),
  description: z.string(),
  category: z.string(),
  tags: z.array(z.string()),
  draft: z.boolean().default(false),
};
export const collections = {
  projects: defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
    schema: z.object({
      ...shared,
      projectType: z
        .enum(["independent", "ai-assisted", "open-source"])
        .optional(),
      order: z.number().default(9999),
      repo: z.string().url(),
      demo: z.string().url().optional(),
      status: z.string().default("In progress"),
      art: z.string().optional(),
      screenshots: z
        .array(z.object({ file: z.string(), alt: z.string().min(1) }))
        .default([]),
      highlights: z
        .array(z.object({ label: z.string(), detail: z.string() }))
        .optional(),
      architecture: z
        .array(z.object({ label: z.string(), detail: z.string() }))
        .default([]),
    }),
  }),
  blog: defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
    schema: z.object({
      ...shared,
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      project: z.string().optional(),
      featured: z.boolean().default(false),
    }),
  }),
};
