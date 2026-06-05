import { z } from 'zod';

export const galleryUpdateSchema = z.object({
  title: z.string().max(120).nullable().optional(),
  alt_text: z.string().max(200).nullable().optional(),
  order_index: z.number().int().min(0).optional(),
});

export type GalleryUpdateDto = z.infer<typeof galleryUpdateSchema>;
