"use client";

import { Float, MeshDistortMaterial, PerformanceMonitor } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import * as random from "maath/random";
import { useMemo, useRef, useState } from "react";
import type { Group, Points } from "three";
import { useThemeColors } from "@/shared/theme/use-theme-colors";

function Orb() {
  const colors = useThemeColors();
  const group = useRef<Group>(null);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    g.rotation.y += delta * 0.18;
    // Ease toward the pointer for a subtle parallax.
    g.position.x += (state.pointer.x * 0.6 - g.position.x) * 0.05;
    g.position.y += (state.pointer.y * 0.4 - g.position.y) * 0.05;
  });

  return (
    <group ref={group}>
      <Float speed={1.6} rotationIntensity={0.6} floatIntensity={1.4}>
        <mesh>
          <icosahedronGeometry args={[1.45, 24]} />
          <MeshDistortMaterial
            color={colors.primary}
            emissive={colors.brand3}
            emissiveIntensity={0.35}
            roughness={0.15}
            metalness={0.55}
            distort={0.42}
            speed={1.8}
          />
        </mesh>
      </Float>

      {[2.2, 2.8, 3.4].map((radius, i) => (
        <Float key={radius} speed={1 + i * 0.4} floatIntensity={0.6}>
          <mesh rotation={[Math.PI / 2.4 + i * 0.5, i * 0.7, 0]}>
            <torusGeometry args={[radius, 0.012 + i * 0.004, 16, 160]} />
            <meshBasicMaterial color={[colors.brand2, colors.brand3, colors.brand4][i]} transparent opacity={0.65} />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function Stars() {
  const ref = useRef<Points>(null);
  const colors = useThemeColors();
  const positions = useMemo(() => {
    const arr = new Float32Array(1800 * 3);
    random.inSphere(arr, { radius: 6 });
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y -= delta * 0.03;
    ref.current.rotation.x -= delta * 0.012;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color={colors.brand2} size={0.018} sizeAttenuation transparent opacity={0.8} depthWrite={false} />
    </points>
  );
}

/** Interactive WebGL hero: a distorted orb, orbiting rings and a drifting star field. */
export default function HeroScene() {
  const colors = useThemeColors();
  const [dpr, setDpr] = useState(1.5);

  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0, 6.5], fov: 45 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      aria-hidden
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(1.75)} />
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 5, 3]} intensity={2.2} color={colors.brand2} />
      <pointLight position={[-5, -2, -3]} intensity={30} color={colors.brand3} />
      <pointLight position={[3, -4, 2]} intensity={18} color={colors.brand4} />
      <Orb />
      <Stars />
    </Canvas>
  );
}
