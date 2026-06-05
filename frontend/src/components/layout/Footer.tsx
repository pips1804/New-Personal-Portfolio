import { FiGithub, FiLinkedin, FiInstagram, FiMail, FiTwitter, FiArrowUp } from 'react-icons/fi';
import { useSettings } from '@/hooks/useSettings';

export const Footer = () => {
  const year = new Date().getFullYear();
  const { data: settings } = useSettings();

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const socials = [
    settings.github_url && { icon: FiGithub, label: 'GitHub', href: settings.github_url },
    settings.linkedin_url && { icon: FiLinkedin, label: 'LinkedIn', href: settings.linkedin_url },
    settings.instagram_url && { icon: FiInstagram, label: 'Instagram', href: settings.instagram_url },
    settings.twitter_url && { icon: FiTwitter, label: 'Twitter', href: settings.twitter_url },
    settings.email && {
      icon: FiMail,
      label: 'Email',
      href: `mailto:${settings.email}`,
    },
  ].filter(Boolean) as { icon: typeof FiGithub; label: string; href: string }[];

  return (
    <footer className="relative mt-24 px-4 md:px-6 pb-10">
      <div className="mx-auto max-w-6xl glass-card p-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="font-display text-2xl tracking-tight">JP</span>
            <span className="text-sm text-text-muted hidden sm:inline">
              · Crafted with care.
            </span>
          </div>

          {socials.length > 0 && (
            <nav aria-label="Social" className="flex items-center gap-1">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="h-10 w-10 inline-flex items-center justify-center rounded-full text-text-secondary hover:text-text-primary hover:bg-white/10 transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </nav>
          )}
        </div>

        <div className="mt-6 pt-4 border-t border-glass-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-muted">
            © {year} {settings.full_name ?? 'Jhon Paul'}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={scrollTop}
            className="inline-flex items-center gap-2 text-xs text-text-secondary hover:text-text-primary transition-colors"
          >
            Back to top <FiArrowUp size={12} />
          </button>
        </div>
      </div>
    </footer>
  );
};
