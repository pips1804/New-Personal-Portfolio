import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import type { Experience } from '@shared/types/experience';

export type ExperienceInput = Omit<Experience, 'id' | 'created_at' | 'updated_at'>;

const empty: ExperienceInput = {
  company: '',
  role: '',
  start_date: null,
  end_date: null,
  is_current: false,
  description: '',
  achievements: [],
  tech_used: [],
  company_url: '',
  order_index: 0,
};

interface Props {
  initial?: Experience | null;
  onSubmit: (input: ExperienceInput) => Promise<void> | void;
  onCancel: () => void;
}

export const ExperienceForm = ({ initial, onSubmit, onCancel }: Props) => {
  const [form, setForm] = useState<ExperienceInput>(empty);
  const [achievementsText, setAchievementsText] = useState('');
  const [techText, setTechText] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (initial) {
      const { id: _i, created_at: _c, updated_at: _u, ...rest } = initial;
      void _i; void _c; void _u;
      setForm(rest);
      setAchievementsText(initial.achievements.join('\n'));
      setTechText(initial.tech_used.join(', '));
    } else {
      setForm(empty);
      setAchievementsText('');
      setTechText('');
    }
  }, [initial]);

  const set = <K extends keyof ExperienceInput>(key: K, value: ExperienceInput[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const payload: ExperienceInput = {
        ...form,
        start_date: form.start_date?.trim() || null,
        achievements: achievementsText
          .split('\n')
          .map((a) => a.trim())
          .filter(Boolean),
        tech_used: techText.split(',').map((t) => t.trim()).filter(Boolean),
        end_date: form.is_current ? null : form.end_date?.trim() || null,
      };
      await onSubmit(payload);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <Input
          label="Company"
          required
          value={form.company}
          onChange={(e) => set('company', e.target.value)}
        />
        <Input
          label="Role"
          required
          value={form.role}
          onChange={(e) => set('role', e.target.value)}
        />
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <Input
          label="Start date (optional)"
          type="date"
          value={form.start_date ?? ''}
          onChange={(e) => set('start_date', e.target.value || null)}
        />
        <Input
          label="End date (optional)"
          type="date"
          value={form.end_date ?? ''}
          disabled={form.is_current}
          onChange={(e) => set('end_date', e.target.value || null)}
        />
      </div>
      <label className="flex items-center gap-3 text-sm">
        <input
          type="checkbox"
          checked={form.is_current}
          onChange={(e) => set('is_current', e.target.checked)}
          className="h-4 w-4 accent-current"
        />
        <span>I currently work here</span>
      </label>
      <Textarea
        label="Description"
        value={form.description ?? ''}
        onChange={(e) => set('description', e.target.value)}
        rows={2}
      />
      <Textarea
        label="Achievements (one per line)"
        value={achievementsText}
        onChange={(e) => setAchievementsText(e.target.value)}
        rows={4}
      />
      <Input
        label="Tech used (comma separated)"
        value={techText}
        onChange={(e) => setTechText(e.target.value)}
      />
      <div className="grid sm:grid-cols-2 gap-4">
        <Input
          label="Company URL"
          type="url"
          value={form.company_url ?? ''}
          onChange={(e) => set('company_url', e.target.value || null)}
        />
        <Input
          label="Order index"
          type="number"
          value={form.order_index}
          onChange={(e) => set('order_index', Number(e.target.value))}
        />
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
