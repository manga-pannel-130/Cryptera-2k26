import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
// MeshProps not required; keep imports minimal
import { MeshWobbleMaterial, OrbitControls } from '@react-three/drei';

function AnimatedSphere(props: any) {
  const mesh = useRef<any>(null);
  useFrame((state, delta) => {
    if (mesh.current) {
      mesh.current.rotation.y += delta * 0.3;
      mesh.current.rotation.x += delta * 0.05;
    }
  });

  return (
      <mesh ref={mesh} {...props}>
      <sphereGeometry args={[1.1, 64, 64]} />
      <MeshWobbleMaterial factor={0.3} speed={1.2} color={"#8b5cf6"} roughness={0.05} metalness={0.6} />
    </mesh>
  );
}

export default function GlassySphere() {
  return (
    <div style={{ width: '100%', height: '100%', position: 'absolute', inset: 0, zIndex: 0 }} aria-hidden>
      <Canvas camera={{ position: [0, 0, 4], fov: 50 }} style={{ width: '100%', height: '100%' }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1.0} />
        <AnimatedSphere position={[0, -0.2, 0]} />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
      </Canvas>
    </div>
  );
}
