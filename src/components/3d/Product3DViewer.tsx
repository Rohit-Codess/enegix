'use client';

import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, MeshTransmissionMaterial, Environment, Html } from '@react-three/drei';
import * as THREE from 'three';

interface Product3DProps {
  product: {
    name: string;
    category: string;
    price: number;
    rating: number;
  };
  isHovered?: boolean;
}

function FloatingProduct({ product, isHovered = false }: Product3DProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1;
    }
  });

  const getProductShape = (category: string) => {
    switch (category) {
      case 'web-design':
        return <boxGeometry args={[2, 1.2, 0.1]} />;
      case 'mobile-apps':
        return <boxGeometry args={[0.8, 1.4, 0.1]} />;
      case 'e-commerce':
        return <cylinderGeometry args={[0.8, 0.8, 0.2, 8]} />;
      case 'digital-marketing':
        return <sphereGeometry args={[0.8, 16, 16]} />;
      case 'web-development':
        return <octahedronGeometry args={[1]} />;
      default:
        return <boxGeometry args={[1, 1, 1]} />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'web-design':
        return '#FF6B6B';
      case 'mobile-apps':
        return '#4ECDC4';
      case 'e-commerce':
        return '#45B7D1';
      case 'digital-marketing':
        return '#FFA07A';
      case 'web-development':
        return '#98D8C8';
      default:
        return '#A8E6CF';
    }
  };

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={0.5}>
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        scale={hovered || isHovered ? 1.1 : 1}
      >
        {getProductShape(product.category)}
        <MeshTransmissionMaterial
          color={getCategoryColor(product.category)}
          thickness={0.5}
          roughness={0}
          transmission={0.9}
          ior={1.5}
          chromaticAberration={0.02}
          backside={true}
        />
      </mesh>
      
      {(hovered || isHovered) && (
        <Html position={[0, 1.5, 0]} center>
          <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg shadow-lg">
            <p className="text-sm font-semibold text-gray-800 whitespace-nowrap">
              {product.name}
            </p>
          </div>
        </Html>
      )}
    </Float>
  );
}

export default function Product3DViewer({ product, isHovered = false }: Product3DProps) {
  return (
    <div className="w-full h-64 relative">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        <FloatingProduct product={product} isHovered={isHovered} />
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={2} />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}