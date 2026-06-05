export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  long_desc: string | null;
  cover_image: string | null;
  images: string[];
  live_url: string | null;
  github_url: string | null;
  tech_tags: string[];
  is_featured: boolean;
  order_index: number;
  created_at: string;
  updated_at: string;
}
