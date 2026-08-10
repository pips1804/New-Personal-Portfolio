import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { FiEdit2, FiPlus, FiTrash2 } from 'react-icons/fi';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { DataTable, type Column } from '@/components/admin/DataTable';
import { Modal } from '@/components/ui/Modal';
import { ConfirmModal } from '@/components/ui/ConfirmModal';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import {
  ExperienceForm,
  type ExperienceInput,
} from '@/components/admin/ExperienceForm';
import { useContentStore } from '@/store/contentStore';
import { experienceService } from '@/services/experienceService';
import { formatDateRange } from '@/utils/formatDate';
import { isUuid } from '@/utils/isUuid';
import { sortByOrderIndex } from '@/utils/reorder';
import { usePersistedReorder } from '@/hooks/usePersistedReorder';
import type { Experience } from '@shared/types/experience';

const AdminExperiences = () => {
  const experiences = useContentStore((s) => s.experiences);
  const setExperiences = useContentStore((s) => s.setExperiences);
  const upsert = useContentStore((s) => s.upsertExperience);
  const remove = useContentStore((s) => s.removeExperience);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Experience | null>(null);
  const [isLoading, setIsLoading] = useState(true);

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
    experienceService
      .list()
      .then((data) => {
        if (!cancelled) setExperiences(data);
      })
      .catch(() => undefined)
      .finally(() => !cancelled && setIsLoading(false));
    return () => {
      cancelled = true;
    };
  }, [setExperiences]);

  const sortedExperiences = useMemo(() => sortByOrderIndex(experiences), [experiences]);
  const handleReorder = usePersistedReorder({
    items: experiences,
    setItems: setExperiences,
    persist: experienceService.reorder,
  });

  const openCreate = () => {
    setEditing(null);
    setOpen(true);
  };

  const onSubmit = async (input: ExperienceInput) => {
    try {
      const isExisting = Boolean(editing && isUuid(editing.id));
      const payload = isExisting
        ? input
        : { ...input, order_index: experiences.length };
      const saved = isExisting
        ? await experienceService.update(editing!.id, payload)
        : await experienceService.create(payload);

      if (editing && !isUuid(editing.id)) {
        remove(editing.id);
      }

      upsert(saved);
      toast.success(isExisting ? 'Updated' : 'Created');
      setOpen(false);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Save failed');
    }
  };

  const requestDelete = (e: Experience) => {
    setConfirmModal({
      isOpen: true,
      title: 'Delete Experience',
      message: `Are you sure you want to delete "${e.role} at ${e.company}"? This action cannot be undone.`,
      onConfirm: async () => {
        if (!isUuid(e.id)) {
          remove(e.id);
          toast.success('Removed');
          return;
        }
        try {
          await experienceService.remove(e.id);
          remove(e.id);
          toast.success('Deleted');
        } catch (err) {
          toast.error(err instanceof Error ? err.message : 'Delete failed');
        }
      },
    });
  };

  const columns: Column<Experience>[] = [
    {
      key: 'role',
      header: 'Role',
      render: (e) => (
        <div className="flex flex-col">
          <span className="font-medium">{e.role}</span>
          <span className="text-xs text-text-muted">{e.company}</span>
        </div>
      ),
    },
    {
      key: 'period',
      header: 'Period',
      render: (e) => {
        const period = formatDateRange(e.start_date, e.end_date, e.is_current);
        return (
          <span className="font-mono text-xs text-text-secondary">
            {period || '—'}
          </span>
        );
      },
    },
    {
      key: 'current',
      header: 'Status',
      render: (e) =>
        e.is_current ? <Badge variant="solid">Current</Badge> : <span className="text-text-muted text-xs">Past</span>,
    },
    {
      key: 'actions',
      header: '',
      className: 'text-right',
      render: (e) => (
        <div className="flex justify-end gap-1">
          <button
            type="button"
            onClick={() => {
              setEditing(e);
              setOpen(true);
            }}
            aria-label="Edit"
            className="h-8 w-8 rounded-full hover:bg-white/10 inline-flex items-center justify-center text-text-secondary"
          >
            <FiEdit2 size={14} />
          </button>
          <button
            type="button"
            onClick={() => requestDelete(e)}
            aria-label="Delete"
            className="h-8 w-8 rounded-full hover:bg-red-500/15 inline-flex items-center justify-center text-text-secondary hover:text-red-400"
          >
            <FiTrash2 size={14} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <AdminLayout title="Experience" description="Manage your work history timeline.">
      <DataTable
        data={sortedExperiences}
        columns={columns}
        isLoading={isLoading && experiences.length === 0}
        rowKey={(e) => e.id}
        searchKeys={['company', 'role']}
        sortable
        onReorder={handleReorder}
        actions={
          <Button leftIcon={<FiPlus size={14} />} onClick={openCreate}>
            New experience
          </Button>
        }
      />
      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        title={editing ? 'Edit experience' : 'New experience'}
        size="lg"
      >
        <ExperienceForm
          initial={editing}
          onSubmit={onSubmit}
          onCancel={() => setOpen(false)}
        />
      </Modal>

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

export default AdminExperiences;
