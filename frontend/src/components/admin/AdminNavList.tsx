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
              'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors',
              isActive
                ? 'bg-white/10 text-text-primary'
                : 'text-text-secondary hover:text-text-primary hover:bg-white/5'
            )
          }
        >
          <Icon size={16} aria-hidden />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
};
