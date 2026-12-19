import {
  Activity,
  Bell,
  CalendarDays,
  Clock,
  LayoutDashboard,
  MapPin,
  Radar,
  Settings,
  Wind,
  type LucideIcon,
} from 'lucide-react';

export interface NavItem {
  to: string;
  label: string;
  short: string;
  icon: LucideIcon;
  description: string;
}

export const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Overview', short: 'Home', icon: LayoutDashboard, description: 'Current conditions and highlights' },
  { to: '/hourly', label: 'Hourly', short: 'Hourly', icon: Clock, description: 'Next 48 hours in detail' },
  { to: '/daily', label: '16-Day Forecast', short: 'Daily', icon: CalendarDays, description: 'Extended outlook and daily details' },
  { to: '/radar', label: 'Radar & Maps', short: 'Radar', icon: Radar, description: 'Precipitation radar and map layers' },
  { to: '/air-quality', label: 'Air Quality', short: 'Air', icon: Wind, description: 'AQI, pollutants and health guidance' },
  { to: '/analytics', label: 'Analytics', short: 'Trends', icon: Activity, description: 'Historical and forecast trends' },
  { to: '/calendar', label: 'Weather Calendar', short: 'Calendar', icon: CalendarDays, description: 'Month view of the forecast' },
  { to: '/locations', label: 'Locations', short: 'Places', icon: MapPin, description: 'Saved places and comparison' },
  { to: '/alerts', label: 'Alerts', short: 'Alerts', icon: Bell, description: 'Forecast highlights and alert status' },
  { to: '/settings', label: 'Settings', short: 'Settings', icon: Settings, description: 'Units, theme and preferences' },
];

export const MOBILE_NAV: NavItem[] = NAV_ITEMS.slice(0, 4);
