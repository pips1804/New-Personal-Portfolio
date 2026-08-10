import { NavLink } from 'react-router-dom';
import { cn } from '@/utils/cn';
import { ADMIN_NAV_LINKS } from './adminNav';

interface Props {
  onNavigate?: () => void;
  className?: string;
}

export const AdminNavList = ({ onNavigate, className }: Props) => {
  return (
    <nav aria-label="Admin navigation" className={cn('flex flex-col gap-1', className)}>
      {ADMIN_NAV_LINKS.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          onClick={onNavigate}
          className={({ isActive }) =>
            cn(
              'flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-mono transition-all',
              isActive
                ? 'bg-white/10 text-text-primary border border-glass-border font-semibold shadow-sm'
                : 'text-text-muted hover:text-text-primary hover:bg-white/5'
            )
          }
        >
          {({ isActive }) => (
            <>
              {isActive ? (
                <span className="text-text-primary font-bold text-xs">→</span>
              ) : (
                <Icon size={14} className="shrink-0 opacity-60" />
              )}
              <span className="capitalize">{label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
};
