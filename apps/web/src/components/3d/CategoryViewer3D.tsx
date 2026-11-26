'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

interface SceneProps {
  type: 'wedding' | 'birthday' | 'engagement' | 'stage';
}

function CategoryObject({ type }: SceneProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.4;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.6} floatIntensity={0.6}>
      <group ref={groupRef}>
        {type === 'wedding' && (
          // Stylized Mandap pillar / floral crown shape
          <mesh>
            <cylinderGeometry args={[0.9, 1.2, 1.4, 8]} />
            <meshStandardMaterial color="#c49a55" metalness={0.8} roughness={0.2} wireframe />
          </mesh>
        )}
        {type === 'engagement' && (
          // Twin intertwined golden bands
          <group>
            <mesh position={[-0.35, 0, 0]} rotation={[0.4, 0.2, 0]}>
              <torusGeometry args={[0.75, 0.12, 16, 50]} />
              <meshStandardMaterial color="#e6c995" metalness={0.95} roughness={0.1} />
            </mesh>
            <mesh position={[0.35, 0.1, 0.1]} rotation={[-0.4, -0.3, 0]}>
              <torusGeometry args={[0.7, 0.1, 16, 50]} />
              <meshStandardMaterial color="#c49a55" metalness={0.9} roughness={0.15} />
            </mesh>
          </group>
        )}
        {type === 'birthday' && (
          // Multi-tier tiered celebration element
          <group>
            <mesh position={[0, -0.4, 0]}>
              <cylinderGeometry args={[1, 1, 0.5, 24]} />
              <meshStandardMaterial color="#ead5ad" metalness={0.4} roughness={0.3} />
            </mesh>
            <mesh position={[0, 0.1, 0]}>
              <cylinderGeometry args={[0.7, 0.7, 0.5, 24]} />
              <meshStandardMaterial color="#c49a55" metalness={0.7} roughness={0.2} />
            </mesh>
            <mesh position={[0, 0.55, 0]}>
              <sphereGeometry args={[0.18, 16, 16]} />
              <meshStandardMaterial color="#f59e0b" emissive="#b45309" />
            </mesh>
          </group>
        )}
        {type === 'stage' && (
          // Geometric luxury chandelier motif
          <mesh>
            <dodecahedronGeometry args={[1.1, 0]} />
            <meshStandardMaterial color="#d4af6e" metalness={0.85} roughness={0.2} />
          </mesh>
        )}
      </group>
    </Float>
  );
}

export function CategoryViewer3D({ type }: SceneProps) {
  return (
    <div className="h-44 w-full">
      <Canvas
        camera={{ position: [0, 0, 3.2], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} color="#fff2db" />
        <CategoryObject type={type} />
      </Canvas>
    </div>
  );
}
export default CategoryViewer3D;
