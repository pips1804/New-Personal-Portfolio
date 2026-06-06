import { api, type ApiEnvelope } from './api';
import type { Experience } from '@shared/types/experience';
import type { ExperienceInput } from '@/components/admin/ExperienceForm';

export const experienceService = {
  list: () =>
    api.get<ApiEnvelope<Experience[]>>('/experiences').then((r) => r.data.data),
  create: (input: ExperienceInput) =>
    api.post<ApiEnvelope<Experience>>('/experiences', input).then((r) => r.data.data),
  update: (id: string, input: Partial<ExperienceInput>) =>
    api
      .put<ApiEnvelope<Experience>>(`/experiences/${id}`, input)
      .then((r) => r.data.data),
  remove: (id: string) =>
    api
      .delete<ApiEnvelope<{ id: string }>>(`/experiences/${id}`)
      .then((r) => r.data.data),

  reorder: (ids: string[]) =>
    api
      .patch<ApiEnvelope<{ ids: string[] }>>('/experiences/reorder', { ids })
      .then((r) => r.data.data),
};
