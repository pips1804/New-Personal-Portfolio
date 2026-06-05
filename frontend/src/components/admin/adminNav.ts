import type { IconType } from 'react-icons';
import {
  FiHome,
  FiFolder,
  FiCpu,
  FiBriefcase,
  FiImage,
  FiSettings,
} from 'react-icons/fi';

export interface AdminNavLink {
  to: string;
  label: string;
  icon: IconType;
  end?: boolean;
}

export const ADMIN_NAV_LINKS: AdminNavLink[] = [
  { to: '/admin', label: 'Overview', icon: FiHome, end: true },
  { to: '/admin/projects', label: 'Projects', icon: FiFolder },
  { to: '/admin/tech', label: 'Tech Stack', icon: FiCpu },
  { to: '/admin/experiences', label: 'Experience', icon: FiBriefcase },
  { to: '/admin/gallery', label: 'Gallery', icon: FiImage },
  { to: '/admin/settings', label: 'Settings', icon: FiSettings },
];
