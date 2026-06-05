import axios, { type AxiosInstance } from 'axios';
import { API_BASE_URL, isApiMisconfigured } from '@/utils/apiConfig';
import { getSupabase, isSupabaseConfigured } from '@/utils/supabaseClient';

if (isApiMisconfigured()) {
  console.error(
    '[portfolio] VITE_API_BASE_URL is missing or points to localhost. ' +
      'Set it in Vercel → Settings → Environment Variables, then redeploy.'
  );
}

export const isApiConfigured = (): boolean => !isApiMisconfigured();

export const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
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
