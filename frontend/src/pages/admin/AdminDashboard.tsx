import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiFolder,
  FiCpu,
  FiBriefcase,
  FiImage,
  FiArrowRight,
} from 'react-icons/fi';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { GlassCard } from '@/components/ui/GlassCard';
import { useContentStore } from '@/store/contentStore';
import { useProjects } from '@/hooks/useProjects';
import { useTechStack } from '@/hooks/useTechStack';
import { useExperiences } from '@/hooks/useExperiences';
import { useGallery } from '@/hooks/useGallery';
import { formatMonthYear } from '@/utils/formatDate';

const AdminDashboard = () => {
  // Trigger background sync hooks so stats load immediately on first view
  useProjects();
  useTechStack();
  useExperiences();
  useGallery();

  const projects = useContentStore((s) => s.projects);
  const technologies = useContentStore((s) => s.technologies);
  const experiences = useContentStore((s) => s.experiences);
  const gallery = useContentStore((s) => s.gallery);
  const settings = useContentStore((s) => s.settings);

  const stats = [
    { label: 'Projects', value: projects.length, icon: FiFolder, href: '/admin/projects' },
    { label: 'Technologies', value: technologies.length, icon: FiCpu, href: '/admin/tech' },
    { label: 'Experiences', value: experiences.length, icon: FiBriefcase, href: '/admin/experiences' },
    { label: 'Gallery items', value: gallery.length, icon: FiImage, href: '/admin/gallery' },
  ];

  return (
    <AdminLayout title="Overview" description="At-a-glance status of your portfolio content.">
      <motion.div
        initial="hidden"
        animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
        className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6"
      >
        {stats.map(({ label, value, icon: Icon, href }) => (
          <motion.div
            key={label}
            variants={{
              hidden: { opacity: 0, y: 16 },
              show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
            }}
          >
            <Link to={href}>
              <GlassCard className="p-6 flex flex-col gap-3 hover:bg-white/[0.04] transition-colors">
                <div className="flex items-center justify-between">
                  <div className="h-9 w-9 rounded-full glass-card--subtle flex items-center justify-center text-text-secondary">
                    <Icon size={16} />
                  </div>
                  <FiArrowRight size={14} className="text-text-muted" />
                </div>
                <div>
                  <div className="font-display text-4xl tracking-tight">
                    {value}
                  </div>
                  <div className="text-xs uppercase tracking-wider text-text-muted">
                    {label}
                  </div>
                </div>
              </GlassCard>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-4">
        <GlassCard className="p-6 lg:col-span-2">
          <h2 className="font-heading font-semibold text-lg mb-4">Quick actions</h2>
          <ul className="space-y-2">
            <li>
              <Link
                to="/admin/projects"
                className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-white/5 transition-colors"
              >
                <span className="text-sm">Add a new project</span>
                <FiArrowRight size={14} className="text-text-muted" />
              </Link>
            </li>
            <li>
              <Link
                to="/admin/gallery"
                className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-white/5 transition-colors"
              >
                <span className="text-sm">Upload to gallery</span>
                <FiArrowRight size={14} className="text-text-muted" />
              </Link>
            </li>
            <li>
              <Link
                to="/admin/settings"
                className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-white/5 transition-colors"
              >
                <span className="text-sm">Update site settings</span>
                <FiArrowRight size={14} className="text-text-muted" />
              </Link>
            </li>
          </ul>
        </GlassCard>
        <GlassCard className="p-6">
          <h2 className="font-heading font-semibold text-lg mb-4">Last updated</h2>
          <p className="text-2xl font-display">
            {formatMonthYear(settings.updated_at)}
          </p>
          <p className="text-xs text-text-muted mt-1">
            Settings last touched.
          </p>
        </GlassCard>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
