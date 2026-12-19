import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { SceneKind } from '@/types/weather';

export interface WeatherSceneProps {
  kind: SceneKind;
  animate: boolean;
  quality: 'low' | 'high';
}

const CLOUD_PUFFS: Array<[number, number, number, number]> = [
  [0, 0, 0, 1.15],
  [0.95, 0.12, 0.1, 0.88],
  [-0.98, 0.08, -0.1, 0.82],
  [0.38, 0.44, -0.2, 0.78],
  [-0.42, 0.4, 0.15, 0.72],
];

function Sun({ animate }: { animate: boolean }) {
  const group = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (group.current && animate) {
      const s = 1 + Math.sin(clock.elapsedTime * 1.1) * 0.035;
      group.current.scale.setScalar(s);
    }
  });
  return (
    <group ref={group} position={[3.4, 1.55, -3.5]}>
      <mesh>
        <sphereGeometry args={[1.05, 40, 40]} />
        <meshBasicMaterial color="#ffd88a" toneMapped={false} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.75, 32, 32]} />
        <meshBasicMaterial color="#ffc766" transparent opacity={0.18} depthWrite={false} toneMapped={false} />
      </mesh>
      <mesh>
        <sphereGeometry args={[2.8, 32, 32]} />
        <meshBasicMaterial color="#ffb347" transparent opacity={0.07} depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  );
}

function Moon() {
  return (
    <group position={[3.2, 1.7, -3.5]}>
      <mesh>
        <sphereGeometry args={[0.72, 36, 36]} />
        <meshBasicMaterial color="#e5ecfa" toneMapped={false} />
      </mesh>
      <mesh position={[0.22, -0.08, 0.55]}>
        <sphereGeometry args={[0.14, 20, 20]} />
        <meshBasicMaterial color="#c8d3e8" toneMapped={false} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.3, 30, 30]} />
        <meshBasicMaterial color="#9db4ff" transparent opacity={0.13} depthWrite={false} toneMapped={false} />
      </mesh>
      <mesh>
        <sphereGeometry args={[2.1, 30, 30]} />
        <meshBasicMaterial color="#7f95ff" transparent opacity={0.05} depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  );
}

function StarField({ count, animate }: { count: number; animate: boolean }) {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      // Spread stars on a large sphere shell behind the scene.
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const radius = 45 + Math.random() * 25;
      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = Math.abs(radius * Math.cos(phi)) * 0.7;
      pos[i * 3 + 2] = -Math.abs(radius * Math.sin(phi) * Math.sin(theta)) - 5;
    }
    return pos;
  }, [count]);

  useFrame((_, rawDelta) => {
    if (animate && points.current) {
      points.current.rotation.y += Math.min(rawDelta, 0.05) * 0.01;
    }
  });

  return (
    <points ref={points} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#e6edff" size={0.32} sizeAttenuation transparent opacity={0.9} depthWrite={false} />
    </points>
  );
}

