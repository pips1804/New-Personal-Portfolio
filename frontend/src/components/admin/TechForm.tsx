import { useEffect, useState } from 'react';
import { FiStar } from 'react-icons/fi';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useContentStore } from '@/store/contentStore';
import type { Technology } from '@shared/types/tech';

export type TechInput = Omit<Technology, 'id' | 'created_at' | 'updated_at'>;

const empty: TechInput = {
  name: '',
  category: 'frontend',
  icon_url: null,
  is_featured: false,
  order_index: 0,
};

interface Props {
  initial?: Technology | null;
  onSubmit: (input: TechInput) => Promise<void> | void;
  onCancel: () => void;
}

export const TechForm = ({ initial, onSubmit, onCancel }: Props) => {
  const categories = useContentStore((s) => s.techCategories);
  const [form, setForm] = useState<TechInput>(empty);
  const [submitting, setSubmitting] = useState(false);
  const [customCategory, setCustomCategory] = useState('');
  const [isCustomCat, setIsCustomCat] = useState(false);

  useEffect(() => {
    if (initial) {
      const { id: _i, created_at: _c, updated_at: _u, proficiency: _p, ...rest } = initial;
      void _i; void _c; void _u; void _p;
      setForm({
        ...empty,
        ...rest,
        category: rest.category || categories[0] || 'frontend',
      });
      setIsCustomCat(false);
    } else {
      setForm({
        ...empty,
        category: categories[0] || 'frontend',
      });
      setIsCustomCat(false);
    }
  }, [initial, categories]);

  const set = <K extends keyof TechInput>(key: K, value: TechInput[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    setSubmitting(true);
    try {
      const finalCategory = isCustomCat && customCategory.trim()
        ? customCategory.trim().toLowerCase()
        : form.category || categories[0] || 'frontend';
      await onSubmit({
        name: form.name.trim(),
        category: finalCategory,
        icon_url: form.icon_url || null,
        is_featured: Boolean(form.is_featured),
        order_index: typeof form.order_index === 'number' ? form.order_index : 0,
      });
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
        placeholder="e.g. React, Next.js, PostgreSQL"
      />

      <div>
        <label className="text-xs uppercase tracking-wider text-text-muted font-medium block mb-1.5">
          Category
        </label>
        {!isCustomCat ? (
          <div className="flex gap-2">
            <select
              value={form.category}
              onChange={(e) => {
                if (e.target.value === '__new__') {
                  setIsCustomCat(true);
                } else {
                  set('category', e.target.value);
                }
              }}
              className="w-full px-4 py-3 rounded-2xl bg-white/5 dark:bg-white/[0.03] border border-glass-border text-text-primary focus:outline-none focus:ring-2 focus:ring-white/30 backdrop-blur-md"
            >
              {categories.map((c) => (
                <option key={c} value={c} className="bg-bg-secondary text-text-primary capitalize">
                  {c}
                </option>
              ))}
              <option value="__new__" className="bg-bg-secondary text-text-primary italic">
                + Create new category...
              </option>
            </select>
          </div>
        ) : (
          <div className="flex gap-2">
            <Input
              placeholder="e.g. Mobile, DevOps, Design"
              value={customCategory}
              onChange={(e) => setCustomCategory(e.target.value)}
              className="flex-1"
            />
            <Button
              type="button"
              variant="ghost"
              onClick={() => setIsCustomCat(false)}
              className="shrink-0"
            >
              Select existing
            </Button>
          </div>
        )}
      </div>

      {/* Featured / Priority Star Toggle */}
      <div className="pt-2">
        <button
          type="button"
          onClick={() => set('is_featured', !form.is_featured)}
          className="flex items-center gap-2 py-1 text-xs font-semibold transition-all cursor-pointer text-text-muted hover:text-text-primary"
        >
          <FiStar className={form.is_featured ? 'fill-white text-white' : ''} size={16} />
          <span className={form.is_featured ? 'text-white font-bold' : ''}>
            {form.is_featured ? 'Priority Feature (Starred)' : 'Mark as Priority Feature'}
          </span>
        </button>
        <p className="text-[11px] text-text-muted mt-1">
          Featured technologies appear first on your portfolio homepage.
        </p>
      </div>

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
