import { z } from 'zod';

export const reorderSchema = z.object({
  ids: z.array(z.string().uuid()).min(1, 'At least one id is required'),
});

export type ReorderDto = z.infer<typeof reorderSchema>;
