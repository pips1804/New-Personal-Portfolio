import { api, type ApiEnvelope } from './api';
import type { Technology } from '@shared/types/tech';
import type { TechInput } from '@/components/admin/TechForm';

export const techService = {
  list: () => api.get<ApiEnvelope<Technology[]>>('/tech').then((r) => r.data.data),
  preview: () =>
    api.get<ApiEnvelope<Technology[]>>('/tech/preview').then((r) => r.data.data),
  create: (input: TechInput) =>
    api.post<ApiEnvelope<Technology>>('/tech', input).then((r) => r.data.data),
  update: (id: string, input: Partial<TechInput>) =>
    api.put<ApiEnvelope<Technology>>(`/tech/${id}`, input).then((r) => r.data.data),
  remove: (id: string) =>
    api.delete<ApiEnvelope<{ id: string }>>(`/tech/${id}`).then((r) => r.data.data),

  uploadIcon: (id: string, file: File) => {
    const form = new FormData();
    form.append('file', file);
    return api
      .post<ApiEnvelope<Technology>>(`/tech/${id}/icon`, form, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      .then((r) => r.data.data);
  },

  reorder: (ids: string[]) =>
    api.patch<ApiEnvelope<{ ids: string[] }>>('/tech/reorder', { ids }).then((r) => r.data.data),
};
