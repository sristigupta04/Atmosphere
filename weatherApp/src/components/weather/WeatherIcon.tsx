import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudMoon,
  CloudRain,
  CloudSnow,
  CloudSun,
  Moon,
  Sun,
} from 'lucide-react';
import type { ConditionKind } from '@/types/weather';

const COLORS: Record<ConditionKind, string> = {
  clear: 'text-amber-300',
  partly: 'text-sky-200',
  cloudy: 'text-slate-300',
  fog: 'text-slate-400',
  drizzle: 'text-sky-300',
  rain: 'text-sky-400',
  snow: 'text-cyan-100',
  thunder: 'text-violet-300',
};

export function WeatherIcon({
  kind,
  isDay = true,
  size = 24,
  className = '',
  strokeWidth = 1.6,
}: {
  kind: ConditionKind;
  isDay?: boolean;
  size?: number;
  className?: string;
  strokeWidth?: number;
}) {
  let Icon;
  switch (kind) {
    case 'clear':
      Icon = isDay ? Sun : Moon;
      break;
    case 'partly':
      Icon = isDay ? CloudSun : CloudMoon;
      break;
    case 'fog':
      Icon = CloudFog;
      break;
    case 'drizzle':
      Icon = CloudDrizzle;
      break;
    case 'rain':
      Icon = CloudRain;
      break;
    case 'snow':
      Icon = CloudSnow;
      break;
    case 'thunder':
      Icon = CloudLightning;
      break;
    default:
      Icon = Cloud;
  }
  return <Icon aria-hidden="true" size={size} strokeWidth={strokeWidth} className={`${COLORS[kind]} ${className}`} />;
}
