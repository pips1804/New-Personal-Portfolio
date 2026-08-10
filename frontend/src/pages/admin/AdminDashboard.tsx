import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiFolder,
  FiCpu,
  FiBriefcase,
  FiImage,
  FiArrowUpRight,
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
    { num: '01', label: 'Projects', value: projects.length, icon: FiFolder, href: '/admin/projects' },
    { num: '02', label: 'Technologies', value: technologies.length, icon: FiCpu, href: '/admin/tech' },
    { num: '03', label: 'Experiences', value: experiences.length, icon: FiBriefcase, href: '/admin/experiences' },
    { num: '04', label: 'Gallery items', value: gallery.length, icon: FiImage, href: '/admin/gallery' },
  ];

  return (
    <AdminLayout title="Overview" description="At-a-glance status of your portfolio content.">
      {/* 4 Stat Cards in Bryl-Minimal Grid */}
      <motion.div
        initial="hidden"
        animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05 } } }}
        className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6"
      >
        {stats.map(({ num, label, value, icon: Icon, href }) => (
          <motion.div
            key={label}
            variants={{
              hidden: { opacity: 0, y: 12 },
              show: { opacity: 1, y: 0, transition: { duration: 0.35 } },
            }}
          >
            <Link to={href} className="group block">
              <GlassCard className="p-5 flex flex-col justify-between h-full hairline-border bg-white/[0.02] hover:bg-white/[0.05] transition-all">
                <div className="flex items-center justify-between mb-4">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-text-muted flex items-center gap-1.5">
                    <span>{num}</span>
                    <span>—</span>
                    <span>{label}</span>
                  </div>
                  <div className="h-7 w-7 rounded-lg border border-glass-border flex items-center justify-center text-text-muted group-hover:text-text-primary group-hover:border-white/20 transition-all">
                    <Icon size={14} />
                  </div>
                </div>

                <div className="flex items-baseline justify-between pt-2 border-t border-glass-border/50">
                  <div className="font-mono text-3xl sm:text-4xl font-bold tracking-tight text-text-primary">
                    {value}
                  </div>
                  <FiArrowUpRight size={16} className="text-text-muted group-hover:text-text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </GlassCard>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      {/* 2-Column Split: Quick Actions & System Status */}
      <div className="grid lg:grid-cols-3 gap-4">
        {/* Quick Actions Card */}
        <GlassCard className="p-6 lg:col-span-2 hairline-border bg-white/[0.02]">
          <div className="font-mono text-[10px] uppercase tracking-widest text-text-muted mb-4">
            05 — QUICK ACTIONS
          </div>

          <div className="space-y-2">
            {[
              { label: 'Add a new project', href: '/admin/projects' },
              { label: 'Upload to gallery', href: '/admin/gallery' },
              { label: 'Update site settings', href: '/admin/settings' },
            ].map(({ label, href }) => (
              <Link
                key={label}
                to={href}
                className="group flex items-center justify-between px-4 py-3 rounded-xl border border-glass-border bg-white/5 hover:bg-white/10 transition-all"
              >
                <span className="font-body text-xs sm:text-sm font-medium text-text-primary">
                  {label}
                </span>
                <span className="font-mono text-xs text-text-muted group-hover:text-text-primary transition-colors flex items-center gap-1">
                  Manage <FiArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </GlassCard>

        {/* System Status & Last Touched */}
        <GlassCard className="p-6 hairline-border bg-white/[0.02] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
                06 — SYSTEM STATUS
              </div>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
            </div>

            <p className="font-mono text-2xl font-bold tracking-tight text-text-primary mt-2">
              {formatMonthYear(settings.updated_at)}
            </p>
            <p className="text-xs text-text-muted mt-1 font-mono">
              Site configuration active
            </p>
          </div>

          <div className="pt-4 border-t border-glass-border/50 text-[11px] font-mono text-text-muted">
            Status: <span className="text-text-primary font-semibold">Online & Synchronized</span>
          </div>
        </GlassCard>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
