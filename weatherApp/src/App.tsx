import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from '@/routes/AppRoutes';
import { useThemeEffect } from '@/hooks/useThemeEffect';
import { useLocationsStore } from '@/store/useLocationsStore';

export default function App() {
  useThemeEffect();

  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

// Touch the store once so a persisted active place is available on first paint.
void useLocationsStore.getState();
