export interface Experience {
  id: string;
  company: string;
  role: string;
  start_date: string | null;
  end_date: string | null;
  is_current: boolean;
  description: string | null;
  achievements: string[];
  tech_used: string[];
  company_url: string | null;
  order_index: number;
  created_at: string;
  updated_at: string;
}
