import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { FiEdit2, FiPlus, FiStar, FiTrash2 } from 'react-icons/fi';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { DataTable, type Column } from '@/components/admin/DataTable';
import { Modal } from '@/components/ui/Modal';
import { ConfirmModal } from '@/components/ui/ConfirmModal';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ProjectForm, type ProjectInput } from '@/components/admin/ProjectForm';
import { useContentStore } from '@/store/contentStore';
import { projectService } from '@/services/projectService';
import { isUuid } from '@/utils/isUuid';
import { sortByOrderIndex } from '@/utils/reorder';
import { usePersistedReorder } from '@/hooks/usePersistedReorder';
import type { Project } from '@shared/types/project';

const AdminProjects = () => {
  const projects = useContentStore((s) => s.projects);
  const setProjects = useContentStore((s) => s.setProjects);
  const upsert = useContentStore((s) => s.upsertProject);
  const remove = useContentStore((s) => s.removeProject);

  const [isOpen, setIsOpen] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    projectService
      .list()
      .then((data) => {
        if (!cancelled) setProjects(data);
      })
      .catch(() => {
        /* fall back to existing mock seed */
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [setProjects]);

  const sortedProjects = useMemo(() => sortByOrderIndex(projects), [projects]);
  const handleReorder = usePersistedReorder({
    items: projects,
    setItems: setProjects,
    persist: projectService.reorder,
  });

  const openCreate = () => {
    setEditing(null);
    setIsOpen(true);
  };

  const openEdit = (project: Project) => {
    setEditing(project);
    setIsOpen(true);
  };

  const handleSubmit = async (input: ProjectInput, coverFile: File | null) => {
    try {
      const isExisting = Boolean(editing && isUuid(editing.id));
      const payload = isExisting
        ? input
        : { ...input, order_index: projects.length };
      let saved = isExisting
        ? await projectService.update(editing!.id, payload)
        : await projectService.create(payload);

      if (editing && !isUuid(editing.id)) {
        remove(editing.id);
      }

      if (coverFile) {
        saved = await projectService.uploadCover(saved.id, coverFile);
      }
      upsert(saved);
      toast.success(isExisting ? 'Project updated' : 'Project created');
      setIsOpen(false);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Save failed';
      toast.error(message);
    }
  };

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

  const requestDelete = (project: Project) => {
    setConfirmModal({
      isOpen: true,
      title: 'Delete Project',
      message: `Are you sure you want to delete "${project.title}"? This action cannot be undone.`,
      onConfirm: async () => {
        if (!isUuid(project.id)) {
          remove(project.id);
          toast.success('Project removed');
          return;
        }
        try {
          await projectService.remove(project.id);
          remove(project.id);
          toast.success('Project deleted');
        } catch (err) {
          const message = err instanceof Error ? err.message : 'Delete failed';
          toast.error(message);
        }
      },
    });
  };

  const toggleFeatured = async (project: Project) => {
    if (!isUuid(project.id)) {
      upsert({ ...project, is_featured: !project.is_featured });
      return;
    }
    try {
      const updated = await projectService.toggleFeatured(project.id);
      upsert(updated);
    } catch {
      upsert({ ...project, is_featured: !project.is_featured });
    }
  };

  const columns: Column<Project>[] = [
    {
      key: 'title',
      header: 'Title',
      render: (p) => (
        <div className="flex flex-col">
          <span className="font-medium">{p.title}</span>
          <span className="text-xs text-text-muted font-mono">{p.slug}</span>
        </div>
      ),
    },
    {
      key: 'tags',
      header: 'Tech',
      render: (p) => (
        <div className="flex flex-wrap gap-1">
          {p.tech_tags.slice(0, 3).map((t) => (
            <Badge key={t} variant="outline">{t}</Badge>
          ))}
          {p.tech_tags.length > 3 && (
            <span className="text-xs text-text-muted">+{p.tech_tags.length - 3}</span>
          )}
        </div>
      ),
    },
    {
      key: 'featured',
      header: 'Featured',
      render: (p) => (
        <button
          type="button"
          aria-label="Toggle featured"
          onClick={() => toggleFeatured(p)}
          className="text-text-secondary hover:text-text-primary"
        >
          <FiStar
            size={16}
            className={p.is_featured ? 'fill-current text-text-primary' : ''}
          />
        </button>
      ),
    },
    {
      key: 'actions',
      header: '',
      className: 'text-right',
      render: (p) => (
        <div className="flex justify-end gap-1">
          <button
            type="button"
            onClick={() => openEdit(p)}
            aria-label="Edit"
            className="h-8 w-8 rounded-full hover:bg-white/10 inline-flex items-center justify-center text-text-secondary"
          >
            <FiEdit2 size={14} />
          </button>
          <button
            type="button"
            onClick={() => requestDelete(p)}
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
    <AdminLayout title="Projects" description="Manage every project shown on your site.">
      <DataTable
        data={sortedProjects}
        columns={columns}
        isLoading={isLoading && projects.length === 0}
        rowKey={(p) => p.id}
        searchKeys={['title', 'slug', 'description']}
        sortable
        onReorder={handleReorder}
        actions={
          <Button leftIcon={<FiPlus size={14} />} onClick={openCreate}>
            New project
          </Button>
        }
      />
      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title={editing ? 'Edit project' : 'New project'}
        size="lg"
      >
        <ProjectForm
          initial={editing}
          onSubmit={handleSubmit}
          onCancel={() => setIsOpen(false)}
          submitLabel={editing ? 'Save changes' : 'Create project'}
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

export default AdminProjects;
