export interface SiteSettings {
  id: string;
  full_name: string | null;
  title: string | null;
  bio_short: string | null;
  bio_long: string | null;
  profile_image: string | null;
  resume_url: string | null;
  email: string | null;
  github_url: string | null;
  linkedin_url: string | null;
  instagram_url: string | null;
  twitter_url: string | null;
  updated_at: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
