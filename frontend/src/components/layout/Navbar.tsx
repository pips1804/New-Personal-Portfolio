import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiGithub,
  FiLinkedin,
  FiMoon,
  FiSun,
  FiMenu,
  FiX,
} from "react-icons/fi";
import { useTheme } from "@/hooks/useTheme";
import { useSettings } from "@/hooks/useSettings";
import { useScrollSpy, useScrollPosition } from "@/hooks/useScrollSpy";
import { cn } from "@/utils/cn";

interface NavItem {
  label: string;
  href: string;
  sectionId?: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "home", href: "#hero", sectionId: "hero" },
  { label: "about", href: "#about", sectionId: "about" },
  { label: "experience & tech", href: "#experience", sectionId: "experience" },
  { label: "projects", href: "#projects", sectionId: "projects" },
  { label: "gallery", href: "#gallery", sectionId: "gallery" },
  { label: "github", href: "#github", sectionId: "github" },
  { label: "contact", href: "#contact", sectionId: "contact" },
];

export const Navbar = () => {
  const { isDark, toggle } = useTheme();
  const { data: settings } = useSettings();
  const scrolled = useScrollPosition(40);
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const onHome = location.pathname === "/";
  const activeSection = useScrollSpy(
    onHome ? NAV_ITEMS.map((n) => n.sectionId!).filter(Boolean) : [],
    100,
  );

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleNavClick = (e: React.MouseEvent, item: NavItem) => {
    if (!onHome) {
      e.preventDefault();
      navigate("/" + item.href);
      return;
    }
    if (item.sectionId) {
      e.preventDefault();
      const el = document.getElementById(item.sectionId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", item.href);
      }
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={cn(
          "fixed top-4 inset-x-0 z-40 mx-auto px-4 md:px-6",
          "max-w-6xl transition-all duration-300",
        )}
      >
        <nav
          className={cn(
            "glass-navbar flex items-center justify-between gap-4",
            scrolled && "glass-navbar--scrolled",
            scrolled ? "h-14 px-4" : "h-16 px-6",
          )}
        >
          <Link to="/" className="flex items-center gap-2">
            <span className="font-mono text-sm tracking-tighter lowercase font-bold text-text-primary">
              jhonpaul<span className="text-text-muted">.dev</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden lg:flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider">
            {NAV_ITEMS.map((item) => {
              const isActive = onHome && activeSection === item.sectionId;
              return (
                <li key={item.label}>
                  <a
                    href={onHome ? item.href : "/" + item.href}
                    onClick={(e) => handleNavClick(e, item)}
                    className={cn(
                      "px-2.5 py-1.5 transition-colors rounded-md flex items-center gap-1",
                      isActive
                        ? "text-text-primary font-semibold"
                        : "text-text-muted hover:text-text-primary",
                    )}
                  >
                    {isActive && (
                      <span className="text-text-primary font-bold">→</span>
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={toggle}
              aria-label={
                isDark ? "Switch to light mode" : "Switch to dark mode"
              }
              className="h-8 w-8 inline-flex items-center justify-center rounded-md text-text-muted hover:text-text-primary hover:bg-white/10 transition-colors"
            >
              {isDark ? <FiSun size={15} /> : <FiMoon size={15} />}
            </button>
            {settings.github_url && (
              <a
                href={settings.github_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-md text-text-muted hover:text-text-primary hover:bg-white/10 transition-colors"
              >
                <FiGithub size={15} />
              </a>
            )}
            {settings.linkedin_url && (
              <a
                href={settings.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-md text-text-muted hover:text-text-primary hover:bg-white/10 transition-colors"
              >
                <FiLinkedin size={15} />
              </a>
            )}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              className="lg:hidden h-8 w-8 inline-flex items-center justify-center rounded-md text-text-muted hover:text-text-primary hover:bg-white/10 transition-colors"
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
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed top-[5.5rem] inset-x-4 z-40 lg:hidden"
          >
            <ul className="glass-navbar glass-navbar--scrolled p-4 flex flex-col font-mono text-xs uppercase tracking-wider">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <a
                    href={onHome ? item.href : "/" + item.href}
                    onClick={(e) => handleNavClick(e, item)}
                    className="block px-4 py-3 text-text-muted hover:text-text-primary hover:bg-white/5 rounded-lg transition-colors"
                  >
                    → {item.label}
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
