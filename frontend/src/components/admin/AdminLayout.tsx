import { useCallback, useState, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
    <div className="h-dvh min-h-0 w-full overflow-hidden flex flex-col px-4 sm:px-6 py-4">
      <Helmet>
        <title>{htmlTitle ?? `${title} · Admin`}</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <AdminMobileNav open={mobileNavOpen} onClose={closeMobileNav} />

      <div className="mx-auto max-w-7xl flex flex-1 min-h-0 w-full gap-4 md:gap-6">
        {/* Stationary Persistent Sidebar */}
        <AdminSidebar />

        <div className="flex flex-1 flex-col h-full min-h-0 min-w-0 w-full overflow-hidden">
          <AdminHeader
            title={title}
            description={description}
            onMenuOpen={openMobileNav}
          />
          <main className="themed-scrollbar flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain pb-6 pt-5 sm:pt-6 pr-3 sm:pr-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="w-full"
              >
                {children}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  );
};
