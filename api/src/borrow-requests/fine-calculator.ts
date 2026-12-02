const MS_PER_DAY = 1000 * 60 * 60 * 24;

export function calculateFine(
  dueDate: Date | string,
  returnDate: Date | string,
  ratePerDay = 1,
): number {
  const due = dueDate instanceof Date ? dueDate : new Date(dueDate);
  const returned = returnDate instanceof Date ? returnDate : new Date(returnDate);

  if (Number.isNaN(due.getTime()) || Number.isNaN(returned.getTime())) {
    throw new Error('Invalid dueDate or returnDate provided to calculateFine');
  }

  if (ratePerDay < 0) {
    throw new Error('ratePerDay cannot be negative');
  }

  const diffMs = returned.getTime() - due.getTime();
  if (diffMs <= 0) {
    return 0;
  }

  const lateDays = Math.ceil(diffMs / MS_PER_DAY);
  return Number((lateDays * ratePerDay).toFixed(2));
}