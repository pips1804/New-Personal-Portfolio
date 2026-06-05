import { useEffect, useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import toast from 'react-hot-toast';
import { FiArrowLeft, FiLock } from 'react-icons/fi';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useAuth } from '@/hooks/useAuth';
import { isSupabaseConfigured } from '@/utils/supabaseClient';

const AdminLogin = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { signIn, isAuthenticated, isLoading } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const redirectTo = (location.state as { from?: string } | null)?.from ?? '/admin';

  useEffect(() => {
    if (isAuthenticated) navigate(redirectTo, { replace: true });
  }, [isAuthenticated, navigate, redirectTo]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!email) next.email = 'Email is required';
    if (!password) next.password = 'Password is required';
    setErrors(next);
    if (Object.keys(next).length) return;

    if (!isSupabaseConfigured()) {
      toast.error('Supabase is not configured. Add env vars to enable login.');
      return;
    }

    try {
      await signIn(email, password);
      toast.success('Welcome back.');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Login failed';
      toast.error(message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <Helmet>
        <title>Admin Login</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-text-primary transition-colors mb-4"
        >
          <FiArrowLeft size={14} /> Back to site
        </Link>
        <GlassCard className="p-10">
          <div className="flex flex-col items-center text-center mb-6">
            <div className="h-12 w-12 rounded-full glass-card--subtle flex items-center justify-center mb-4">
              <FiLock size={18} />
            </div>
            <h1 className="font-display text-3xl tracking-tight">Admin</h1>
            <p className="text-sm text-text-muted mt-1">
              Sign in to manage your portfolio.
            </p>
          </div>
          <form className="space-y-4" onSubmit={onSubmit} noValidate>
            <Input
              label="Email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
              placeholder="you@example.com"
            />
            <Input
              label="Password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
              placeholder="••••••••"
            />
            <Button type="submit" className="w-full" isLoading={isLoading}>
              Sign in
            </Button>
          </form>
          {!isSupabaseConfigured() && (
            <p className="mt-4 text-xs text-text-muted text-center leading-relaxed">
              Heads up: Supabase env vars aren't set. Configure
              <code className="font-mono mx-1">VITE_SUPABASE_URL</code> and
              <code className="font-mono mx-1">VITE_SUPABASE_ANON_KEY</code>
              to enable login.
            </p>
          )}
        </GlassCard>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
