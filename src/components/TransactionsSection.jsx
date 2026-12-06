import React from 'react';
import {
  SORT_OPTIONS,
  STATUS_OPTIONS,
  formatAmount,
  formatInr,
} from '../utils/bookings.js';
import styles from './TransactionsSection.module.css';

export default function TransactionsSection({
  rows,
  statusFilter,
  onStatusChange,
  sortOrder,
  onSortChange,
  onResetFilter,
  isLoading,
  isError,
  error,
  onRetry,
}) {
  const recordWord = rows.length === 1 ? 'record' : 'records';
  const subtitle = isLoading
    ? 'Loading booking records…'
    : isError
      ? 'Unable to load booking records'
      : `${statusFilter === 'All' ? 'All bookings' : `${statusFilter} bookings`} • ${rows.length} ${recordWord}`;

  return (
    <section
      id="bookings"
      className={styles.section}
      aria-labelledby="transactions-heading"
    >
      <div className={styles.header}>
        <h2 id="transactions-heading" className={styles.title}>
          Transactions
        </h2>
        <p className={styles.subtitle}>{subtitle}</p>
      </div>

      <div className={styles.controlsBar} role="group" aria-label="Filter and sort bookings">
        <div className={styles.controlGroup}>
          <label htmlFor="status-filter" className={styles.controlLabel}>
            Status:
          </label>
          <select
            id="status-filter"
            className={styles.select}
            value={statusFilter}
            onChange={(event) => onStatusChange(event.target.value)}
            disabled={isLoading || isError}
          >
            {STATUS_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <span className={styles.divider} aria-hidden="true">
          |
        </span>

        <div className={styles.controlGroup}>
          <label htmlFor="date-sort" className={styles.controlLabel}>
            Date:
          </label>
          <select
            id="date-sort"
            className={styles.select}
            value={sortOrder}
            onChange={(event) => onSortChange(event.target.value)}
            disabled={isLoading || isError}
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {isLoading && (
        <div className={styles.stateBox} role="status" aria-live="polite">
          <p className={styles.stateTitle}>Loading booking records…</p>
          <p className={styles.stateText}>
            Fetching November 2026 operational transactions.
          </p>
        </div>
      )}

      {!isLoading && isError && (
        <div className={styles.stateBox} role="alert">
          <p className={styles.stateTitle}>Unable to load bookings</p>
          <p className={styles.stateText}>{error}</p>
          <button
            type="button"
            className={styles.actionButton}
            onClick={onRetry}
          >
            Retry
          </button>
        </div>
      )}

      {!isLoading && !isError && rows.length === 0 && (
        <div className={styles.stateBox} role="status" aria-live="polite">
          <p className={styles.stateTitle}>No bookings found</p>
          <p className={styles.stateText}>
            No booking records match the current filter criteria.
          </p>
          {statusFilter !== 'All' && (
            <button
              type="button"
              className={styles.actionButton}
              onClick={onResetFilter}
            >
              Show all bookings
            </button>
          )}
        </div>
      )}

      {!isLoading && !isError && rows.length > 0 && (
        <>
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Booking ID</th>
                  <th scope="col">Date</th>
                  <th scope="col">Destination</th>
                  <th scope="col">Guests</th>
                  <th scope="col">Amount (INR)</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((booking) => (
                  <tr key={booking.id}>
                    <td className={styles.idCell}>{booking.id}</td>
                    <td>{booking.date}</td>
                    <td>{booking.destination}</td>
                    <td>{booking.travellers}</td>
                    <td>{formatAmount(booking.amount)}</td>
                    <td>
                      <span
                        className={`${styles.statusText} ${
                          styles[`status${booking.status}`] || ''
                        }`}
                      >
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className={styles.mobileList} aria-label="Booking transactions">
            {rows.map((booking) => (
              <li key={booking.id} className={styles.mobileCard}>
                <p className={styles.mobileTitle}>
                  {booking.id} · {booking.destination}
                </p>
                <p className={styles.mobileMeta}>
                  {booking.date} | {booking.travellers}{' '}
                  {booking.travellers === 1 ? 'guest' : 'guests'}
                </p>
                <div className={styles.mobileFooter}>
                  <span className={styles.mobileAmount}>
                    {formatInr(booking.amount)}
                  </span>
                  <span
                    className={`${styles.mobileStatus} ${
                      styles[`status${booking.status}`] || ''
                    }`}
                  >
                    {booking.status}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
