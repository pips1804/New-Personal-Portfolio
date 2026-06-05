import { z } from 'zod';

export const techCategory = z.enum(['frontend', 'backend', 'database', 'devops', 'tools']);

export const techInputSchema = z.object({
  name: z.string().min(1),
  category: techCategory,
  icon_url: z.string().url().nullable().optional().or(z.literal('')),
  proficiency: z.number().int().min(1).max(5),
  order_index: z.number().int().default(0),
});

export const techUpdateSchema = techInputSchema.partial();

export type TechInputDto = z.infer<typeof techInputSchema>;
