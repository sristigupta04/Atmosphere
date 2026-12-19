import { useCallback, useState } from 'react';
import { reverseGeocode } from '@/services/geo';
import { useLocationsStore } from '@/store/useLocationsStore';

type Status = 'idle' | 'locating' | 'error';

export function useGeolocation() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const setActive = useLocationsStore((s) => s.setActive);

  const locate = useCallback(() => {
    if (!('geolocation' in navigator)) {
      setStatus('error');
      setError('Geolocation is not supported by this browser.');
      return;
    }
    setStatus('locating');
    setError('');
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const place = await reverseGeocode(position.coords.latitude, position.coords.longitude);
          setActive(place);
          setStatus('idle');
        } catch {
          setStatus('error');
          setError('Could not resolve your location. Search for a city instead.');
        }
      },
      (err) => {
        setStatus('error');
        setError(
          err.code === err.PERMISSION_DENIED
            ? 'Location access was denied. Allow it in your browser or search for a city.'
            : 'Could not get your location. Search for a city instead.',
        );
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 10 * 60 * 1000 },
    );
  }, [setActive]);

  return { locate, status, error };
}
