import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Box, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

export default function HumanModel() {
  const modelRef = useRef();
  const [hovered, setHovered] = useState(false);
  const [action, setAction] = useState('idle');
  const timeRef = useRef(0);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    timeRef.current = time;

    if (modelRef.current) {
      // Base floating animation
      modelRef.current.position.y = Math.sin(time * 0.5) * 0.2;
      
      // Different animations based on action
      switch(action) {
        case 'idle':
          modelRef.current.rotation.y = Math.sin(time * 0.5) * 0.3;
          break;
        case 'walking':
          modelRef.current.position.x = Math.sin(time * 2) * 0.3;
          modelRef.current.rotation.y = Math.sin(time * 2) * 0.5;
          // Leg animations
          modelRef.current.children[6].rotation.x = Math.sin(time * 4) * 0.5;
          modelRef.current.children[7].rotation.x = -Math.sin(time * 4) * 0.5;
          break;
        case 'drinking':
          const drinkPhase = (time % 4) / 4; // 0 to 1 over 4 seconds
          // Right arm raises glass
          modelRef.current.children[4].rotation.x = 
            drinkPhase < 0.3 ? -drinkPhase * 5 :
            drinkPhase < 0.7 ? -1.5 :
            -1.5 + ((drinkPhase - 0.7) * 5);
          break;
        case 'running':
          modelRef.current.position.x = Math.sin(time * 4) * 0.5;
          modelRef.current.rotation.y = Math.sin(time * 4) * 0.8;
          // Exaggerated leg and arm movements
          modelRef.current.children[3].rotation.x = Math.sin(time * 8) * 0.8;
          modelRef.current.children[4].rotation.x = -Math.sin(time * 8) * 0.8;
          modelRef.current.children[6].rotation.x = Math.sin(time * 8) * 0.8;
          modelRef.current.children[7].rotation.x = -Math.sin(time * 8) * 0.8;
          break;
      }
    }
  });

  // Cycle through animations
  useFrame(() => {
    const cycleTime = 5; // Change animation every 5 seconds
    const currentCycle = Math.floor(timeRef.current / cycleTime) % 4;
    const actions = ['idle', 'walking', 'drinking', 'running'];
    setAction(actions[currentCycle]);
  });

  return (
    <group 
      ref={modelRef} 
      position={[0, 0, 0]}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Head with glass-like material */}
      <Sphere args={[0.5, 32, 32]} position={[0, 2, 0]}>
        <MeshDistortMaterial
          color="#000000"
          emissive="#4a00ff"
          emissiveIntensity={hovered ? 1 : 0.5}
          metalness={0.9}
          roughness={0.1}
          distort={0.2}
          speed={2}
        />
      </Sphere>

      {/* Glass Visor with special effects */}
      <Sphere args={[0.4, 32, 32]} position={[0, 2.1, 0.2]}>
        <meshPhysicalMaterial
          color={new THREE.Color("#4a00ff").multiplyScalar(0.5)}
          metalness={1}
          roughness={0}
          transmission={0.9}
          thickness={0.5}
          opacity={0.3}
          transparent={true}
          envMapIntensity={2}
          clearcoat={1}
          clearcoatRoughness={0.1}
          iridescence={1}
          iridescenceIOR={2}
          sheen={1}
          sheenRoughness={0.5}
          sheenColor={new THREE.Color("#00ffff")}
        />
      </Sphere>

      {/* Body with reactive material */}
      <Box args={[1, 1.5, 0.8]} position={[0, 0.75, 0]}>
        <MeshDistortMaterial
          color="#000000"
          emissive="#4a00ff"
          emissiveIntensity={hovered ? 1 : 0.5}
          metalness={0.9}
          roughness={0.1}
          distort={0.1}
          speed={1}
        />
      </Box>

      {/* Arms with animation support */}
      <Box args={[0.3, 1, 0.3]} position={[-0.65, 1, 0]}>
        <meshStandardMaterial
          color="#000000"
          emissive="#4a00ff"
          emissiveIntensity={hovered ? 1 : 0.5}
          metalness={0.9}
          roughness={0.1}
        />
      </Box>
      <Box args={[0.3, 1, 0.3]} position={[0.65, 1, 0]}>
        <meshStandardMaterial
          color="#000000"
          emissive="#4a00ff"
          emissiveIntensity={hovered ? 1 : 0.5}
          metalness={0.9}
          roughness={0.1}
        />
      </Box>

      {/* Legs with animation support */}
      <Box args={[0.4, 1, 0.4]} position={[-0.3, -0.5, 0]}>
        <meshStandardMaterial
          color="#000000"
          emissive="#4a00ff"
          emissiveIntensity={hovered ? 1 : 0.5}
          metalness={0.9}
          roughness={0.1}
        />
      </Box>
      <Box args={[0.4, 1, 0.4]} position={[0.3, -0.5, 0]}>
        <meshStandardMaterial
          color="#000000"
          emissive="#4a00ff"
          emissiveIntensity={hovered ? 1 : 0.5}
          metalness={0.9}
          roughness={0.1}
        />
      </Box>

      {/* Backpack with glowing effect */}
      <Box args={[0.6, 0.8, 0.4]} position={[0, 0.75, -0.6]}>
        <MeshDistortMaterial
          color="#000000"
          emissive="#4a00ff"
          emissiveIntensity={hovered ? 1 : 0.5}
          metalness={0.9}
          roughness={0.1}
          distort={0.2}
          speed={3}
        />
      </Box>

      {/* Drink prop for drinking animation */}
      {action === 'drinking' && (
        <Box args={[0.1, 0.2, 0.1]} position={[0.8, 1.5, 0.2]}>
          <meshPhysicalMaterial
            color="#00ffff"
            metalness={0}
            roughness={0}
            transmission={0.9}
            thickness={0.5}
            opacity={0.5}
            transparent={true}
          />
        </Box>
      )}
    </group>
  );
}