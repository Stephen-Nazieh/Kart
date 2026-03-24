import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, Float, ContactShadows, MeshDistortMaterial, MeshWobbleMaterial } from '@react-three/drei';
import * as THREE from 'three';

interface Product3DViewerProps {
  productId: string;
  color: string;
}

const KartModel = ({ color }: { color: string }) => {
  const group = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.2;
    }
  });

  return (
    <group ref={group} scale={1.5}>
      {/* Chassis */}
      <mesh position={[0, 0.2, 0]} castShadow>
        <boxGeometry args={[2, 0.3, 1]} />
        <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Seat */}
      <mesh position={[-0.3, 0.5, 0]} castShadow>
        <boxGeometry args={[0.6, 0.6, 0.8]} />
        <meshStandardMaterial color="#18181b" metalness={0.5} roughness={0.5} />
      </mesh>

      {/* Wheels */}
      {[[-0.7, 0.15, 0.6], [-0.7, 0.15, -0.6], [0.7, 0.15, 0.6], [0.7, 0.15, -0.6]].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.25, 0.25, 0.2, 32]} />
          <meshStandardMaterial color="#09090b" roughness={0.8} />
        </mesh>
      ))}

      {/* Steering Column */}
      <mesh position={[0.4, 0.5, 0]} rotation={[0, 0, -Math.PI / 4]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.6]} />
        <meshStandardMaterial color="#3f3f46" />
      </mesh>
      
      {/* Steering Wheel */}
      <mesh position={[0.6, 0.7, 0]} rotation={[0, 0, -Math.PI / 4]} castShadow>
        <torusGeometry args={[0.15, 0.03, 16, 32]} />
        <meshStandardMaterial color="#18181b" />
      </mesh>
    </group>
  );
};

const KnobModel = ({ color }: { color: string }) => {
  const group = useRef<THREE.Group>(null);

  return (
    <group ref={group} scale={2.5}>
      {/* Main Body */}
      <mesh castShadow>
        <cylinderGeometry args={[0.5, 0.5, 0.6, 64]} />
        <meshStandardMaterial color={color} metalness={0.9} roughness={0.1} />
      </mesh>
      
      {/* Top Cap */}
      <mesh position={[0, 0.31, 0]} castShadow>
        <cylinderGeometry args={[0.48, 0.48, 0.05, 64]} />
        <meshStandardMaterial color="#3f3f46" metalness={1} roughness={0.2} />
      </mesh>

      {/* Indicator Dot */}
      <mesh position={[0.35, 0.35, 0]} castShadow>
        <sphereGeometry args={[0.03, 16, 16]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.5} />
      </mesh>

      {/* Knurling Pattern (Simplified) */}
      {Array.from({ length: 32 }).map((_, i) => (
        <mesh 
          key={i} 
          position={[
            Math.cos((i / 32) * Math.PI * 2) * 0.51,
            0,
            Math.sin((i / 32) * Math.PI * 2) * 0.51
          ]}
          rotation={[0, -(i / 32) * Math.PI * 2, 0]}
        >
          <boxGeometry args={[0.02, 0.5, 0.02]} />
          <meshStandardMaterial color="#000000" opacity={0.3} transparent />
        </mesh>
      ))}
    </group>
  );
};

const ArtModel = ({ color }: { color: string }) => {
  const group = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.z = state.clock.getElapsedTime() * 0.2;
    }
  });

  return (
    <group ref={group} scale={2}>
      {/* Main Plate */}
      <mesh castShadow rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1, 1, 0.1, 64]} />
        <meshStandardMaterial color="#18181b" metalness={0.5} roughness={0.8} />
      </mesh>
      
      {/* Radial Pattern */}
      {Array.from({ length: 12 }).map((_, i) => (
        <mesh 
          key={i} 
          position={[0, 0, 0.06]}
          rotation={[0, 0, (i / 12) * Math.PI * 2]}
        >
          <boxGeometry args={[0.02, 1.8, 0.01]} />
          <meshStandardMaterial color="#3f3f46" />
        </mesh>
      ))}

      {/* Floating Spheres */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh position={[0.4, 0.4, 0.15]} castShadow>
          <sphereGeometry args={[0.1, 32, 32]} />
          <meshStandardMaterial color={color} metalness={0.9} roughness={0.1} />
        </mesh>
      </Float>

      <Float speed={3} rotationIntensity={1} floatIntensity={1}>
        <mesh position={[-0.5, -0.2, 0.2]} castShadow>
          <sphereGeometry args={[0.08, 32, 32]} />
          <meshStandardMaterial color={color} metalness={0.9} roughness={0.1} />
        </mesh>
      </Float>
    </group>
  );
};

export const Product3DViewer: React.FC<Product3DViewerProps> = ({ productId, color }) => {
  const renderModel = () => {
    switch (productId) {
      case 'drift-kart-pro':
        return <KartModel color={color} />;
      case 'radial-knobs':
        return <KnobModel color={color} />;
      case 'kinetic-wall-art':
        return <ArtModel color={color} />;
      default:
        return (
          <mesh castShadow>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color={color} />
          </mesh>
        );
    }
  };

  return (
    <div className="w-full h-full bg-zinc-100 dark:bg-zinc-900 rounded-2xl overflow-hidden relative cursor-grab active:cursor-grabbing">
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[4, 3, 5]} fov={40} />
        <Suspense fallback={null}>
          <Environment preset="city" />
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
          
          <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.2}>
            {renderModel()}
          </Float>

          <ContactShadows 
            position={[0, -1, 0]} 
            opacity={0.4} 
            scale={10} 
            blur={2.5} 
            far={4} 
          />
        </Suspense>
        <OrbitControls 
          enablePan={false} 
          minDistance={3} 
          maxDistance={10} 
          makeDefault 
        />
      </Canvas>
      
      <div className="absolute bottom-4 left-4 flex flex-col gap-1 pointer-events-none">
        <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">3D Interactive Preview</span>
        <span className="text-[8px] text-zinc-400 uppercase tracking-tighter">Rotate to explore • Scroll to zoom</span>
      </div>
    </div>
  );
};
