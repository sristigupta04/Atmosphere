import { Component, Suspense, lazy, useMemo, type ReactNode } from 'react';
import { useMotionEnabled } from '@/hooks/useThemeEffect';
import type { SceneKind } from '@/types/weather';

const WeatherScene = lazy(() => import('./WeatherScene'));

function supportsWebGL(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

class SceneErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/**
 * Lazy, guarded entry point for the 3D scene. Falls back to the CSS sky
 * gradient when WebGL is missing, the scene fails, or the user turns motion off.
 */
export function WeatherSceneLazy({ kind }: { kind: SceneKind }) {
  const motionEnabled = useMotionEnabled();
  const webgl = useMemo(supportsWebGL, []);
  const quality = useMemo<'low' | 'high'>(() => (typeof window !== 'undefined' && window.innerWidth < 720 ? 'low' : 'high'), []);

  if (!webgl || !motionEnabled) return null;

  return (
    <SceneErrorBoundary>
      <Suspense fallback={null}>
        <WeatherScene kind={kind} animate={motionEnabled} quality={quality} />
      </Suspense>
    </SceneErrorBoundary>
  );
}
