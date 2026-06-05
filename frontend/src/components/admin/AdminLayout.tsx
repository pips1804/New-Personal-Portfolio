import { useCallback, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { AdminSidebar } from './AdminSidebar';
import { AdminHeader } from './AdminHeader';
import { AdminMobileNav } from './AdminMobileNav';

interface Props {
  children: ReactNode;
  title: string;
  description?: string;
  htmlTitle?: string;
}

export const AdminLayout = ({ children, title, description, htmlTitle }: Props) => {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const closeMobileNav = useCallback(() => setMobileNavOpen(false), []);
  const openMobileNav = useCallback(() => setMobileNavOpen(true), []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35 }}
      className="h-dvh min-h-0 w-full overflow-hidden flex flex-col px-4 sm:px-6 py-4"
    >
      <Helmet>
        <title>{htmlTitle ?? `${title} · Admin`}</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <AdminMobileNav open={mobileNavOpen} onClose={closeMobileNav} />

      <div className="mx-auto max-w-7xl flex flex-1 min-h-0 w-full gap-4 md:gap-6">
        <AdminSidebar />

        <div className="flex flex-1 flex-col h-full min-h-0 min-w-0 w-full overflow-hidden">
          <AdminHeader
            title={title}
            description={description}
            onMenuOpen={openMobileNav}
          />
          <main className="themed-scrollbar flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain pb-6 pt-1">
            {children}
          </main>
        </div>
      </div>
    </motion.div>
  );
};
