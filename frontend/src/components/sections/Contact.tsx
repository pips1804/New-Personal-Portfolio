import { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { FiSend, FiMail, FiMapPin, FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { settingsService } from '@/services/settingsService';
import { useSettings } from '@/hooks/useSettings';

interface FormState {
  name: string;
  email: string;
  message: string;
}

const initial: FormState = { name: '', email: '', message: '' };

const validate = (form: FormState) => {
  const errors: Partial<Record<keyof FormState, string>> = {};
  if (!form.name.trim()) errors.name = 'Name is required';
  if (!form.email.trim()) errors.email = 'Email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Invalid email';
  if (!form.message.trim()) errors.message = 'Message is required';
  else if (form.message.trim().length < 10) errors.message = 'Message is too short';
  return errors;
};

export const Contact = () => {
  const { data: settings } = useSettings();
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const v = validate(form);
    setErrors(v);
    if (Object.keys(v).length > 0) return;

    setSubmitting(true);
    try {
      await settingsService.sendContact(form);
      toast.success("Message sent. I'll be in touch soon.");
      setForm(initial);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong.';
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative px-4 md:px-6 py-20 border-t border-glass-border">
      <div className="mx-auto max-w-5xl space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-2"
        >
          <div className="mono-label flex items-center gap-2">
            <span>05</span>
            <span className="text-text-muted">—</span>
            <span>contact</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-text-primary">
            Let's work together
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Info & Social Channels */}
          <div className="md:col-span-5 space-y-6">
            <p className="text-sm text-text-secondary leading-relaxed font-body">
              Have a project in mind, a question, or just want to connect? Drop a line and I'll get back to you as soon as possible.
            </p>

            <div className="space-y-3 font-mono text-xs text-text-secondary pt-2">
              {settings.email && (
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-md bg-white/[0.04] border border-glass-border flex items-center justify-center shrink-0">
                    <FiMail size={14} />
                  </div>
                  <a href={`mailto:${settings.email}`} className="hover:text-text-primary transition-colors">
                    {settings.email}
                  </a>
                </div>
              )}

              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-md bg-white/[0.04] border border-glass-border flex items-center justify-center shrink-0">
                  <FiMapPin size={14} />
                </div>
                <span>Bulacan, Philippines</span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-2 pt-2 border-t border-glass-border">
              {settings.github_url && (
                <a
                  href={settings.github_url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="h-9 w-9 rounded-md bg-white/[0.04] hover:bg-white/10 border border-glass-border flex items-center justify-center text-text-muted hover:text-text-primary transition-colors"
                >
                  <FiGithub size={15} />
                </a>
              )}
              {settings.linkedin_url && (
                <a
                  href={settings.linkedin_url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="h-9 w-9 rounded-md bg-white/[0.04] hover:bg-white/10 border border-glass-border flex items-center justify-center text-text-muted hover:text-text-primary transition-colors"
                >
                  <FiLinkedin size={15} />
                </a>
              )}
              {settings.twitter_url && (
                <a
                  href={settings.twitter_url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Twitter"
                  className="h-9 w-9 rounded-md bg-white/[0.04] hover:bg-white/10 border border-glass-border flex items-center justify-center text-text-muted hover:text-text-primary transition-colors"
                >
                  <FiTwitter size={15} />
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="md:col-span-7">
            <GlassCard className="p-6 sm:p-8 hairline-border">
              <form onSubmit={onSubmit} className="space-y-4" noValidate>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input
                    label="NAME"
                    name="name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    error={errors.name}
                    placeholder="Your name"
                    autoComplete="name"
                  />
                  <Input
                    label="EMAIL"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    error={errors.email}
                    placeholder="you@example.com"
                    autoComplete="email"
                  />
                </div>
                <Textarea
                  label="MESSAGE"
                  name="message"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  error={errors.message}
                  placeholder="Tell me a little about your project…"
                  rows={4}
                />
                <div className="flex justify-end pt-2">
                  <Button
                    type="submit"
                    size="md"
                    isLoading={submitting}
                    rightIcon={<FiSend size={13} />}
                  >
                    Send message ↗
                  </Button>
                </div>
              </form>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
};
