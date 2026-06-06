import { useMemo, useState, type CSSProperties, type ReactNode } from 'react';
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
  verticalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { FiMove, FiSearch } from 'react-icons/fi';
import { GlassCard } from '@/components/ui/GlassCard';
import { Spinner } from '@/components/ui/Spinner';
import { cn } from '@/utils/cn';

export interface Column<T> {
  key: string;
  header: string;
  render: (row: T) => ReactNode;
  className?: string;
}

interface Props<T> {
  data: T[];
  columns: Column<T>[];
  searchKeys?: (keyof T)[];
  isLoading?: boolean;
  emptyMessage?: string;
  actions?: ReactNode;
  rowKey: (row: T) => string;
  sortable?: boolean;
  onReorder?: (ids: string[]) => void | Promise<void>;
}

function PlainRow<T>({
  row,
  columns,
  sortable,
  sortDisabled,
}: {
  row: T;
  columns: Column<T>[];
  sortable: boolean;
  sortDisabled: boolean;
}) {
  return (
    <tr className="border-t border-glass-border hover:bg-white/[0.03] transition-colors">
      {sortable && (
        <td className="py-3 px-2 w-10 align-middle">
          <span
            className={cn(
              'h-8 w-8 rounded-full inline-flex items-center justify-center text-text-muted',
              sortDisabled ? 'opacity-30' : 'opacity-30'
            )}
            aria-hidden
          >
            <FiMove size={14} />
          </span>
        </td>
      )}
      {columns.map((col) => (
        <td key={col.key} className={cn('py-3 px-2 align-middle', col.className)}>
          {col.render(row)}
        </td>
      ))}
    </tr>
  );
}

function SortableRow<T>({
  row,
  rowKey,
  columns,
  sortable,
  sortDisabled,
}: {
  row: T;
  rowKey: (row: T) => string;
  columns: Column<T>[];
  sortable: boolean;
  sortDisabled: boolean;
}) {
  const id = rowKey(row);
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id,
    disabled: sortDisabled,
  });

  const style: CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : undefined,
  };

  return (
    <tr
      ref={setNodeRef}
      style={style}
      className={cn(
        'border-t border-glass-border hover:bg-white/[0.03] transition-colors',
        isDragging && 'relative z-10 bg-white/[0.05]'
      )}
    >
      {sortable && (
        <td className="py-3 px-2 w-10 align-middle">
          <button
            type="button"
            aria-label="Drag to reorder"
            disabled={sortDisabled}
            className={cn(
              'h-8 w-8 rounded-full inline-flex items-center justify-center text-text-muted',
              sortDisabled
                ? 'opacity-30 cursor-not-allowed'
                : 'cursor-grab active:cursor-grabbing hover:bg-white/10 hover:text-text-secondary'
            )}
            {...attributes}
            {...listeners}
          >
            <FiMove size={14} />
          </button>
        </td>
      )}
      {columns.map((col) => (
        <td key={col.key} className={cn('py-3 px-2 align-middle', col.className)}>
          {col.render(row)}
        </td>
      ))}
    </tr>
  );
}

export function DataTable<T>({
  data,
  columns,
  searchKeys,
  isLoading,
  emptyMessage = 'Nothing yet.',
  actions,
  rowKey,
  sortable = false,
  onReorder,
}: Props<T>) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    if (!query || !searchKeys?.length) return data;
    const q = query.toLowerCase();
    return data.filter((row) =>
      searchKeys.some((k) => {
        const v = row[k];
        return typeof v === 'string' && v.toLowerCase().includes(q);
      })
    );
  }, [data, query, searchKeys]);

  const sortDisabled = Boolean(query);
  const itemIds = useMemo(() => filtered.map((row) => rowKey(row)), [filtered, rowKey]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id || !onReorder) return;

    const oldIndex = itemIds.indexOf(String(active.id));
    const newIndex = itemIds.indexOf(String(over.id));
    if (oldIndex === -1 || newIndex === -1) return;

    const nextIds = arrayMove(itemIds, oldIndex, newIndex);
    void onReorder(nextIds);
  };

  const colSpan = columns.length + (sortable ? 1 : 0);

  const tableBody = (
    <tbody>
      {isLoading ? (
        <tr>
          <td colSpan={colSpan} className="py-10 text-center">
            <Spinner size="md" />
          </td>
        </tr>
      ) : filtered.length === 0 ? (
        <tr>
          <td colSpan={colSpan} className="py-10 text-center text-text-muted">
            {emptyMessage}
          </td>
        </tr>
      ) : sortable && onReorder && !sortDisabled ? (
        <SortableContext items={itemIds} strategy={verticalListSortingStrategy}>
          {filtered.map((row) => (
            <SortableRow
              key={rowKey(row)}
              row={row}
              rowKey={rowKey}
              columns={columns}
              sortable
              sortDisabled={false}
            />
          ))}
        </SortableContext>
      ) : (
        filtered.map((row) => (
          <PlainRow
            key={rowKey(row)}
            row={row}
            columns={columns}
            sortable={sortable}
            sortDisabled={sortDisabled}
          />
        ))
      )}
    </tbody>
  );

  return (
    <GlassCard className="p-4">
      <div className="flex items-center justify-between gap-4 mb-4 flex-wrap">
        {searchKeys && searchKeys.length > 0 ? (
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <FiSearch
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search…"
              className="w-full pl-9 pr-3 py-2 rounded-full glass-card--subtle text-sm focus:outline-none focus:ring-2 focus:ring-white/30 bg-transparent border border-glass-border"
            />
          </div>
        ) : (
          <span />
        )}
        <div className="flex items-center gap-3 flex-wrap">
          {sortable && (
            <p className="text-xs text-text-muted">
              {sortDisabled ? 'Clear search to reorder' : 'Drag rows to reorder'}
            </p>
          )}
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
      </div>

      <div className="themed-scrollbar overflow-x-auto -mx-4 px-4">
        <table className="w-full min-w-[36rem] text-sm">
          <thead>
            <tr className="text-left text-text-muted text-xs uppercase tracking-wider">
              {sortable && <th className="font-medium pb-3 px-2 w-10" aria-hidden />}
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={cn('font-medium pb-3 px-2', col.className)}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          {sortable && onReorder && !sortDisabled ? (
            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
              {tableBody}
            </DndContext>
          ) : (
            tableBody
          )}
        </table>
      </div>
    </GlassCard>
  );
}
