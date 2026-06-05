import { Link, useNavigate } from 'react-router-dom';
import { FiExternalLink, FiLogOut, FiMenu, FiMoon, FiSun } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/hooks/useTheme';

interface Props {
  title: string;
  description?: string;
  onMenuOpen: () => void;
}

export const AdminHeader = ({ title, description, onMenuOpen }: Props) => {
  const { user, signOut } = useAuth();
  const { isDark, toggle } = useTheme();
  const navigate = useNavigate();

  const onLogout = async () => {
    await signOut();
    toast.success('Signed out');
    navigate('/admin/login', { replace: true });
  };

  return (
    <header className="shrink-0 pb-4 md:pb-6 border-b border-glass-border/60">
      <div className="flex items-center gap-3 mb-4 md:hidden">
        <button
          type="button"
          onClick={onMenuOpen}
          aria-label="Open navigation menu"
          className="h-10 w-10 shrink-0 inline-flex items-center justify-center rounded-xl glass-card--subtle text-text-primary hover:bg-white/10 transition-colors"
        >
          <FiMenu size={18} />
        </button>
        <div className="min-w-0 flex-1">
          <p className="text-[10px] uppercase tracking-widest text-text-muted">
            Portfolio Admin
          </p>
          <p className="text-sm font-medium truncate">{user?.email ?? 'Admin'}</p>
        </div>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h1 className="font-display text-2xl sm:text-3xl md:text-4xl tracking-tight break-words">
            {title}
          </h1>
          {description && (
            <p className="text-sm text-text-muted mt-1 max-w-2xl">{description}</p>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <Link
            to="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary transition-colors px-3 py-2 rounded-full"
            aria-label="View site"
          >
            <FiExternalLink size={14} />
            <span className="hidden sm:inline">View site</span>
          </Link>
          <button
            type="button"
            onClick={toggle}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="h-9 w-9 inline-flex items-center justify-center rounded-full text-text-secondary hover:text-text-primary hover:bg-white/10 transition-colors"
          >
            {isDark ? <FiSun size={16} /> : <FiMoon size={16} />}
          </button>
          <div className="hidden md:flex flex-col items-end mr-1 max-w-[12rem]">
            <span className="text-xs text-text-muted">Signed in</span>
            <span className="text-sm font-medium truncate w-full text-right">
              {user?.email ?? 'admin'}
            </span>
          </div>
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary glass-card--subtle px-3 py-2 rounded-full transition-colors"
          >
            <FiLogOut size={14} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
};
