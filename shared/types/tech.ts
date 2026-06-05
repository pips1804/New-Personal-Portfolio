export type TechCategory = 'frontend' | 'backend' | 'database' | 'devops' | 'tools';

export interface Technology {
  id: string;
  name: string;
  category: TechCategory;
  icon_url: string | null;
  proficiency: 1 | 2 | 3 | 4 | 5;
  order_index: number;
  created_at: string;
  updated_at: string;
}
