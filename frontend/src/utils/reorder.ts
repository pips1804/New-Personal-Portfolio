export const sortByOrderIndex = <T extends { order_index: number }>(items: T[]): T[] =>
  [...items].sort((a, b) => a.order_index - b.order_index);

export const reorderItems = <T extends { id: string; order_index: number }>(
  items: T[],
  ids: string[]
): T[] => {
  const byId = new Map(items.map((item) => [item.id, item]));
  return ids.map((id, order_index) => ({ ...byId.get(id)!, order_index }));
};
