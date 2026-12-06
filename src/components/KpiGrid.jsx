import React from 'react';
import { formatInr } from '../utils/bookings.js';
import styles from './KpiGrid.module.css';

export default function KpiGrid({ summary, isLoading, isError }) {
  const placeholder = isLoading || isError ? '—' : null;

  const cards = [
    {
      label: 'Confirmed sales',
      value: placeholder ?? formatInr(summary.confirmedSales),
    },
    {
      label: 'Total bookings',
      value: placeholder ?? String(summary.totalBookings),
    },
    {
      label: 'Confirmed',
      value: placeholder ?? String(summary.confirmedCount),
    },
    {
      label: 'Pending',
      value: placeholder ?? String(summary.pendingCount),
    },
  ];

  return (
    <div className={styles.grid} aria-label="Key booking metrics">
      {cards.map((card) => (
        <article key={card.label} className={styles.card}>
          <p className={styles.label}>{card.label}</p>
          <p className={styles.value}>{card.value}</p>
        </article>
      ))}
    </div>
  );
}
