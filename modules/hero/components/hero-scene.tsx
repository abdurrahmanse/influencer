"use client";

import { PerformanceMonitor } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useState } from "react";
import { useThemeColors } from "@/shared/theme/use-theme-colors";
import { AuroraOrb } from "./scene/aurora-orb";
import { StarField } from "./scene/star-field";

/** Atmospheric WebGL light-field behind the editorial magazine hero. */
export default function HeroScene() {
  const colors = useThemeColors();
  const [dpr, setDpr] = useState(1.25);

  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0, 6.8], fov: 45 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      aria-hidden
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(1.5)} />
      <ambientLight intensity={0.4} />
      <pointLight position={[4, 4, 4]} intensity={14} color={colors.brand2} />
      <AuroraOrb />
      <StarField />
    </Canvas>
  );
}
