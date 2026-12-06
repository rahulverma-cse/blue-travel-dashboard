import React, { useMemo, useState } from 'react';
import KpiGrid from './components/KpiGrid.jsx';
import Sidebar from './components/Sidebar.jsx';
import TopBar from './components/TopBar.jsx';
import TransactionsSection from './components/TransactionsSection.jsx';
import { useBookings } from './hooks/useBookings.js';
import {
  filterAndSortBookings,
  summarizeBookings,
} from './utils/bookings.js';
import styles from './App.module.css';

export default function App() {
  const { bookings, status, error, retry } = useBookings();
  const [activeSection, setActiveSection] = useState('overview');
  const [menuOpen, setMenuOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState('desc');

  const isLoading = status === 'loading';
  const isError = status === 'error';

  const summary = useMemo(() => summarizeBookings(bookings), [bookings]);

  const visibleRows = useMemo(
    () => filterAndSortBookings(bookings, statusFilter, sortOrder),
    [bookings, statusFilter, sortOrder]
  );

  return (
    <div className={styles.layout}>
      <a href="#main-content" className={styles.skipLink}>
        Skip to main content
      </a>

      <Sidebar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
      />

      <div className={styles.mainColumn}>
        <TopBar
          activeSection={activeSection}
          onSelectSection={setActiveSection}
          menuOpen={menuOpen}
          onToggleMenu={() => setMenuOpen((prev) => !prev)}
          onCloseMenu={() => setMenuOpen(false)}
        />

        <main id="main-content" className={styles.content}>
          <section
            id="overview"
            className={styles.overviewSection}
            aria-labelledby="overview-heading"
          >
            <div className={styles.pageHeader}>
              <h1 id="overview-heading" className={styles.pageTitle}>
                Booking overview
              </h1>
              <p className={styles.pageSubtitle}>
                November 2026 • All booking records
              </p>
            </div>

            <KpiGrid
              summary={summary}
              isLoading={isLoading}
              isError={isError}
            />
          </section>

          <TransactionsSection
            rows={visibleRows}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
            sortOrder={sortOrder}
            onSortChange={setSortOrder}
            onResetFilter={() => setStatusFilter('All')}
            isLoading={isLoading}
            isError={isError}
            error={error}
            onRetry={retry}
          />
        </main>
      </div>
    </div>
  );
}
