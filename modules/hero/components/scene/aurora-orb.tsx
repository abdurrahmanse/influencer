"use client";

import { Float } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";
import { useThemeColors } from "@/shared/theme/use-theme-colors";

/** Refined translucent celestial rings + wireframe halo that complement editorial photography. */
export function AuroraOrb() {
  const colors = useThemeColors();
  const group = useRef<Group>(null);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    g.rotation.y += delta * 0.14;
    g.position.x += (state.pointer.x * 0.5 - g.position.x) * 0.04;
    g.position.y += (state.pointer.y * 0.35 - g.position.y) * 0.04;
  });

  return (
    <group ref={group}>
      <Float speed={1.4} rotationIntensity={0.45} floatIntensity={0.9}>
        <mesh>
          <icosahedronGeometry args={[1.65, 2]} />
          <meshBasicMaterial color={colors.primary} wireframe transparent opacity={0.18} />
        </mesh>
      </Float>

      {[2.15, 2.75, 3.35].map((radius, i) => (
        <Float key={radius} speed={0.9 + i * 0.35} floatIntensity={0.55}>
          <mesh rotation={[Math.PI / 2.3 + i * 0.55, i * 0.75, 0]}>
            <torusGeometry args={[radius, 0.01 + i * 0.003, 16, 160]} />
            <meshBasicMaterial
              color={[colors.primary, colors.brand2, colors.brand3][i]}
              transparent
              opacity={0.42 - i * 0.07}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}
