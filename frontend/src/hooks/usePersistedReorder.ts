import { useCallback } from 'react';
import toast from 'react-hot-toast';
import { isUuid } from '@/utils/isUuid';
import { reorderItems } from '@/utils/reorder';

type OrderedItem = { id: string; order_index: number };

export function usePersistedReorder<T extends OrderedItem>({
  items,
  setItems,
  persist,
}: {
  items: T[];
  setItems: (items: T[]) => void;
  persist: (ids: string[]) => Promise<unknown>;
}) {
  return useCallback(
    async (ids: string[]) => {
      const previous = items;
      setItems(reorderItems(items, ids));

      if (!ids.every(isUuid)) return;

      try {
        await persist(ids);
        toast.success('Order saved');
      } catch (err) {
        setItems(previous);
        toast.error(err instanceof Error ? err.message : 'Failed to save order');
      }
    },
    [items, persist, setItems]
  );
}
