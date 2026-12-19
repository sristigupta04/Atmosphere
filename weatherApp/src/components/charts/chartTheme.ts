import type { CSSProperties } from 'react';

export const chartTooltipStyle: CSSProperties = {
  background: 'var(--surface-solid)',
  border: '1px solid var(--border)',
  borderRadius: 14,
  fontSize: 12,
  color: 'var(--text)',
  boxShadow: 'var(--shadow-sm)',
  padding: '10px 12px',
};

export const chartTooltipLabelStyle: CSSProperties = {
  color: 'var(--text-2)',
  marginBottom: 4,
};

export const axisTick = { fill: 'var(--text-3)', fontSize: 11 };
export const chartGridStroke = 'var(--grid-line)';

export const CHART_COLORS = {
  temp: '#38bdf8',
  feels: '#a78bfa',
  rain: '#60a5fa',
  wind: '#34d399',
  gust: '#fbbf24',
  max: '#fb923c',
  min: '#38bdf8',
  pm25: '#f472b6',
  pm10: '#fbbf24',
};
