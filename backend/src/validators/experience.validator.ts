import { z } from 'zod';

const dateString = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be YYYY-MM-DD');

export const experienceInputSchema = z.object({
  company: z.string().min(1),
  role: z.string().min(1),
  start_date: dateString,
  end_date: dateString.nullable().optional(),
  is_current: z.boolean().default(false),
  description: z.string().nullable().optional(),
  achievements: z.array(z.string()).default([]),
  tech_used: z.array(z.string()).default([]),
  company_url: z.string().url().nullable().optional().or(z.literal('')),
  order_index: z.number().int().default(0),
});

export const experienceUpdateSchema = experienceInputSchema.partial();

export type ExperienceInputDto = z.infer<typeof experienceInputSchema>;
