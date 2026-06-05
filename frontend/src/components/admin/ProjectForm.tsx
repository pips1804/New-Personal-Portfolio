import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { ImageUploadField } from '@/components/admin/ImageUploadField';
import type { Project } from '@shared/types/project';

export type ProjectInput = Omit<Project, 'id' | 'created_at' | 'updated_at'>;

const empty: ProjectInput = {
  title: '',
  slug: '',
  description: '',
  long_desc: '',
  cover_image: null,
  images: [],
  live_url: '',
  github_url: '',
  tech_tags: [],
  is_featured: false,
  order_index: 0,
};

const slugify = (str: string) =>
  str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

interface Props {
  initial?: Project | null;
  onSubmit: (input: ProjectInput, coverFile: File | null) => Promise<void> | void;
  onCancel: () => void;
  submitLabel?: string;
}

export const ProjectForm = ({ initial, onSubmit, onCancel, submitLabel = 'Save' }: Props) => {
  const [form, setForm] = useState<ProjectInput>(empty);
  const [tags, setTags] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);
  const [coverFile, setCoverFile] = useState<File | null>(null);

  useEffect(() => {
    if (initial) {
      const { id: _id, created_at: _c, updated_at: _u, ...rest } = initial;
      void _id; void _c; void _u;
      setForm({ ...empty, ...rest });
      setTags(initial.tech_tags.join(', '));
      setCoverFile(null);
    } else {
      setForm(empty);
      setTags('');
      setCoverFile(null);
    }
  }, [initial]);

  const set = <K extends keyof ProjectInput>(key: K, value: ProjectInput[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const payload: ProjectInput = {
        ...form,
        slug: form.slug || slugify(form.title),
        tech_tags: tags.split(',').map((t) => t.trim()).filter(Boolean),
      };
      await onSubmit(payload, coverFile);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <Input
          label="Title"
          required
          value={form.title}
          onChange={(e) => set('title', e.target.value)}
        />
        <Input
          label="Slug"
          value={form.slug}
          onChange={(e) => set('slug', e.target.value)}
          placeholder="auto-generated from title"
        />
      </div>
      <Textarea
        label="Short description"
        value={form.description ?? ''}
        onChange={(e) => set('description', e.target.value)}
        rows={2}
      />
      <Textarea
        label="Long description"
        value={form.long_desc ?? ''}
        onChange={(e) => set('long_desc', e.target.value)}
        rows={5}
      />
      <div className="grid sm:grid-cols-2 gap-4">
        <Input
          label="Live URL"
          type="url"
          value={form.live_url ?? ''}
          onChange={(e) => set('live_url', e.target.value)}
        />
        <Input
          label="GitHub URL"
          type="url"
          value={form.github_url ?? ''}
          onChange={(e) => set('github_url', e.target.value)}
        />
      </div>
      <ImageUploadField
        label="Cover image"
        value={form.cover_image}
        onFileChange={setCoverFile}
        onClear={() => set('cover_image', null)}
        hint="Shown on project cards. Saved when you submit the form."
      />
      <Input
        label="Tech tags (comma separated)"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
        placeholder="React, TypeScript, PostgreSQL"
      />
      <div className="grid sm:grid-cols-2 gap-4">
        <Input
          label="Order index"
          type="number"
          value={form.order_index}
          onChange={(e) => set('order_index', Number(e.target.value))}
        />
        <label className="flex items-center gap-3 pt-6 text-sm">
          <input
            type="checkbox"
            checked={form.is_featured}
            onChange={(e) => set('is_featured', e.target.checked)}
            className="h-4 w-4 rounded accent-current"
          />
          <span>Mark as featured</span>
        </label>
      </div>
      <div className="flex justify-end gap-2 pt-4">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" isLoading={submitting}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
};
