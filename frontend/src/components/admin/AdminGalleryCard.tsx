import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { FiTrash2 } from 'react-icons/fi';
import { GlassCard } from '@/components/ui/GlassCard';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { galleryService } from '@/services/galleryService';
import { useContentStore } from '@/store/contentStore';
import type { GalleryImage } from '@shared/types/gallery';

interface Props {
  image: GalleryImage;
  onDelete: (id: string) => void;
}

export const AdminGalleryCard = ({ image, onDelete }: Props) => {
  const upsert = useContentStore((s) => s.upsertGalleryImage);
  const [label, setLabel] = useState(image.title ?? '');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setLabel(image.title ?? '');
  }, [image.title]);

  const onSaveLabel = async () => {
    setSaving(true);
    try {
      const saved = await galleryService.update(image.id, {
        title: label.trim() || null,
        alt_text: label.trim() || null,
      });
      upsert(saved);
      toast.success('Label saved');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <GlassCard className="overflow-hidden flex flex-col">
      <div className="relative h-44 w-full shrink-0 group/preview">
        {image.image_url ? (
          <img
            src={image.image_url}
            alt={image.alt_text ?? image.title ?? ''}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="h-full w-full flex items-center justify-center text-text-muted text-sm">
            No preview
          </div>
        )}
        <button
          type="button"
          aria-label="Delete image"
          onClick={() => onDelete(image.id)}
          className="absolute top-2 right-2 h-8 w-8 rounded-full bg-black/60 backdrop-blur text-white flex items-center justify-center hover:bg-red-500/80 transition-colors"
        >
          <FiTrash2 size={14} />
        </button>
        {label.trim() && (
          <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/80 to-transparent pointer-events-none">
            <span className="text-white text-xs font-medium line-clamp-1">{label}</span>
          </div>
        )}
      </div>
      <div className="p-3 space-y-2 flex-1 flex flex-col min-w-0">
        <Input
          label="Hover label"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder="e.g. Sunset at the bay"
        />
        <Button
          type="button"
          variant="glass"
          size="sm"
          className="w-full mt-auto"
          isLoading={saving}
          onClick={() => void onSaveLabel()}
        >
          Save label
        </Button>
      </div>
    </GlassCard>
  );
};
