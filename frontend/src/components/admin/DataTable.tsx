import { useMemo, useState, type ReactNode } from 'react';
import { FiSearch } from 'react-icons/fi';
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
}

export function DataTable<T>({
  data,
  columns,
  searchKeys,
  isLoading,
  emptyMessage = 'Nothing yet.',
  actions,
  rowKey,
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
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>

      <div className="themed-scrollbar overflow-x-auto -mx-4 px-4">
        <table className="w-full min-w-[36rem] text-sm">
          <thead>
            <tr className="text-left text-text-muted text-xs uppercase tracking-wider">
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
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={columns.length} className="py-10 text-center">
                  <Spinner size="md" />
                </td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="py-10 text-center text-text-muted">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              filtered.map((row) => (
                <tr
                  key={rowKey(row)}
                  className="border-t border-glass-border hover:bg-white/[0.03] transition-colors"
                >
                  {columns.map((col) => (
                    <td key={col.key} className={cn('py-3 px-2 align-middle', col.className)}>
                      {col.render(row)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </GlassCard>
  );
}
