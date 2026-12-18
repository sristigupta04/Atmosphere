import type { SceneKind } from '@/types/weather';

/** CSS sky backdrop for each scene. Mirrors the 3D scene so it renders before WebGL is ready. */
export const SCENE_GRADIENTS: Record<SceneKind, string> = {
  'clear-day': 'linear-gradient(155deg, #0a2540 0%, #1d5d8f 42%, #e8a35a 100%)',
  'clear-night': 'linear-gradient(155deg, #040814 0%, #0d1a3b 55%, #1f2d5c 100%)',
  'partly-day': 'linear-gradient(155deg, #0c2c4a 0%, #2a6a94 50%, #8fbcd4 100%)',
  'partly-night': 'linear-gradient(155deg, #060b1a 0%, #142242 55%, #2b3b66 100%)',
  cloudy: 'linear-gradient(155deg, #17212d 0%, #36465a 55%, #5d7186 100%)',
  rain: 'linear-gradient(155deg, #0a141f 0%, #17293c 55%, #2b4660 100%)',
  snow: 'linear-gradient(155deg, #121d2b 0%, #31445b 55%, #7089a4 100%)',
  thunder: 'linear-gradient(155deg, #070a16 0%, #171433 55%, #2f2a55 100%)',
  fog: 'linear-gradient(155deg, #18212a 0%, #3c4850 55%, #6b777e 100%)',
};
