import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const metricSchema = z.object({
  label: z.string(),
  labelEn: z.string(),
  value: z.number(),
  suffix: z.string(),
  decimals: z.number().int().min(0).max(4).default(0),
});

const work = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/work" }),
  schema: z.object({
    title: z.string(),
    titleEn: z.string(),
    group: z.enum(["selected", "lab"]),
    status: z.string(),
    statusEn: z.string(),
    summary: z.string(),
    summaryEn: z.string(),
    overview: z.string(),
    overviewEn: z.string(),
    metrics: z.array(metricSchema),
    links: z.array(
      z.object({
        label: z.string(),
        labelEn: z.string(),
        href: z.string().url(),
      }),
    ),
    limitations: z.array(z.string()).default([]),
    limitationsEn: z.array(z.string()).default([]),
    detailsEn: z.array(z.object({ title: z.string(), body: z.string() })).default([]),
    stack: z.array(z.string()).default([]),
  }),
});

export const collections = { work };
