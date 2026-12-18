import { useState } from 'react';
import { Bell, Database, Palette, RotateCcw, Ruler, Sparkles, Timer, Trash2 } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card } from '@/components/ui/Card';
import { Segmented, Switch } from '@/components/ui/Controls';
import { DATA_SOURCES } from '@/config/constants';
import type { TemperatureUnit, ThemeMode, TimeFormat, WindUnit } from '@/lib/units';
import { useLocationsStore } from '@/store/useLocationsStore';
import { useSettingsStore } from '@/store/useSettingsStore';

export function SettingsPage() {
  const settings = useSettingsStore();
  const resetLocations = useLocationsStore((s) => s.resetAll);
  const clearRecent = useLocationsStore((s) => s.clearRecent);
  const clearFavorites = useLocationsStore((s) => s.clearFavorites);
  const [notice, setNotice] = useState('');

  const flash = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(''), 2500);
  };

  const resetPreferences = () => {
    settings.setTempUnit('c');
    settings.setWindUnit('kmh');
    settings.setTimeFormat('12');
    settings.setTheme('dark');
    settings.setAnimations(true);
    flash('Preferences reset to defaults.');
  };

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader
        eyebrow="Preferences"
        title="Settings"
        description="Units, theme, motion and data preferences. Everything is stored in this browser."
      />

      {notice && (
        <p role="status" className="mb-4 rounded-2xl border border-emerald-400/25 bg-emerald-400/10 px-4 py-3 text-xs text-emerald-300">
          {notice}
        </p>
      )}

      <div className="space-y-5">
        <Card padding="lg">
          <SectionTitle icon={<Palette size={16} />} title="Appearance" subtitle="Theme and motion" />
          <div className="space-y-4">
            <SettingRow label="Theme" hint="System follows your device setting. The toggle in the top bar switches between dark and light.">
              <Segmented<ThemeMode>
                label="Theme"
                value={settings.theme}
                onChange={settings.setTheme}
                size="sm"
                options={[
                  { value: 'system', label: 'System' },
                  { value: 'light', label: 'Light' },
                  { value: 'dark', label: 'Dark' },
                ]}
              />
            </SettingRow>
            <Switch
              checked={settings.animations}
              onChange={settings.setAnimations}
              label="Animations and 3D weather scenes"
              description="Turn off for a calm interface. The 3D scene is skipped and page transitions are disabled. Your system reduced-motion setting is always respected."
            />
          </div>
        </Card>

        <Card padding="lg">
          <SectionTitle icon={<Ruler size={16} />} title="Units" subtitle="Temperature and wind speed" />
          <div className="space-y-4">
            <SettingRow label="Temperature" hint="Used on every page instantly. No reload is needed.">
              <Segmented<TemperatureUnit>
                label="Temperature unit"
                value={settings.tempUnit}
                onChange={settings.setTempUnit}
                size="sm"
                options={[
                  { value: 'c', label: '°C' },
                  { value: 'f', label: '°F' },
                ]}
              />
            </SettingRow>
            <SettingRow label="Wind speed" hint="Gusts use the same unit.">
              <Segmented<WindUnit>
                label="Wind speed unit"
                value={settings.windUnit}
                onChange={settings.setWindUnit}
                size="sm"
                options={[
                  { value: 'kmh', label: 'km/h' },
                  { value: 'mph', label: 'mph' },
                  { value: 'ms', label: 'm/s' },
                  { value: 'kn', label: 'kn' },
                ]}
              />
            </SettingRow>
          </div>
        </Card>

        <Card padding="lg">
          <SectionTitle icon={<Timer size={16} />} title="Time" subtitle="Clock format" />
          <SettingRow label="Time format" hint="Applies to hourly times, sunrise, sunset and the local clock.">
            <Segmented<TimeFormat>
              label="Time format"
              value={settings.timeFormat}
              onChange={settings.setTimeFormat}
              size="sm"
              options={[
                { value: '12', label: '12-hour' },
                { value: '24', label: '24-hour' },
              ]}
            />
          </SettingRow>
        </Card>

        <Card padding="lg">
          <SectionTitle icon={<Bell size={16} />} title="Alerts" subtitle="Notification status" />
          <p className="text-sm leading-relaxed text-[var(--text-2)]">
            Official alert notifications are not available in this build. Open-Meteo does not supply official warnings and no
            alert provider is configured. The Alerts page shows clearly labelled forecast highlights instead.
          </p>
        </Card>

        <Card padding="lg">
          <SectionTitle icon={<Database size={16} />} title="Data & privacy" subtitle="Stored only in this browser" />
          <p className="mb-4 text-sm leading-relaxed text-[var(--text-2)]">
            No account is needed. Your active location, favorites, recent searches and settings live in local storage on this
            device. Weather requests go directly from your browser to the public data providers.
          </p>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn !min-h-[38px] !text-xs" onClick={() => { clearRecent(); flash('Recent searches cleared.'); }}>
              <Trash2 size={14} /> Clear recent searches
            </button>
            <button type="button" className="btn !min-h-[38px] !text-xs" onClick={() => { clearFavorites(); flash('Saved locations cleared.'); }}>
              <Trash2 size={14} /> Clear saved locations
            </button>
            <button type="button" className="btn !min-h-[38px] !text-xs" onClick={() => { resetLocations(); flash('Locations reset to default.'); }}>
              <RotateCcw size={14} /> Reset locations
            </button>
            <button type="button" className="btn !min-h-[38px] !text-xs" onClick={resetPreferences}>
              <Sparkles size={14} /> Reset preferences
            </button>
          </div>
        </Card>

        <Card padding="lg">
          <SectionTitle icon={<Database size={16} />} title="About & data sources" subtitle="Atmos Weather Intelligence 1.0.0" />
          <ul className="divide-y divide-[var(--border)] text-sm">
            {DATA_SOURCES.map((source) => (
              <li key={source.name} className="flex flex-col gap-0.5 py-3 sm:flex-row sm:justify-between sm:gap-6">
                <span className="font-semibold">{source.name}</span>
                <span className="text-xs text-[var(--text-2)] sm:text-right">{source.detail}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[11px] leading-relaxed text-[var(--text-3)]">
            Forecast and climate values come from numerical weather models. They are predictions and reanalysis, not measured
            station data. Show official warnings from your national weather service for safety decisions.
          </p>
        </Card>
      </div>
    </div>
  );
}

function SectionTitle({ icon, title, subtitle }: { icon: React.ReactNode; title: string; subtitle: string }) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">{icon}</span>
      <div>
        <h2 className="text-base font-bold">{title}</h2>
        <p className="text-[11px] text-[var(--text-3)]">{subtitle}</p>
      </div>
    </div>
  );
}

function SettingRow({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2.5 border-b border-[var(--border)] pb-4 last:border-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
      <div>
        <p className="text-sm font-semibold">{label}</p>
        {hint && <p className="mt-0.5 max-w-md text-xs leading-relaxed text-[var(--text-2)]">{hint}</p>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}
