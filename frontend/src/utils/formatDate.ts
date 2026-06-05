const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

export const formatMonthYear = (iso: string | null | undefined): string => {
  if (!iso) return 'Present';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return `${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
};

export const formatDateRange = (start: string, end: string | null): string => {
  return `${formatMonthYear(start)} → ${formatMonthYear(end)}`;
};
