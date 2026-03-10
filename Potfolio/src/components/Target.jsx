import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import gsap from 'gsap'
import { useEffect } from 'react'
import { Float } from '@react-three/drei'

const Target = (props) => {
    const targetRef = useRef()

    useEffect(() => {
        gsap.to(targetRef.current.position, {
            y: targetRef.current.position.y + 0.5,
            duration: 1.5,
            repeat: -1,
            yoyo: true
        })
    }, [])

    return (
        <group {...props} ref={targetRef}>
            <Float speed={2} rotationIntensity={2}>
                <mesh rotation={[0, Math.PI / 5, 0]} scale={1.5}>
                    <icosahedronGeometry args={[1, 1]} />
                    <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={1} roughness={0} metalness={1} />

                </mesh>
            </Float>
        </group>
    )
}

export default Target
