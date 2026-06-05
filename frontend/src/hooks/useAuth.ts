import { useAuthStore } from '@/store/authStore';

export const useAuth = () => {
  const session = useAuthStore((s) => s.session);
  const user = useAuthStore((s) => s.user);
  const isLoading = useAuthStore((s) => s.isLoading);
  const initialized = useAuthStore((s) => s.initialized);
  const signIn = useAuthStore((s) => s.signIn);
  const signOut = useAuthStore((s) => s.signOut);

  return {
    session,
    user,
    isAuthenticated: Boolean(session),
    isLoading,
    initialized,
    signIn,
    signOut,
  };
};
