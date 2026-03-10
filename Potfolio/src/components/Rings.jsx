import { useTexture } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { Float } from '@react-three/drei';

const Rings = (props) => {
    const ringsRef = useRef([]);
    const texture = useTexture('textures/rings.png');

    useFrame((state, delta) => {
        ringsRef.current.forEach((ring, index) => {
            ring.rotation.y += delta * (0.2 + index * 0.1);
            ring.rotation.x += delta * (0.1 + index * 0.05);
        });
    });

    return (
        <Float floatIntensity={1} speed={2}>
            <group {...props}>
                {[0, 1, 2, 3].map((index) => (
                    <mesh key={index} ref={(el) => (ringsRef.current[index] = el)} position={[0, 0, 0]}>
                        <torusGeometry args={[3.5 + index * 0.5, 0.05, 16, 100]} />
                        <meshStandardMaterial color={index % 2 === 0 ? '#6366f1' : '#10b981'} roughness={0.3} metalness={0.7} emissive={index % 2 === 0 ? '#6366f1' : '#10b981'} emissiveIntensity={0.2} />

                    </mesh>
                ))}
            </group>
        </Float>
    );
};

export default Rings;
