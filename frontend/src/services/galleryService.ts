import { api, type ApiEnvelope } from './api';
import type { GalleryImage } from '@shared/types/gallery';

export const galleryService = {
  list: () =>
    api.get<ApiEnvelope<GalleryImage[]>>('/gallery').then((r) => r.data.data),
  upload: (files: File[]) => {
    const form = new FormData();
    files.forEach((f) => form.append('images', f));
    return api
      .post<ApiEnvelope<GalleryImage[]>>('/gallery', form, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      .then((r) => r.data.data);
  },
  update: (id: string, input: Partial<Pick<GalleryImage, 'title' | 'alt_text'>>) =>
    api
      .patch<ApiEnvelope<GalleryImage>>(`/gallery/${id}`, input)
      .then((r) => r.data.data),

  remove: (id: string) =>
    api
      .delete<ApiEnvelope<{ id: string }>>(`/gallery/${id}`)
      .then((r) => r.data.data),

  reorder: (ids: string[]) =>
    api
      .patch<ApiEnvelope<{ ids: string[] }>>('/gallery/reorder', { ids })
      .then((r) => r.data.data),
};
