import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial } from '@react-three/drei';

const GlobeModel = () => {
    const meshRef = useRef();

    useFrame((state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += delta * 0.15;
            meshRef.current.rotation.x += delta * 0.05;
        }
    });

    return (
        <Sphere ref={meshRef} args={[1, 64, 64]} scale={2.2}>
            <MeshDistortMaterial
                color="#6366f1"
                attach="material"
                distort={0.4}
                speed={2}
                roughness={0.2}
                metalness={0.8}
                emissive="#6366f1"
                emissiveIntensity={0.5}
                toneMapped={false}
            />
        </Sphere>
    );
};


const Globe = () => {
    return (
        <div className="w-full h-full cursor-grab active:cursor-grabbing">
            <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>

                <ambientLight intensity={0.2} />
                <pointLight position={[10, 10, 10]} intensity={2} color="#6366f1" />
                <pointLight position={[-10, -10, -10]} intensity={1} color="#10b981" />
                <spotLight position={[0, 10, 0]} intensity={1} />
                <GlobeModel />
            </Canvas>
        </div>
    );
};


export default Globe;
