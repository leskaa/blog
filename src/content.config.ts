import { defineCollection } from "astro:content"
import { glob } from "astro/loaders"
import { z } from "astro/zod"

const posts = defineCollection({
  loader: glob({
    base: "./content/blog",
    pattern: "**/*.md",
    // Preserve the existing directory-based URLs, including date punctuation.
    generateId: ({ entry }) => entry.replace(/(?:\/index)?\.md$/, ""),
  }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z
      .string()
      .transform((value) => value.replace(/\s+/g, " ").trim()),
  }),
})

export const collections = { posts }
