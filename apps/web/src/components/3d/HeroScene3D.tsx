'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

function DecorativeCenterpiece() {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.25;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.15;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.15;
      ringRef.current.rotation.x += delta * 0.1;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Central luxury crystal / gem shape */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.8}>
        <mesh ref={meshRef}>
          <octahedronGeometry args={[1.5, 2]} />
          <MeshDistortMaterial
            color="#d4af6e"
            emissive="#75521f"
            roughness={0.15}
            metalness={0.85}
            distort={0.25}
            speed={2}
          />
        </mesh>
      </Float>

      {/* Orbiting luxury gold ring */}
      <group ref={ringRef}>
        <mesh rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[2.5, 0.05, 16, 100]} />
          <meshStandardMaterial
            color="#e6c995"
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>
        <mesh rotation={[-Math.PI / 4, Math.PI / 4, 0]}>
          <torusGeometry args={[3.2, 0.03, 16, 100]} />
          <meshStandardMaterial
            color="#c49a55"
            metalness={0.95}
            roughness={0.15}
          />
        </mesh>
      </group>

      {/* Shimmering celebration sparkles */}
      <Sparkles
        count={70}
        scale={8}
        size={2.8}
        speed={0.4}
        color="#ead5ad"
      />
    </group>
  );
}

export function HeroScene3D() {
  return (
    <div className="absolute inset-0 pointer-events-none opacity-85 z-0">
      <Canvas
        camera={{ position: [0, 0, 6.5], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} color="#fff1db" />
        <pointLight position={[-10, -5, -5]} intensity={0.8} color="#c49a55" />
        <DecorativeCenterpiece />
      </Canvas>
    </div>
  );
}
export default HeroScene3D;
