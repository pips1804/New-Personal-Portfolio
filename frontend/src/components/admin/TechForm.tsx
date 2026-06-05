import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ImageUploadField } from '@/components/admin/ImageUploadField';
import type { Technology, TechCategory } from '@shared/types/tech';

export type TechInput = Omit<Technology, 'id' | 'created_at' | 'updated_at'>;

const empty: TechInput = {
  name: '',
  category: 'frontend',
  icon_url: null,
  proficiency: 3,
  order_index: 0,
};

const CATEGORIES: TechCategory[] = ['frontend', 'backend', 'database', 'devops', 'tools'];

interface Props {
  initial?: Technology | null;
  onSubmit: (input: TechInput, iconFile: File | null) => Promise<void> | void;
  onCancel: () => void;
}

export const TechForm = ({ initial, onSubmit, onCancel }: Props) => {
  const [form, setForm] = useState<TechInput>(empty);
  const [submitting, setSubmitting] = useState(false);
  const [iconFile, setIconFile] = useState<File | null>(null);

  useEffect(() => {
    if (initial) {
      const { id: _i, created_at: _c, updated_at: _u, ...rest } = initial;
      void _i; void _c; void _u;
      setForm(rest);
      setIconFile(null);
    } else {
      setForm(empty);
      setIconFile(null);
    }
  }, [initial]);

  const set = <K extends keyof TechInput>(key: K, value: TechInput[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await onSubmit(form, iconFile);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Name"
        required
        value={form.name}
        onChange={(e) => set('name', e.target.value)}
      />
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="text-xs uppercase tracking-wider text-text-muted font-medium block mb-1.5">
            Category
          </label>
          <select
            value={form.category}
            onChange={(e) => set('category', e.target.value as TechCategory)}
            className="w-full px-4 py-3 rounded-2xl bg-white/5 dark:bg-white/[0.03] border border-glass-border text-text-primary focus:outline-none focus:ring-2 focus:ring-white/30 backdrop-blur-md"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c} className="bg-bg-secondary text-text-primary">
                {c}
              </option>
            ))}
          </select>
        </div>
        <Input
          label="Proficiency (1–5)"
          type="number"
          min={1}
          max={5}
          value={form.proficiency}
          onChange={(e) =>
            set('proficiency', Math.max(1, Math.min(5, Number(e.target.value))) as 1 | 2 | 3 | 4 | 5)
          }
        />
      </div>
      <ImageUploadField
        label="Tech icon"
        value={form.icon_url}
        onFileChange={setIconFile}
        onClear={() => set('icon_url', null)}
        hint="Square icon works best. Saved when you submit the form."
      />
      <Input
        label="Order index"
        type="number"
        value={form.order_index}
        onChange={(e) => set('order_index', Number(e.target.value))}
      />
      <div className="flex justify-end gap-2 pt-4">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" isLoading={submitting}>
          Save
        </Button>
      </div>
    </form>
  );
};
