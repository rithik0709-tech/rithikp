import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, OrbitControls, Sphere, Box } from '@react-three/drei';
import * as THREE from 'three';
import HumanModel from './HumanModel';

function FloatingShapes() {
  const groupRef = useRef();
  const sphereRef = useRef();
  const boxRef = useRef();
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    if (groupRef.current) {
      groupRef.current.rotation.y = time * 0.1;
    }
    
    if (sphereRef.current) {
      sphereRef.current.position.y = Math.sin(time) * 0.5;
      sphereRef.current.rotation.x = time * 0.5;
      sphereRef.current.rotation.z = time * 0.3;
    }
    
    if (boxRef.current) {
      boxRef.current.position.y = Math.cos(time) * 0.5;
      boxRef.current.rotation.x = time * 0.3;
      boxRef.current.rotation.z = time * 0.5;
    }
  });

  return (
    <group ref={groupRef}>
      <group ref={sphereRef} position={[3, 0, 0]}>
        <Sphere args={[1, 32, 32]}>
          <meshStandardMaterial
            color="#000000"
            emissive="#4a00ff"
            emissiveIntensity={2}
            metalness={0.9}
            roughness={0.1}
            wireframe
          />
        </Sphere>
      </group>
      
      <group ref={boxRef} position={[-3, 0, 0]}>
        <Box args={[1.5, 1.5, 1.5]}>
          <meshStandardMaterial
            color="#000000"
            emissive="#00ffff"
            emissiveIntensity={2}
            metalness={0.9}
            roughness={0.1}
            wireframe
          />
        </Box>
      </group>
    </group>
  );
}

function ParticleField() {
  const particlesRef = useRef();
  
  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
    }
  });

  const particleCount = 1000;
  const positions = new Float32Array(particleCount * 3);
  
  for (let i = 0; i < particleCount; i++) {
    const radius = 20 + Math.random() * 15;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.random() * Math.PI * 2;
    
    positions[i * 3] = radius * Math.sin(theta) * Math.cos(phi);
    positions[i * 3 + 1] = radius * Math.sin(theta) * Math.sin(phi);
    positions[i * 3 + 2] = radius * Math.cos(theta);
  }

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.15}
        color="#00ffff"
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
}

function WaveField() {
  const meshRef = useRef();
  const geometry = new THREE.PlaneGeometry(100, 100, 50, 50);
  
  useFrame(({ clock }) => {
    const positions = geometry.attributes.position.array;
    const time = clock.getElapsedTime();
    
    for (let i = 0; i < positions.length; i += 3) {
      const x = positions[i];
      const z = positions[i + 2];
      positions[i + 1] = Math.sin((x + time) * 0.3) * Math.cos((z + time) * 0.3) * 2;
    }
    
    geometry.attributes.position.needsUpdate = true;
  });

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -10, 0]}>
      <primitive object={geometry} />
      <meshStandardMaterial
        color="#000000"
        emissive="#4a00ff"
        wireframe
        transparent
        opacity={0.3}
      />
    </mesh>
  );
}

export default function Background3D() {
  return (
    <div className="fixed inset-0 -z-10 bg-black">
      <Canvas camera={{ position: [0, 0, 15], fov: 60 }}>
        <OrbitControls 
          enableZoom={false} 
          autoRotate 
          autoRotateSpeed={0.3}
          maxPolarAngle={Math.PI / 1.5}
          minPolarAngle={Math.PI / 3}
        />
        <Stars 
          radius={100} 
          depth={50} 
          count={5000} 
          factor={4} 
          saturation={0}
          fade 
          speed={1.5}
        />
        <ambientLight intensity={0.2} />
        <spotLight
          position={[10, 10, 10]}
          angle={0.3}
          penumbra={1}
          intensity={1}
          color="#4a00ff"
        />
        <spotLight
          position={[-10, -10, -10]}
          angle={0.3}
          penumbra={1}
          intensity={1}
          color="#00ffff"
        />
        <fog attach="fog" args={["#000000", 8, 30]} />
        <FloatingShapes />
        <ParticleField />
        <WaveField />
        <HumanModel />
      </Canvas>
    </div>
  );
}