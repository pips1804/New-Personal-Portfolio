import { api, type ApiEnvelope } from './api';
import type { Project } from '@shared/types/project';
import type { ProjectInput } from '@/components/admin/ProjectForm';

export const projectService = {
  list: () =>
    api.get<ApiEnvelope<Project[]>>('/projects').then((r) => r.data.data),

  listFeatured: () =>
    api.get<ApiEnvelope<Project[]>>('/projects/featured').then((r) => r.data.data),

  getBySlug: (slug: string) =>
    api.get<ApiEnvelope<Project>>(`/projects/${slug}`).then((r) => r.data.data),

  create: (input: ProjectInput) =>
    api.post<ApiEnvelope<Project>>('/projects', input).then((r) => r.data.data),

  update: (id: string, input: Partial<ProjectInput>) =>
    api.put<ApiEnvelope<Project>>(`/projects/${id}`, input).then((r) => r.data.data),

  remove: (id: string) =>
    api.delete<ApiEnvelope<{ id: string }>>(`/projects/${id}`).then((r) => r.data.data),

  toggleFeatured: (id: string) =>
    api.patch<ApiEnvelope<Project>>(`/projects/${id}/feature`).then((r) => r.data.data),

  uploadImages: (id: string, files: File[]) => {
    const form = new FormData();
    files.forEach((f) => form.append('images', f));
    return api
      .post<ApiEnvelope<Project>>(`/projects/${id}/images`, form, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      .then((r) => r.data.data);
  },

  uploadCover: (id: string, file: File) => {
    const form = new FormData();
    form.append('file', file);
    return api
      .post<ApiEnvelope<Project>>(`/projects/${id}/cover`, form, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      .then((r) => r.data.data);
  },

  reorder: (ids: string[]) =>
    api
      .patch<ApiEnvelope<{ ids: string[] }>>('/projects/reorder', { ids })
      .then((r) => r.data.data),
};
