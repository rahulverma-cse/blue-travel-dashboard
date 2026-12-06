import React from 'react';
import styles from './Sidebar.module.css';

const LOGO_SRC = `${import.meta.env.BASE_URL}brand/logo.svg`;

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', href: '#overview' },
  { id: 'bookings', label: 'Bookings', href: '#bookings' },
];

export default function Sidebar({ activeSection, onSelectSection }) {
  return (
    <aside className={styles.sidebar} aria-label="Sidebar navigation">
      <div className={styles.brand}>
        <img className={styles.logo} src={LOGO_SRC} alt="Blue Travel logo" width="28" height="28" />
        <span className={styles.brandName}>BLUE TRAVEL</span>
      </div>

      <nav className={styles.nav} aria-label="Primary">
        <ul className={styles.navList}>
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => onSelectSection(item.id)}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
