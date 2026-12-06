import React, { useEffect, useRef } from 'react';
import styles from './TopBar.module.css';

const LOGO_SRC = `${import.meta.env.BASE_URL}brand/logo.svg`;

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', href: '#overview' },
  { id: 'bookings', label: 'Bookings', href: '#bookings' },
];

export default function TopBar({
  activeSection,
  onSelectSection,
  menuOpen,
  onToggleMenu,
  onCloseMenu,
}) {
  const menuButtonRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) {
      return undefined;
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onCloseMenu();
        menuButtonRef.current?.focus();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen, onCloseMenu]);

  return (
    <header className={styles.header}>
      <div className={styles.desktopBar}>
        <p className={styles.breadcrumb}>Operations / Overview</p>
        <span className={styles.roleBadge}>Admin</span>
      </div>

      <div className={styles.mobileBar}>
        <div className={styles.mobileBrand}>
          <img
            className={styles.mobileLogo}
            src={LOGO_SRC}
            alt="Blue Travel logo"
            width="28"
            height="28"
          />
          <span className={styles.mobileBrandText}>BLUE TRAVEL</span>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          className={styles.menuButton}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={onToggleMenu}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          className={styles.mobileMenu}
          aria-label="Mobile navigation"
        >
          <ul className={styles.mobileNavList}>
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`${styles.mobileNavLink} ${
                      isActive ? styles.mobileNavLinkActive : ''
                    }`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => {
                      onSelectSection(item.id);
                      onCloseMenu();
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className={styles.mobileMeta}>
            <span>Operations / Overview</span>
            <span>Admin</span>
          </div>
        </nav>
      )}
    </header>
  );
}
