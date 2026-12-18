import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { HomePage } from '@/features/home/HomePage';
import { Skeleton } from '@/components/ui/States';

const HourlyPage = lazy(() => import('@/features/hourly/HourlyPage').then((m) => ({ default: m.HourlyPage })));
const DailyPage = lazy(() => import('@/features/daily/DailyPage').then((m) => ({ default: m.DailyPage })));
const RadarPage = lazy(() => import('@/features/radar/RadarPage').then((m) => ({ default: m.RadarPage })));
const AirQualityPage = lazy(() => import('@/features/air-quality/AirQualityPage').then((m) => ({ default: m.AirQualityPage })));
const AnalyticsPage = lazy(() => import('@/features/analytics/AnalyticsPage').then((m) => ({ default: m.AnalyticsPage })));
const CalendarPage = lazy(() => import('@/features/calendar/CalendarPage').then((m) => ({ default: m.CalendarPage })));
const LocationsPage = lazy(() => import('@/features/locations/LocationsPage').then((m) => ({ default: m.LocationsPage })));
const AlertsPage = lazy(() => import('@/features/alerts/AlertsPage').then((m) => ({ default: m.AlertsPage })));
const SettingsPage = lazy(() => import('@/features/settings/SettingsPage').then((m) => ({ default: m.SettingsPage })));
const NotFoundPage = lazy(() => import('@/features/not-found/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));

function RouteFallback() {
  return (
    <div aria-busy="true" aria-label="Loading page" className="space-y-4">
      <Skeleton className="h-4 w-28" />
      <Skeleton className="h-9 w-64" />
      <Skeleton className="h-48 w-full rounded-[24px]" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Skeleton className="h-36 rounded-[24px]" />
        <Skeleton className="h-36 rounded-[24px]" />
        <Skeleton className="h-36 rounded-[24px]" />
      </div>
    </div>
  );
}

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<HomePage />} />
        <Route
          path="*"
          element={
            <Suspense fallback={<RouteFallback />}>
              <LazyRoutes />
            </Suspense>
          }
        />
      </Route>
    </Routes>
  );
}

function LazyRoutes() {
  return (
    <Routes>
      <Route path="/hourly" element={<HourlyPage />} />
      <Route path="/daily" element={<DailyPage />} />
      <Route path="/radar" element={<RadarPage />} />
      <Route path="/air-quality" element={<AirQualityPage />} />
      <Route path="/analytics" element={<AnalyticsPage />} />
      <Route path="/calendar" element={<CalendarPage />} />
      <Route path="/locations" element={<LocationsPage />} />
      <Route path="/alerts" element={<AlertsPage />} />
      <Route path="/settings" element={<SettingsPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
