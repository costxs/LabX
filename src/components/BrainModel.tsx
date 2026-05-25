import React from 'react';
import { useGLTF, OrbitControls, Environment, Float } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';

function Model() {
  const gltf = useGLTF('/images/Hitem3d-1779637061169.glb');
  // Center and scale the model depending on its original size
  return (
    <primitive 
      object={gltf.scene} 
      scale={2.5} 
      position={[0, -0.5, 0]} 
      rotation={[0, Math.PI / 2, 0]}
    />
  );
}

export default function BrainModel() {
  return (
    <div className="brain-model-container">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }} className="brain-canvas">
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} />
        <spotLight position={[-10, 10, -5]} intensity={1} />
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
          <Model />
        </Float>
        <Environment preset="studio" />
        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          autoRotate 
          autoRotateSpeed={1.5} 
          maxPolarAngle={Math.PI / 2 + 0.3}
          minPolarAngle={Math.PI / 2 - 0.3}
        />
      </Canvas>
    </div>
  );
}

useGLTF.preload('/images/Hitem3d-1779637061169.glb');
