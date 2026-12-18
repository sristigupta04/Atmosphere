import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CloudSun, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { LocationSearch } from '@/components/locations/LocationSearch';
import { useMotionEnabled, useResolvedTheme } from '@/hooks/useThemeEffect';
import { cn } from '@/lib/cn';
import { placeShort } from '@/lib/format';
import { MOBILE_NAV, NAV_ITEMS } from '@/routes/nav';
import { useLocationsStore } from '@/store/useLocationsStore';
import { useSettingsStore } from '@/store/useSettingsStore';

export function AppShell() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const location = useLocation();
  const active = useLocationsStore((s) => s.active);
  const tempUnit = useSettingsStore((s) => s.tempUnit);
  const setTempUnit = useSettingsStore((s) => s.setTempUnit);
  const setTheme = useSettingsStore((s) => s.setTheme);
  const resolvedTheme = useResolvedTheme();
  const motionEnabled = useMotionEnabled();

  useEffect(() => {
    setMoreOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setMoreOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="min-h-screen">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-[var(--text)] focus:px-4 focus:py-2 focus:text-[var(--bg)]"
      >
        Skip to content
      </a>

      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[264px] flex-col border-r border-[var(--border)] bg-[color-mix(in_srgb,var(--bg)_82%,transparent)] px-4 py-6 backdrop-blur-2xl lg:flex">
        <Brand />
        <nav aria-label="Primary" className="mt-7 flex-1 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                cn(
                  'group flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-[var(--surface-2)] text-[var(--text)] shadow-[inset_0_0_0_1px_var(--border-strong)]'
                    : 'text-[var(--text-2)] hover:bg-[var(--surface)] hover:text-[var(--text)]',
                )
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon size={17} className={isActive ? 'text-[var(--accent)]' : ''} />
                  {item.label}
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="mt-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3.5">
          <p className="eyebrow">Active location</p>
          <p className="mt-1 truncate text-sm font-semibold" title={placeShort(active)}>
            {active.name}
          </p>
          <p className="truncate text-[11px] text-[var(--text-2)]">{[active.admin1, active.country].filter(Boolean).join(', ')}</p>
        </div>
      </aside>

      <div className="lg:pl-[264px]">
        {/* Top bar */}
        <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[color-mix(in_srgb,var(--bg)_74%,transparent)] backdrop-blur-2xl">
          <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center gap-2 px-4 sm:gap-3 sm:px-6 lg:px-8">
            <div className="lg:hidden">
              <Brand compact />
            </div>

            <div className="hidden min-w-0 flex-1 md:block">
              <div className="max-w-sm">
                <LocationSearch />
              </div>
            </div>

            <div className="ml-auto flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="btn !min-h-[40px] max-w-[46vw] !px-3 md:hidden"
                aria-label="Search location"
              >
                <Search size={15} />
                <span className="truncate">{active.name}</span>
              </button>

              <button
                type="button"
                onClick={() => setTempUnit(tempUnit === 'c' ? 'f' : 'c')}
                className="icon-btn !w-auto !px-3 font-mono text-xs font-medium"
                aria-label={`Switch to degrees ${tempUnit === 'c' ? 'Fahrenheit' : 'Celsius'}`}
                title="Switch temperature unit"
              >
                °{tempUnit.toUpperCase()}
              </button>

              <button
                type="button"
                onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
                className="icon-btn"
                aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} theme`}
                title="Switch theme"
              >
                {resolvedTheme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
              </button>
            </div>
          </div>
        </header>

        <main id="main" className="mx-auto w-full max-w-[1440px] px-4 pb-32 pt-5 sm:px-6 sm:pt-7 lg:px-8 lg:pb-14">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={location.pathname}
              initial={motionEnabled ? { opacity: 0, y: 10 } : false}
              animate={{ opacity: 1, y: 0 }}
              exit={motionEnabled ? { opacity: 0, y: -6 } : undefined}
              transition={{ duration: motionEnabled ? 0.28 : 0, ease: [0.22, 1, 0.36, 1] }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Mobile bottom nav */}
      <nav
        aria-label="Primary mobile"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border)] bg-[color-mix(in_srgb,var(--bg)_86%,transparent)] pb-[env(safe-area-inset-bottom)] backdrop-blur-2xl lg:hidden"
      >
        <div className="mx-auto grid max-w-lg grid-cols-5">
          {MOBILE_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                cn(
                  'flex flex-col items-center gap-1 py-2.5 text-[10px] font-semibold transition-colors',
                  isActive ? 'text-[var(--accent)]' : 'text-[var(--text-3)]',
                )
              }
            >
              <item.icon size={20} />
              {item.short}
            </NavLink>
          ))}
          <button
            type="button"
            onClick={() => setMoreOpen(true)}
            aria-label="Open more pages"
            className="flex flex-col items-center gap-1 py-2.5 text-[10px] font-semibold text-[var(--text-3)]"
          >
            <Menu size={20} />
            More
          </button>
        </div>
      </nav>

      {/* Mobile "More" sheet */}
      <AnimatePresence>
        {moreOpen && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-end justify-center bg-black/60 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMoreOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="More pages"
              className="w-full max-w-lg rounded-t-[28px] border border-[var(--border)] bg-[var(--surface-solid)] p-5 pb-[calc(20px+env(safe-area-inset-bottom))]"
              initial={{ y: 60 }}
              animate={{ y: 0 }}
              exit={{ y: 60 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-base font-bold">All pages</h2>
                <button type="button" className="icon-btn" onClick={() => setMoreOpen(false)} aria-label="Close menu">
                  <X size={17} />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMoreOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center gap-3 rounded-2xl border px-3.5 py-3 text-sm font-semibold',
                        isActive
                          ? 'border-[var(--border-strong)] bg-[var(--surface-2)]'
                          : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-2)]',
                      )
                    }
                  >
                    <item.icon size={17} />
                    {item.label}
                  </NavLink>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search overlay (mobile + compact) */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-start justify-center bg-black/60 px-4 pt-20 backdrop-blur-sm md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Search location"
              className="w-full max-w-md rounded-3xl border border-[var(--border)] bg-[var(--surface-solid)] p-4 shadow-[var(--shadow)]"
              initial={{ y: -16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-2 flex items-center justify-between">
                <h2 className="text-sm font-bold">Change location</h2>
                <button type="button" className="icon-btn !h-8 !w-8" onClick={() => setSearchOpen(false)} aria-label="Close search">
                  <X size={15} />
                </button>
              </div>
              <LocationSearch autoFocus onClose={() => setSearchOpen(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--accent)] to-[var(--accent-2)] text-[#04121d] shadow-lg">
        <CloudSun size={21} strokeWidth={2.1} />
      </span>
      <span className="leading-tight">
        <span className="block text-[15px] font-extrabold tracking-[0.18em]">ATMOS</span>
        {!compact && <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--text-3)]">Weather intelligence</span>}
      </span>
    </div>
  );
}
