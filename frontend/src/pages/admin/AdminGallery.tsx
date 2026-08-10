import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { GalleryUploader } from '@/components/admin/GalleryUploader';
import { AdminGalleryCard } from '@/components/admin/AdminGalleryCard';
import { SortableGalleryGrid } from '@/components/admin/SortableGalleryGrid';
import { GlassCard } from '@/components/ui/GlassCard';
import { ConfirmModal } from '@/components/ui/ConfirmModal';
import { useContentStore } from '@/store/contentStore';
import { galleryService } from '@/services/galleryService';
import { isUuid } from '@/utils/isUuid';
import { sortByOrderIndex } from '@/utils/reorder';
import { usePersistedReorder } from '@/hooks/usePersistedReorder';

const AdminGallery = () => {
  const gallery = useContentStore((s) => s.gallery);
  const setGallery = useContentStore((s) => s.setGallery);
  const addImage = useContentStore((s) => s.addGalleryImage);
  const remove = useContentStore((s) => s.removeGalleryImage);

  // Confirm Modal state
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => Promise<void> | void;
  }>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {},
  });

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

  const sortedGallery = useMemo(() => sortByOrderIndex(gallery), [gallery]);
  const handleReorder = usePersistedReorder({
    items: gallery,
    setItems: setGallery,
    persist: galleryService.reorder,
  });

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

  const requestDelete = (id: string) => {
    setConfirmModal({
      isOpen: true,
      title: 'Delete Image',
      message: 'Are you sure you want to delete this image? This action cannot be undone.',
      onConfirm: async () => {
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
      },
    });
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
          <SortableGalleryGrid
            items={sortedGallery}
            onReorder={handleReorder}
            renderItem={(img) => (
              <AdminGalleryCard image={img} onDelete={requestDelete} />
            )}
          />
        )}
      </div>

      <ConfirmModal
        isOpen={confirmModal.isOpen}
        onClose={() => setConfirmModal((prev) => ({ ...prev, isOpen: false }))}
        onConfirm={confirmModal.onConfirm}
        title={confirmModal.title}
        message={confirmModal.message}
      />
    </AdminLayout>
  );
};

export default AdminGallery;