function CloudField({ level, animate, color }: { level: 'low' | 'heavy'; animate: boolean; color: string }) {
  const group = useRef<THREE.Group>(null);
  const items = useMemo(() => {
    const count = level === 'low' ? 3 : 6;
    return Array.from({ length: count }, (_, i) => ({
      x: -16 + i * (32 / count) + (i % 2 ? 3.2 : 0),
      y: level === 'low' ? 1.1 + (i % 3) * 0.9 : 1.3 + (i % 3) * 0.85,
      z: -3 - (i % 3) * 1.8,
      scale: (level === 'low' ? 0.72 : 1.2) + (i % 3) * 0.2,
      speed: 0.22 + (i % 4) * 0.12,
    }));
  }, [level]);

  useFrame(({ clock }) => {
    if (!group.current || !animate) return;
    const t = clock.elapsedTime;
    group.current.children.forEach((child, i) => {
      const item = items[i];
      child.position.x = (((item.x + t * item.speed + 18) % 36) + 36) % 36 - 18;
    });
  });

  const opacity = level === 'low' ? 0.5 : 0.62;
  return (
    <group ref={group}>
      {items.map((item, i) => (
        <group key={i} position={[item.x, item.y, item.z]} scale={item.scale}>
          {CLOUD_PUFFS.map(([x, y, z, s], j) => (
            <mesh key={j} position={[x, y, z]} scale={[s, s * 0.6, s * 0.8]}>
              <sphereGeometry args={[1, 18, 14]} />
              <meshBasicMaterial color={color} transparent opacity={opacity} depthWrite={false} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

function Particles({
  count,
  animate,
  mode,
}: {
  count: number;
  animate: boolean;
  mode: 'rain' | 'snow';
}) {
  const points = useRef<THREE.Points>(null);
  const { positions, speeds } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    for (let i = 0; i < count; i += 1) {
      pos[i * 3] = (Math.random() - 0.5) * 28;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 2] = -7 + Math.random() * 9;
      spd[i] = mode === 'rain' ? 9 + Math.random() * 6 : 1.1 + Math.random() * 1.2;
    }
    return { positions: pos, speeds: spd };
  }, [count, mode]);

  useFrame((_, rawDelta) => {
    if (!animate || !points.current) return;
    const delta = Math.min(rawDelta, 0.05);
    const attr = points.current.geometry.getAttribute('position') as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    const t = performance.now() / 1000;
    for (let i = 0; i < count; i += 1) {
      const ix = i * 3;
      if (mode === 'rain') {
        arr[ix] -= 1.4 * delta;
        arr[ix + 1] -= speeds[i] * delta;
        if (arr[ix + 1] < -6) {
          arr[ix + 1] = 6;
          arr[ix] = (Math.random() - 0.5) * 28;
        }
      } else {
        arr[ix + 1] -= speeds[i] * delta;
        arr[ix] += Math.sin(t * 0.8 + i) * 0.25 * delta;
        if (arr[ix + 1] < -6) {
          arr[ix + 1] = 6;
          arr[ix] = (Math.random() - 0.5) * 28;
        }
      }
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={points} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      {mode === 'rain' ? (
        <pointsMaterial color="#b9e2ff" size={0.075} transparent opacity={0.62} depthWrite={false} sizeAttenuation />
      ) : (
        <pointsMaterial color="#ffffff" size={0.11} transparent opacity={0.88} depthWrite={false} sizeAttenuation />
      )}
    </points>
  );
}

function Lightning({ animate }: { animate: boolean }) {
  const light = useRef<THREE.PointLight>(null);
  useFrame(({ clock }) => {
    if (!light.current) return;
    if (!animate) {
      light.current.intensity = 0;
      return;
    }
    const cycle = clock.elapsedTime % 6.5;
    let flare = 0;
    if (cycle < 0.06) flare = 1;
    else if (cycle < 0.14) flare = 0.25;
    else if (cycle < 0.24) flare = 0.85;
    else if (cycle < 0.32) flare = 0.2;
    light.current.intensity = flare * 55;
  });
  return <pointLight ref={light} position={[0, 4, 2]} color="#d9dcff" intensity={0} distance={40} />;
}

function SceneContent({ kind, animate, quality }: WeatherSceneProps) {
  const night = kind === 'clear-night' || kind === 'partly-night';
  const showSun = kind === 'clear-day' || kind === 'partly-day';
  const showMoon = kind === 'clear-night' || kind === 'partly-night';
  const fog = kind === 'fog';
  const rain = kind === 'rain' || kind === 'thunder';
  const snow = kind === 'snow';
  const thunder = kind === 'thunder';
  const cloudLevel: 'none' | 'low' | 'heavy' =
    kind === 'clear-day' || kind === 'clear-night' ? 'none' : kind === 'partly-day' || kind === 'partly-night' ? 'low' : 'heavy';

  const low = quality === 'low';
  const rainCount = low ? 550 : 1500;
  const snowCount = low ? 320 : 800;
  const cloudColor = thunder ? '#8a93b8' : night ? '#aebbd8' : '#f1f6ff';

  return (
    <>
      <ambientLight intensity={night ? 0.55 : thunder || fog ? 0.75 : 1.05} />
      <directionalLight position={showSun ? [5, 4, 3] : [2, 6, 4]} intensity={showSun ? 1.6 : 0.7} color={night ? '#aab8ff' : '#fff4e0'} />

      {showSun && <Sun animate={animate} />}
      {showMoon && <Moon />}
      {night && <StarField count={low ? 450 : 900} animate={animate} />}

      {cloudLevel !== 'none' && <CloudField level={cloudLevel} animate={animate} color={cloudColor} />}
      {fog && <CloudField level="low" animate={animate} color="#d5dde3" />}

      {rain && <Particles key="rain" mode="rain" count={rainCount} animate={animate} />}
      {snow && <Particles key="snow" mode="snow" count={snowCount} animate={animate} />}
      {thunder && <Lightning animate={animate} />}
    </>
  );
}

export default function WeatherScene({ kind, animate, quality }: WeatherSceneProps) {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <Canvas
        dpr={[1, quality === 'high' ? 1.75 : 1.25]}
        frameloop={animate ? 'always' : 'demand'}
        camera={{ position: [0, 0, 9], fov: 55 }}
        gl={{ antialias: quality === 'high', alpha: true, powerPreference: 'high-performance' }}
        style={{ position: 'absolute', inset: 0 }}
      >
        <SceneContent kind={kind} animate={animate} quality={quality} />
      </Canvas>
    </div>
  );
}
