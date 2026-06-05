import { z } from 'zod';

const urlOrEmpty = z.string().url().nullable().optional().or(z.literal(''));

export const settingsInputSchema = z.object({
  full_name: z.string().nullable().optional(),
  title: z.string().nullable().optional(),
  bio_short: z.string().nullable().optional(),
  bio_long: z.string().nullable().optional(),
  profile_image: urlOrEmpty,
  resume_url: urlOrEmpty,
  email: z.string().email().nullable().optional().or(z.literal('')),
  github_url: urlOrEmpty,
  linkedin_url: urlOrEmpty,
  instagram_url: urlOrEmpty,
  twitter_url: urlOrEmpty,
});

export const contactMessageSchema = z.object({
  name: z.string().min(1).max(120),
  email: z.string().email(),
  message: z.string().min(10).max(5000),
});

export type SettingsInputDto = z.infer<typeof settingsInputSchema>;
export type ContactMessageDto = z.infer<typeof contactMessageSchema>;
