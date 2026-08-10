export type TechCategory = string;

export interface Technology {
  id: string;
  name: string;
  category: TechCategory;
  icon_url: string | null;
  proficiency?: number;
  is_featured?: boolean;
  order_index: number;
  created_at: string;
  updated_at: string;
}
