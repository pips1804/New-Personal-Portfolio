export const truncate = (text: string | null | undefined, max = 140): string => {
  if (!text) return '';
  if (text.length <= max) return text;
  return text.slice(0, max).trimEnd() + '…';
};

/** Shorten a filename for UI (keeps extension when possible). */
export const truncateFilename = (name: string, maxLength = 32): string => {
  if (name.length <= maxLength) return name;
  const dot = name.lastIndexOf('.');
  const ext = dot > 0 && dot < name.length - 1 ? name.slice(dot) : '';
  const base = ext ? name.slice(0, dot) : name;
  const budget = maxLength - ext.length - 3;
  if (budget < 1) return `${name.slice(0, maxLength - 3)}...`;
  return `${base.slice(0, budget)}...${ext}`;
};
