import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { useContentStore } from '@/store/contentStore';
import { settingsService } from '@/services/settingsService';
import { FileUploadField } from '@/components/admin/FileUploadField';
import type { SiteSettings } from '@shared/types/settings';

const AdminSettings = () => {
  const settings = useContentStore((s) => s.settings);
  const setSettings = useContentStore((s) => s.setSettings);
  const [form, setForm] = useState<SiteSettings>(settings);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  useEffect(() => {
    settingsService
      .get()
      .then((data) => {
        if (data) {
          setSettings(data);
          setForm(data);
        }
      })
      .catch(() => undefined);
  }, [setSettings]);

  const set = <K extends keyof SiteSettings>(key: K, value: SiteSettings[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const onSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const saved = await settingsService.update(form);
      setSettings(saved);
      toast.success('Settings saved');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout title="Site Settings" description="Update the global content of your portfolio.">
      <form onSubmit={onSave} className="min-w-0 w-full">
        <div className="grid lg:grid-cols-2 gap-4 min-w-0">
          <GlassCard className="p-4 sm:p-6 space-y-4 min-w-0">
            <h2 className="font-heading font-semibold text-lg">Identity</h2>
            <Input
              label="Full name"
              value={form.full_name ?? ''}
              onChange={(e) => set('full_name', e.target.value)}
            />
            <Input
              label="Title / headline (hero typewriter)"
              value={form.title ?? ''}
              onChange={(e) => set('title', e.target.value)}
              placeholder="Full-stack engineer | Interface craftsman | Product-minded builder"
            />
            <p className="text-xs text-text-muted -mt-2">
              Shown under your name on the homepage. Separate rotating lines with{' '}
              <span className="font-mono">|</span> (pipe).
            </p>
            <Textarea
              label="Short bio (hero section)"
              value={form.bio_short ?? ''}
              onChange={(e) => set('bio_short', e.target.value)}
              rows={3}
            />
            <Textarea
              label="Long bio (about section)"
              value={form.bio_long ?? ''}
              onChange={(e) => set('bio_long', e.target.value)}
              rows={5}
            />
            <FileUploadField
              label="Profile image"
              value={form.profile_image}
              onChange={(url) => set('profile_image', url)}
              uploadFn={settingsService.uploadAvatar}
              variant="image"
              hint="PNG, JPG or WebP — square works best."
            />
            <FileUploadField
              label="Resume (PDF)"
              value={form.resume_url}
              onChange={(url) => set('resume_url', url)}
              uploadFn={settingsService.uploadResume}
              variant="document"
              accept="application/pdf"
              hint="PDF, max ~10MB."
            />
          </GlassCard>

          <GlassCard className="p-4 sm:p-6 space-y-4 min-w-0">
            <h2 className="font-heading font-semibold text-lg">Contact & social</h2>
            <Input
              label="Email"
              type="email"
              value={form.email ?? ''}
              onChange={(e) => set('email', e.target.value)}
            />
            <Input
              label="GitHub"
              type="url"
              value={form.github_url ?? ''}
              onChange={(e) => set('github_url', e.target.value)}
            />
            <Input
              label="LinkedIn"
              type="url"
              value={form.linkedin_url ?? ''}
              onChange={(e) => set('linkedin_url', e.target.value)}
            />
            <Input
              label="Instagram"
              type="url"
              value={form.instagram_url ?? ''}
              onChange={(e) => set('instagram_url', e.target.value)}
            />
            <Input
              label="Twitter / X"
              type="url"
              value={form.twitter_url ?? ''}
              onChange={(e) => set('twitter_url', e.target.value)}
            />
          </GlassCard>
        </div>

        <div className="flex justify-end mt-6">
          <Button type="submit" isLoading={saving}>
            Save settings
          </Button>
        </div>
      </form>
    </AdminLayout>
  );
};

export default AdminSettings;
