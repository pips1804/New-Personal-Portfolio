import { api, type ApiEnvelope } from './api';
import type { SiteSettings } from '@shared/types/settings';

export interface ContactPayload {
  name: string;
  email: string;
  message: string;
}

export const settingsService = {
  get: () =>
    api
      .get<ApiEnvelope<SiteSettings | null>>('/settings')
      .then((r) => r.data.data),

  update: (input: Partial<SiteSettings>) =>
    api
      .put<ApiEnvelope<SiteSettings>>('/settings', input)
      .then((r) => r.data.data),

  uploadResume: (file: File) => {
    const form = new FormData();
    form.append('file', file);
    return api
      .post<ApiEnvelope<{ url: string }>>('/settings/resume', form, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      .then((r) => r.data.data);
  },

  uploadAvatar: (file: File) => {
    const form = new FormData();
    form.append('file', file);
    return api
      .post<ApiEnvelope<{ url: string }>>('/settings/avatar', form, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      .then((r) => r.data.data);
  },

  sendContact: (payload: ContactPayload) =>
    api
      .post<ApiEnvelope<{ delivered: boolean }>>('/settings/contact', payload)
      .then((r) => r.data.data),
};
