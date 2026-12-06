import { useCallback, useEffect, useState } from 'react';

const BOOKINGS_ENDPOINT = `${import.meta.env.BASE_URL}api/bookings.json`;

/**
 * Fetches booking records from the static mock API endpoint and manages
 * loading, error, and retry state.
 */
export function useBookings() {
  const [bookings, setBookings] = useState([]);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [reloadToken, setReloadToken] = useState(0);

  const retry = useCallback(() => {
    setStatus('loading');
    setError('');
    setReloadToken((count) => count + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadBookings() {
      try {
        const response = await fetch(BOOKINGS_ENDPOINT, {
          signal: controller.signal,
          headers: { Accept: 'application/json' },
        });

        if (!response.ok) {
          throw new Error(`Unable to load booking records (HTTP ${response.status}).`);
        }

        const data = await response.json();
        if (!Array.isArray(data)) {
          throw new Error('Unexpected response format from bookings API.');
        }

        setBookings(data);
        setStatus('ready');
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }
        setBookings([]);
        setError(
          err instanceof Error && err.message
            ? err.message
            : 'Unable to load booking records. Please check your connection and try again.'
        );
        setStatus('error');
      }
    }

    loadBookings();

    return () => {
      controller.abort();
    };
  }, [reloadToken]);

  return { bookings, status, error, retry };
}
