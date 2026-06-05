import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMoon, FiSun, FiMenu, FiX } from 'react-icons/fi';
import { useTheme } from '@/hooks/useTheme';
import { useSettings } from '@/hooks/useSettings';
import { useScrollSpy, useScrollPosition } from '@/hooks/useScrollSpy';
import { cn } from '@/utils/cn';

interface NavItem {
  label: string;
  href: string; // hash for in-page, slash for routes
  sectionId?: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#hero', sectionId: 'hero' },
  { label: 'About', href: '#about', sectionId: 'about' },
  { label: 'Stack', href: '#tech', sectionId: 'tech' },
  { label: 'Experience', href: '#experience', sectionId: 'experience' },
  { label: 'Projects', href: '#projects', sectionId: 'projects' },
  { label: 'Gallery', href: '#gallery', sectionId: 'gallery' },
  { label: 'Contact', href: '#contact', sectionId: 'contact' },
];

export const Navbar = () => {
  const { isDark, toggle } = useTheme();
  const { data: settings } = useSettings();
  const scrolled = useScrollPosition(40);
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const onHome = location.pathname === '/';
  const activeSection = useScrollSpy(
    onHome ? NAV_ITEMS.map((n) => n.sectionId!).filter(Boolean) : [],
    100
  );

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleNavClick = (e: React.MouseEvent, item: NavItem) => {
    if (!onHome) {
      e.preventDefault();
      navigate('/' + item.href);
      return;
    }
    if (item.sectionId) {
      e.preventDefault();
      const el = document.getElementById(item.sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.replaceState(null, '', item.href);
      }
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={cn(
          'fixed top-4 inset-x-0 z-40 mx-auto px-4 md:px-6',
          'max-w-6xl transition-all duration-300'
        )}
      >
        <nav
          className={cn(
            'glass-card flex items-center justify-between gap-4',
            scrolled ? 'h-14 px-4' : 'h-16 px-6',
            'transition-all duration-300'
          )}
          style={{
            backgroundColor: scrolled
              ? 'var(--glass-bg)'
              : 'var(--bg-secondary)',
          }}
        >
          <Link to="/" className="flex items-center gap-2">
            <span className="font-display text-xl tracking-tight">JP</span>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = onHome && activeSection === item.sectionId;
              return (
                <li key={item.label}>
                  <a
                    href={onHome ? item.href : '/' + item.href}
                    onClick={(e) => handleNavClick(e, item)}
                    className={cn(
                      'relative px-3 py-2 text-sm transition-colors rounded-full',
                      isActive
                        ? 'text-text-primary'
                        : 'text-text-secondary hover:text-text-primary'
                    )}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 -z-10 rounded-full bg-white/10"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={toggle}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="h-9 w-9 inline-flex items-center justify-center rounded-full text-text-secondary hover:text-text-primary hover:bg-white/10 transition-colors"
            >
              {isDark ? <FiSun size={16} /> : <FiMoon size={16} />}
            </button>
            {settings.github_url && (
              <a
                href={settings.github_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full text-text-secondary hover:text-text-primary hover:bg-white/10 transition-colors"
              >
                <FiGithub size={16} />
              </a>
            )}
            {settings.linkedin_url && (
              <a
                href={settings.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full text-text-secondary hover:text-text-primary hover:bg-white/10 transition-colors"
              >
                <FiLinkedin size={16} />
              </a>
            )}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              className="lg:hidden h-9 w-9 inline-flex items-center justify-center rounded-full text-text-secondary hover:text-text-primary hover:bg-white/10 transition-colors"
            >
              {mobileOpen ? <FiX size={18} /> : <FiMenu size={18} />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed top-[5.5rem] inset-x-4 z-40 lg:hidden"
          >
            <ul className="glass-card p-4 flex flex-col">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <a
                    href={onHome ? item.href : '/' + item.href}
                    onClick={(e) => handleNavClick(e, item)}
                    className="block px-4 py-3 text-sm text-text-secondary hover:text-text-primary hover:bg-white/5 rounded-xl transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
