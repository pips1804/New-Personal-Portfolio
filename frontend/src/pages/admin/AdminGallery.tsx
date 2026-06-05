import { useEffect } from 'react';
import toast from 'react-hot-toast';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { GalleryUploader } from '@/components/admin/GalleryUploader';
import { AdminGalleryCard } from '@/components/admin/AdminGalleryCard';
import { GlassCard } from '@/components/ui/GlassCard';
import { useContentStore } from '@/store/contentStore';
import { galleryService } from '@/services/galleryService';
import { isUuid } from '@/utils/isUuid';

const AdminGallery = () => {
  const gallery = useContentStore((s) => s.gallery);
  const setGallery = useContentStore((s) => s.setGallery);
  const addImage = useContentStore((s) => s.addGalleryImage);
  const remove = useContentStore((s) => s.removeGalleryImage);

  useEffect(() => {
    let cancelled = false;
    galleryService
      .list()
      .then((data) => {
        if (!cancelled) setGallery(data);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [setGallery]);

  const handleUpload = async (files: File[]) => {
    try {
      const uploaded = await galleryService.upload(files);
      uploaded.forEach(addImage);
      toast.success(
        `Added ${uploaded.length} image${uploaded.length === 1 ? '' : 's'}. Add hover labels below.`
      );
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Upload failed');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this image?')) return;
    if (!isUuid(id)) {
      remove(id);
      toast.success('Deleted');
      return;
    }
    try {
      await galleryService.remove(id);
      remove(id);
      toast.success('Deleted');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Delete failed');
    }
  };

  return (
    <AdminLayout
      title="Gallery"
      description="Upload photos and set the label shown on hover."
    >
      <div className="space-y-6">
        <GalleryUploader onFiles={handleUpload} />
        <p className="text-sm text-text-muted -mt-2">
          After upload, set a{' '}
          <span className="font-medium text-text-secondary">hover label</span>{' '}
          for each image — it appears when visitors hover on the homepage and gallery page.
        </p>

        {gallery.length === 0 ? (
          <GlassCard className="p-10 text-center text-text-muted">
            Nothing here yet. Drop some images above to get started.
          </GlassCard>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {gallery.map((img) => (
              <AdminGalleryCard key={img.id} image={img} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminGallery;
