'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import { useRef, useMemo } from 'react';
import * as THREE from 'three';

/* ── Glowing wireframe globe ── */
function TechGlobe() {
  const globeRef = useRef<THREE.Mesh>(null);
  const ringRef1 = useRef<THREE.Mesh>(null);
  const ringRef2 = useRef<THREE.Mesh>(null);
  const ringRef3 = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Slow mouse-follow
    const tx = (state.pointer.x * state.viewport.width) / 6;
    const ty = (state.pointer.y * state.viewport.height) / 6;

    if (globeRef.current) {
      globeRef.current.rotation.y = t * 0.18;
      globeRef.current.rotation.x = t * 0.07;
      globeRef.current.position.x = THREE.MathUtils.lerp(globeRef.current.position.x, tx, 0.04);
      globeRef.current.position.y = THREE.MathUtils.lerp(globeRef.current.position.y, ty, 0.04);
    }

    // Orbital rings at different speeds & tilts
    if (ringRef1.current) ringRef1.current.rotation.z = t * 0.4;
    if (ringRef2.current) ringRef2.current.rotation.x = t * 0.25;
    if (ringRef3.current) ringRef3.current.rotation.y = t * 0.35;
  });

  return (
    <group>
      {/* Core wireframe sphere */}
      <mesh ref={globeRef}>
        <sphereGeometry args={[1.8, 24, 24]} />
        <meshBasicMaterial
          color="#3a6fff"
          wireframe
          transparent
          opacity={0.18}
        />
      </mesh>

      {/* Inner glow sphere */}
      <mesh ref={globeRef}>
        <sphereGeometry args={[1.75, 16, 16]} />
        <meshBasicMaterial
          color="#b6c4ff"
          wireframe={false}
          transparent
          opacity={0.03}
        />
      </mesh>

      {/* Orbital ring 1 — tilted 20° */}
      <mesh ref={ringRef1} rotation={[Math.PI / 2 + 0.35, 0.2, 0]}>
        <torusGeometry args={[2.6, 0.008, 4, 120]} />
        <meshBasicMaterial color="#b6c4ff" transparent opacity={0.35} />
      </mesh>

      {/* Orbital ring 2 — tilted differently */}
      <mesh ref={ringRef2} rotation={[0.6, 1.1, 0.3]}>
        <torusGeometry args={[3.1, 0.006, 4, 120]} />
        <meshBasicMaterial color="#4f88ff" transparent opacity={0.25} />
      </mesh>

      {/* Orbital ring 3 — equatorial */}
      <mesh ref={ringRef3} rotation={[Math.PI / 2, 0.5, 0]}>
        <torusGeometry args={[2.2, 0.005, 4, 100]} />
        <meshBasicMaterial color="#7aa0ff" transparent opacity={0.2} />
      </mesh>
    </group>
  );
}

/* ── Floating data-point particles ── */
function DataParticles() {
  const meshRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const count = 300;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const c1 = new THREE.Color('#b6c4ff');
    const c2 = new THREE.Color('#3a6fff');

    for (let i = 0; i < count; i++) {
      // Random points in a sphere shell
      const r = 3 + Math.random() * 4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);

      const mix = Math.random();
      const c = c1.clone().lerp(c2, mix);
      col[i * 3]     = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, []);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
    }
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color"    args={[colors,    3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        vertexColors
        transparent
        opacity={0.7}
        sizeAttenuation
      />
    </points>
  );
}

/* ── Scene root ── */
export default function Scene() {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      zIndex: -1,
      pointerEvents: 'none',
    }}>
      <Canvas
        camera={{ position: [0, 0, 7], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]}
      >
        {/* Dim ambient so wireframe pops */}
        <ambientLight intensity={0.5} />
        <pointLight position={[0, 0, 4]} intensity={2} color="#b6c4ff" />

        <TechGlobe />
        <DataParticles />

        <Stars
          radius={120}
          depth={60}
          count={3000}
          factor={3}
          saturation={0}
          fade
          speed={0.5}
        />
      </Canvas>
    </div>
  );
}
