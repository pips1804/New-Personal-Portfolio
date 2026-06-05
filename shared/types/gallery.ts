export interface GalleryImage {
  id: string;
  title: string | null;
  alt_text: string | null;
  image_url: string;
  storage_path: string;
  order_index: number;
  created_at: string;
}
