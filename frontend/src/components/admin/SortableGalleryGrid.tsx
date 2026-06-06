import { useMemo, type CSSProperties, type ReactNode } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  rectSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { FiMove } from 'react-icons/fi';
import { cn } from '@/utils/cn';

interface Props<T extends { id: string }> {
  items: T[];
  onReorder: (ids: string[]) => void | Promise<void>;
  renderItem: (item: T) => ReactNode;
}

function SortableItem<T extends { id: string }>({
  item,
  renderItem,
}: {
  item: T;
  renderItem: (item: T) => ReactNode;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: item.id,
  });

  const style: CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.6 : undefined,
  };

  return (
    <div ref={setNodeRef} style={style} className={cn('relative', isDragging && 'z-10')}>
      <button
        type="button"
        aria-label="Drag to reorder"
        className="absolute top-2 left-2 z-10 h-8 w-8 rounded-full bg-black/60 backdrop-blur text-white flex items-center justify-center cursor-grab active:cursor-grabbing hover:bg-black/75 transition-colors"
        {...attributes}
        {...listeners}
      >
        <FiMove size={14} />
      </button>
      {renderItem(item)}
    </div>
  );
}

export function SortableGalleryGrid<T extends { id: string }>({
  items,
  onReorder,
  renderItem,
}: Props<T>) {
  const ids = useMemo(() => items.map((item) => item.id), [items]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = ids.indexOf(String(active.id));
    const newIndex = ids.indexOf(String(over.id));
    if (oldIndex === -1 || newIndex === -1) return;

    void onReorder(arrayMove(ids, oldIndex, newIndex));
  };

  return (
    <div className="space-y-3">
      <p className="text-xs text-text-muted">Drag images to reorder how they appear on the site.</p>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={ids} strategy={rectSortingStrategy}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {items.map((item) => (
              <SortableItem key={item.id} item={item} renderItem={renderItem} />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}
