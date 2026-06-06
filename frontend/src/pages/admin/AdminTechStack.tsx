import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { FiEdit2, FiPlus, FiTrash2 } from 'react-icons/fi';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { DataTable, type Column } from '@/components/admin/DataTable';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { TechForm, type TechInput } from '@/components/admin/TechForm';
import { useContentStore } from '@/store/contentStore';
import { techService } from '@/services/techService';
import { isUuid } from '@/utils/isUuid';
import { sortByOrderIndex } from '@/utils/reorder';
import { usePersistedReorder } from '@/hooks/usePersistedReorder';
import type { Technology } from '@shared/types/tech';
import { cn } from '@/utils/cn';

const AdminTechStack = () => {
  const techs = useContentStore((s) => s.technologies);
  const setTechs = useContentStore((s) => s.setTechnologies);
  const upsert = useContentStore((s) => s.upsertTechnology);
  const remove = useContentStore((s) => s.removeTechnology);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Technology | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    techService
      .list()
      .then((data) => {
        if (!cancelled) setTechs(data);
      })
      .catch(() => undefined)
      .finally(() => !cancelled && setIsLoading(false));
    return () => {
      cancelled = true;
    };
  }, [setTechs]);

  const sortedTechs = useMemo(() => sortByOrderIndex(techs), [techs]);
  const handleReorder = usePersistedReorder({
    items: techs,
    setItems: setTechs,
    persist: techService.reorder,
  });

  const openCreate = () => {
    setEditing(null);
    setOpen(true);
  };

  const onSubmit = async (input: TechInput, iconFile: File | null) => {
    try {
      const isExisting = Boolean(editing && isUuid(editing.id));
      const payload = isExisting
        ? input
        : { ...input, order_index: techs.length };
      let saved = isExisting
        ? await techService.update(editing!.id, payload)
        : await techService.create(payload);

      if (editing && !isUuid(editing.id)) {
        remove(editing.id);
      }

      if (iconFile) {
        saved = await techService.uploadIcon(saved.id, iconFile);
      }
      upsert(saved);
      toast.success(isExisting ? 'Updated' : 'Created');
      setOpen(false);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Save failed');
    }
  };

  const onDelete = async (t: Technology) => {
    if (!confirm(`Delete "${t.name}"?`)) return;
    if (!isUuid(t.id)) {
      remove(t.id);
      toast.success('Removed');
      return;
    }
    try {
      await techService.remove(t.id);
      remove(t.id);
      toast.success('Deleted');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Delete failed');
    }
  };

  const columns: Column<Technology>[] = [
    {
      key: 'name',
      header: 'Name',
      render: (t) => <span className="font-medium">{t.name}</span>,
    },
    {
      key: 'category',
      header: 'Category',
      render: (t) => <Badge variant="outline">{t.category}</Badge>,
    },
    {
      key: 'proficiency',
      header: 'Proficiency',
      render: (t) => (
        <div className="flex gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className={cn(
                'h-1.5 w-4 rounded-full',
                i < t.proficiency ? 'bg-text-primary' : 'bg-text-muted/25'
              )}
            />
          ))}
        </div>
      ),
    },
    {
      key: 'actions',
      header: '',
      className: 'text-right',
      render: (t) => (
        <div className="flex justify-end gap-1">
          <button
            type="button"
            onClick={() => {
              setEditing(t);
              setOpen(true);
            }}
            aria-label="Edit"
            className="h-8 w-8 rounded-full hover:bg-white/10 inline-flex items-center justify-center text-text-secondary"
          >
            <FiEdit2 size={14} />
          </button>
          <button
            type="button"
            onClick={() => onDelete(t)}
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
    <AdminLayout title="Tech Stack" description="Curate the technologies featured on your site.">
      <DataTable
        data={sortedTechs}
        columns={columns}
        isLoading={isLoading && techs.length === 0}
        rowKey={(t) => t.id}
        searchKeys={['name']}
        sortable
        onReorder={handleReorder}
        actions={
          <Button leftIcon={<FiPlus size={14} />} onClick={openCreate}>
            New technology
          </Button>
        }
      />
      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        title={editing ? 'Edit technology' : 'New technology'}
      >
        <TechForm
          initial={editing}
          onSubmit={onSubmit}
          onCancel={() => setOpen(false)}
        />
      </Modal>
    </AdminLayout>
  );
};

export default AdminTechStack;
