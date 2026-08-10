import { z } from 'zod';

export const techInputSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  category: z.string().min(1, 'Category is required'),
  icon_url: z.string().nullable().optional().or(z.literal('')),
  proficiency: z.number().int().optional().default(5),
  is_featured: z.boolean().optional().default(false),
  order_index: z.number().int().default(0),
});

export const techUpdateSchema = techInputSchema.partial();

export type TechInputDto = z.infer<typeof techInputSchema>;
