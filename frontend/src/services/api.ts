import axios, { type AxiosInstance } from 'axios';
import { getSupabase, isSupabaseConfigured } from '@/utils/supabaseClient';

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5000/api';

export const isApiConfigured = (): boolean => Boolean(BASE_URL);

export const api: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 15_000,
  headers: { 'Content-Type': 'application/json' },
});

// Auto-attach Supabase JWT for admin routes.
api.interceptors.request.use(async (config) => {
  if (!isSupabaseConfigured()) return config;
  try {
    const { data } = await getSupabase().auth.getSession();
    const token = data.session?.access_token;
    if (token) {
      config.headers.set('Authorization', `Bearer ${token}`);
    }
  } catch {
    /* ignore */
  }
  return config;
});

// Normalize API errors so callers can do toast.error(err.message).
api.interceptors.response.use(
  (res) => res,
  (error) => {
    const message =
      error?.response?.data?.error ||
      error?.message ||
      'Request failed';
    return Promise.reject(new Error(message));
  }
);

export interface ApiEnvelope<T> {
  success: boolean;
  data: T;
  message?: string;
}
