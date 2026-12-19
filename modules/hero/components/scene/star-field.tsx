"use client";

import { useFrame } from "@react-three/fiber";
import * as random from "maath/random";
import { useMemo, useRef } from "react";
import type { Points } from "three";
import { useThemeColors } from "@/shared/theme/use-theme-colors";

export function StarField() {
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
      <pointsMaterial
        color={colors.brand2}
        size={0.018}
        sizeAttenuation
        transparent
        opacity={0.8}
        depthWrite={false}
      />
    </points>
  );
}
