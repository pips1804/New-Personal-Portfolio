import { z } from 'zod';

const urlOrEmpty = z.string().url().nullable().optional().or(z.literal(''));

export const projectInputSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  slug: z
    .string()
    .min(1)
    .regex(/^[a-z0-9-]+$/, 'Slug must be lowercase letters, numbers, and dashes'),
  description: z.string().nullable().optional(),
  long_desc: z.string().nullable().optional(),
  cover_image: urlOrEmpty,
  images: z.array(z.string().url()).default([]),
  live_url: urlOrEmpty,
  github_url: urlOrEmpty,
  tech_tags: z.array(z.string()).default([]),
  is_featured: z.boolean().default(false),
  order_index: z.number().int().default(0),
});

export const projectUpdateSchema = projectInputSchema.partial();

export type ProjectInputDto = z.infer<typeof projectInputSchema>;
export type ProjectUpdateDto = z.infer<typeof projectUpdateSchema>;
