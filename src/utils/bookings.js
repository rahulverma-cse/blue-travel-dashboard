export const STATUS_OPTIONS = ['All', 'Confirmed', 'Pending', 'Cancelled'];

export const SORT_OPTIONS = [
  { value: 'desc', label: 'Newest first' },
  { value: 'asc', label: 'Oldest first' },
];

const inrFormatter = new Intl.NumberFormat('en-US');

export function formatAmount(amount) {
  return inrFormatter.format(amount);
}

export function formatInr(amount) {
  return `INR ${inrFormatter.format(amount)}`;
}

/**
 * Compute KPI totals across all booking records (independent of active table filters).
 */
export function summarizeBookings(bookings) {
  let confirmedSales = 0;
  let confirmedCount = 0;
  let pendingCount = 0;

  for (const booking of bookings) {
    if (booking.status === 'Confirmed') {
      confirmedSales += Number(booking.amount) || 0;
      confirmedCount += 1;
    } else if (booking.status === 'Pending') {
      pendingCount += 1;
    }
  }

  return {
    confirmedSales,
    totalBookings: bookings.length,
    confirmedCount,
    pendingCount,
  };
}

/**
 * Derive filtered and sorted booking rows without mutating the source array.
 * Ties on booking date break deterministically by booking ID ascending.
 */
export function filterAndSortBookings(bookings, statusFilter, sortOrder) {
  const filtered =
    statusFilter === 'All'
      ? bookings.slice()
      : bookings.filter((booking) => booking.status === statusFilter);

  const direction = sortOrder === 'asc' ? 1 : -1;

  return filtered.sort((a, b) => {
    const dateCompare = a.date.localeCompare(b.date);
    if (dateCompare !== 0) {
      return dateCompare * direction;
    }
    return a.id.localeCompare(b.id);
  });
}
