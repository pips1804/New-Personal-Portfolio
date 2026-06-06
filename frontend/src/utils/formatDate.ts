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

export const formatDateRange = (
  start: string | null,
  end: string | null,
  isCurrent = false
): string => {
  if (!start && !end) return '';
  if (!start && end) return formatMonthYear(end);
  if (start && isCurrent) return `${formatMonthYear(start)} → Present`;
  if (start && !end) return formatMonthYear(start);
  return `${formatMonthYear(start)} → ${formatMonthYear(end)}`;
};
