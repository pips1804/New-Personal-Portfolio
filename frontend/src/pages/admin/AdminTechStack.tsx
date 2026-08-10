import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { FiEdit2, FiPlus, FiTrash2, FiStar, FiList, FiMove, FiSearch } from 'react-icons/fi';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { Modal } from '@/components/ui/Modal';
import { ConfirmModal } from '@/components/ui/ConfirmModal';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { GlassCard } from '@/components/ui/GlassCard';
import { Spinner } from '@/components/ui/Spinner';
import { TechForm, type TechInput } from '@/components/admin/TechForm';
import { useContentStore } from '@/store/contentStore';
import { techService } from '@/services/techService';
import type { Technology } from '@shared/types/tech';

const AdminTechStack = () => {
  const techs = useContentStore((s) => s.technologies);
  const categories = useContentStore((s) => s.techCategories);
  const setTechs = useContentStore((s) => s.setTechnologies);
  const upsert = useContentStore((s) => s.upsertTechnology);
  const remove = useContentStore((s) => s.removeTechnology);
  const toggleFeatured = useContentStore((s) => s.toggleTechFeatured);
  const addCategory = useContentStore((s) => s.addTechCategory);
  const removeCategory = useContentStore((s) => s.removeTechCategory);

  const [open, setOpen] = useState(false);
  const [manageOpen, setManageOpen] = useState(false);
  const [editing, setEditing] = useState<Technology | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [newCatName, setNewCatName] = useState('');
  const [addingCat, setAddingCat] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [draggedTechId, setDraggedTechId] = useState<string | null>(null);
  const [dragOverCategory, setDragOverCategory] = useState<string | null>(null);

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
    techService
      .list()
      .then((data) => {
        if (!cancelled && Array.isArray(data) && data.length > 0) {
          setTechs(data);
        }
      })
      .catch(() => undefined)
      .finally(() => !cancelled && setIsLoading(false));
    return () => {
      cancelled = true;
    };
  }, [setTechs]);

  const openCreate = (category?: string) => {
    setEditing(category ? ({ category } as Technology) : null);
    setOpen(true);
  };

  const openEdit = (t: Technology) => {
    setEditing(t);
    setOpen(true);
  };

  const onSubmit = async (input: TechInput) => {
    const isExisting = Boolean(editing?.id);
    const now = new Date().toISOString();
    const targetId = isExisting ? editing!.id : `t_${Date.now()}`;
    const payload: Technology = {
      id: targetId,
      name: input.name,
      category: input.category,
      icon_url: input.icon_url || null,
      is_featured: Boolean(input.is_featured),
      order_index: input.order_index ?? techs.length,
      created_at: editing?.created_at || now,
      updated_at: now,
    };

    // 1. Immediately save to local store & localStorage
    upsert(payload);
    toast.success(isExisting ? 'Updated' : 'Created');
    setOpen(false);

    // 2. Sync backend in background
    try {
      if (isExisting) {
        await techService.update(targetId, input);
      } else {
        const saved = await techService.create(input);
        if (saved?.id && saved.id !== targetId) {
          remove(targetId);
          upsert(saved);
        }
      }
    } catch {
      // Backend error won't revert local user edit
    }
  };

  const requestDelete = (t: Technology) => {
    setConfirmModal({
      isOpen: true,
      title: 'Delete Technology',
      message: `Are you sure you want to delete "${t.name}"? This action cannot be undone.`,
      onConfirm: async () => {
        remove(t.id);
        toast.success('Deleted');
        try {
          await techService.remove(t.id);
        } catch {
          // Fallback handled by store
        }
      },
    });
  };

  const requestRemoveCategory = (cat: string) => {
    setConfirmModal({
      isOpen: true,
      title: 'Remove Category',
      message: `Are you sure you want to remove category "${cat}"? Any technology items inside this column will be reassigned.`,
      onConfirm: async () => {
        const remainingCats = categories.filter((c) => c.toLowerCase() !== cat.toLowerCase());
        const fallbackCat = remainingCats[0] || 'general';
        const affectedTechs = techs.filter((t) => t.category.toLowerCase() === cat.toLowerCase());

        removeCategory(cat);
        toast.success(`Category "${cat}" removed`);

        for (const t of affectedTechs) {
          try {
            await techService.update(t.id, { category: fallbackCat });
          } catch {
            // Ignore single item errors
          }
        }
      },
    });
  };

  const handleToggleStar = async (t: Technology, e?: React.MouseEvent) => {
    e?.stopPropagation();
    const nextVal = !t.is_featured;
    toggleFeatured(t.id);
    toast.success(nextVal ? 'Marked as priority feature ★' : 'Removed from priority');

    try {
      await techService.update(t.id, { is_featured: nextVal });
    } catch {
      // Fallback handled by store
    }
  };

  const handleDrop = async (targetCategory: string) => {
    if (!draggedTechId) return;
    const techItem = techs.find((t) => t.id === draggedTechId);
    if (!techItem) {
      setDragOverCategory(null);
      setDraggedTechId(null);
      return;
    }

    if (techItem.category.toLowerCase() === targetCategory.toLowerCase()) {
      setDragOverCategory(null);
      setDraggedTechId(null);
      return;
    }

    const updated = { ...techItem, category: targetCategory, updated_at: new Date().toISOString() };
    upsert(updated);
    toast.success(`Moved "${techItem.name}" to ${targetCategory}`);
    setDragOverCategory(null);
    setDraggedTechId(null);

    try {
      await techService.update(techItem.id, { category: targetCategory });
    } catch {
      // Fallback handled by store
    }
  };

  const handleAddCategorySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    addCategory(newCatName);
    toast.success(`Added category "${newCatName.trim()}"`);
    setNewCatName('');
    setAddingCat(false);
  };

  const filteredTechs = techs.filter((t) =>
    t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AdminLayout
      title="Tech Stack"
      description="Manage every technology stack item shown on your site."
    >
      {/* Top Header Actions Bar */}
      <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
        <div className="flex items-center gap-2">
          <Badge variant="outline">{techs.length} Total Stack Items</Badge>
          <Button
            variant="ghost"
            leftIcon={<FiList size={14} />}
            onClick={() => setManageOpen(true)}
          >
            Manage All Stacks
          </Button>
        </div>

        <div className="flex items-center gap-2">
          {!addingCat ? (
            <Button variant="ghost" onClick={() => setAddingCat(true)}>
              + Add Category Column
            </Button>
          ) : (
            <form onSubmit={handleAddCategorySubmit} className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Category name"
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                autoFocus
                className="px-3 py-1.5 text-xs rounded-xl bg-white/5 border border-glass-border text-text-primary focus:outline-none"
              />
              <Button type="submit" size="sm">Save</Button>
              <Button type="button" variant="ghost" size="sm" onClick={() => setAddingCat(false)}>Cancel</Button>
            </form>
          )}

          <Button leftIcon={<FiPlus size={14} />} onClick={() => openCreate()}>
            New Technology
          </Button>
        </div>
      </div>

      {/* Clean Kanban Board View */}
      {isLoading && techs.length === 0 ? (
        <div className="flex justify-center py-20">
          <Spinner size="lg" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5 gap-5 items-start overflow-x-auto pb-6">
          {categories.map((cat) => {
            const catTechs = techs
              .filter((t) => t.category.toLowerCase() === cat.toLowerCase())
              .sort((a, b) => (b.is_featured ? 1 : 0) - (a.is_featured ? 1 : 0));
            const isTarget = dragOverCategory?.toLowerCase() === cat.toLowerCase();

            return (
              <div
                key={cat}
                onDragOver={(e) => e.preventDefault()}
                onDragEnter={(e) => {
                  e.preventDefault();
                  setDragOverCategory(cat);
                }}
                onDragLeave={(e) => {
                  e.preventDefault();
                  if (e.currentTarget === e.target) {
                    setDragOverCategory(null);
                  }
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  handleDrop(cat);
                }}
                className={`glass-card p-4 rounded-2xl hairline-border flex flex-col justify-between min-h-[350px] transition-all duration-200 ${
                  isTarget
                    ? 'border-white/40 bg-white/10 ring-2 ring-white/20'
                    : 'bg-white/[0.02] dark:bg-black/40'
                }`}
              >
                {/* Category Column Header */}
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-glass-border">
                  <div className="flex items-center gap-2">
                    <h3 className="font-mono text-xs uppercase font-bold tracking-wider text-text-primary">
                      {cat}
                    </h3>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/10 text-text-secondary">
                      {catTechs.length}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => openCreate(cat)}
                      title={`Add tech to ${cat}`}
                      className="h-6 w-6 rounded-md hover:bg-white/10 inline-flex items-center justify-center text-text-muted hover:text-text-primary transition-colors"
                    >
                      <FiPlus size={13} />
                    </button>
                    {categories.length > 1 && (
                      <button
                        type="button"
                        onClick={() => requestRemoveCategory(cat)}
                        title={`Delete ${cat} column`}
                        className="h-6 w-6 rounded-md hover:bg-red-500/15 inline-flex items-center justify-center text-text-muted hover:text-red-400 transition-colors"
                      >
                        <FiTrash2 size={12} />
                      </button>
                    )}
                  </div>
                </div>

                {/* Ultra-Clean Compact Stack Cards Drop Zone */}
                <div className="space-y-2 flex-1 overflow-y-auto max-h-[600px] pr-1">
                  {catTechs.length === 0 ? (
                    <div className="p-8 text-center text-text-muted font-mono text-[10px] uppercase border border-dashed border-glass-border rounded-xl">
                      Drop stack cards here
                    </div>
                  ) : (
                    catTechs.map((t) => (
                      <div
                        key={t.id}
                        draggable
                        onDragStart={(e) => {
                          e.dataTransfer.setData('text/plain', t.id);
                          setDraggedTechId(t.id);
                        }}
                        onDragEnd={() => {
                          setDraggedTechId(null);
                          setDragOverCategory(null);
                        }}
                        onClick={() => openEdit(t)}
                        className="cursor-grab active:cursor-grabbing"
                      >
                        <GlassCard
                          className={`p-2.5 hairline-border flex items-center justify-between gap-2 bg-white/5 dark:bg-black/60 hover:bg-white/10 hover:border-text-muted transition-all group ${
                            draggedTechId === t.id ? 'opacity-40 border-white/30' : ''
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <FiMove size={12} className="text-text-muted opacity-40 group-hover:opacity-100 shrink-0" />
                            <span className="font-heading font-medium text-xs sm:text-sm text-text-primary truncate">
                              {t.name}
                            </span>
                          </div>

                          {/* Star / Priority Toggle Button */}
                          <button
                            type="button"
                            onClick={(e) => handleToggleStar(t, e)}
                            title={t.is_featured ? 'Priority Feature (Starred)' : 'Mark as Priority Feature'}
                            className="p-1 text-text-muted hover:text-text-primary transition-all cursor-pointer"
                          >
                            <FiStar className={t.is_featured ? 'fill-white text-white' : ''} size={14} />
                          </button>
                        </GlassCard>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Manage All Stacks Modal */}
      <Modal
        isOpen={manageOpen}
        onClose={() => setManageOpen(false)}
        title="Manage All Tech Stacks"
      >
        <div className="space-y-4">
          <div className="relative">
            <FiSearch size={14} className="absolute left-3.5 top-3.5 text-text-muted" />
            <input
              type="text"
              placeholder="Search stack name or category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 text-xs rounded-xl bg-white/5 border border-glass-border text-text-primary focus:outline-none focus:ring-1 focus:ring-white/20"
            />
          </div>

          <div className="max-h-[50vh] overflow-y-auto space-y-2 pr-1">
            {filteredTechs.length === 0 ? (
              <p className="text-center py-6 font-mono text-xs text-text-muted">
                No matching stack items found.
              </p>
            ) : (
              filteredTechs.map((t) => (
                <div
                  key={t.id}
                  className="flex items-center justify-between p-3 rounded-xl border border-glass-border bg-white/5 hover:bg-white/10 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={(e) => handleToggleStar(t, e)}
                      title={t.is_featured ? 'Priority Feature (Starred)' : 'Mark as Priority Feature'}
                      className="p-1 text-text-muted hover:text-text-primary transition-all cursor-pointer"
                    >
                      <FiStar className={t.is_featured ? 'fill-white text-white' : ''} size={15} />
                    </button>
                    <div>
                      <h4 className="font-heading font-semibold text-xs sm:text-sm text-text-primary">
                        {t.name}
                      </h4>
                      <span className="mono-label text-[9px] text-text-muted capitalize">
                        {t.category}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEditing(t);
                        setOpen(true);
                      }}
                      className="px-2.5 py-1 text-[10px] font-semibold rounded-lg bg-white/10 hover:bg-white/20 text-text-primary transition-colors flex items-center gap-1"
                    >
                      <FiEdit2 size={11} /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => requestDelete(t)}
                      className="px-2.5 py-1 text-[10px] font-semibold rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors flex items-center gap-1"
                    >
                      <FiTrash2 size={11} /> Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="flex justify-end pt-2 border-t border-glass-border">
            <Button variant="ghost" onClick={() => setManageOpen(false)}>
              Close
            </Button>
          </div>
        </div>
      </Modal>

      {/* Technology Edit / Create Modal */}
      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        title={editing?.id ? 'Edit Technology' : 'New Technology'}
      >
        <TechForm
          initial={editing}
          onSubmit={onSubmit}
          onCancel={() => setOpen(false)}
        />
      </Modal>

      {/* Reusable Custom Confirmation Modal */}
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

export default AdminTechStack;
