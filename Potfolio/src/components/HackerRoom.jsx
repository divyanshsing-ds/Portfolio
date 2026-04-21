import React, { useRef } from 'react';
import { useGLTF, useTexture, Html } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import gsap from 'gsap';

const HackerRoom = (props) => {
  const groupRef = useRef();
  const { nodes, materials } = useGLTF('/scene.gltf');
  const screenTexture = useTexture('/assets/terminal.png');

  useFrame((state) => {
    if (!groupRef.current) return;

    // Subtle mouse follow effect
    const { x, y } = state.mouse;
    gsap.to(groupRef.current.rotation, {
      y: (x * 0.2) - Math.PI,
      x: (y * 0.1) + 0.4,
      duration: 1,
      ease: 'power2.out'
    });
  });

  return (
    <group ref={groupRef} {...props} dispose={null}>
      <mesh
        name="screen_screens_0"
        castShadow
        receiveShadow
        geometry={nodes.screen_screens_0.geometry}
      >
        <meshStandardMaterial
          map={screenTexture}
          emissive="#00FF9C"
          emissiveIntensity={0.3}
          color="#0A0A0A"
          toneMapped={false}
        />
        <Html
          transform
          distanceFactor={3.6}
          position={[0, 15, -1]}
          rotation={[0, 0, 0]}
        >
          <div className="w-[300px] h-[200px] bg-black/60 backdrop-blur-sm p-4 border border-[#00FF9C]/20 rounded-md font-mono text-[12px] text-[#00FF9C] shadow-[0_0_20px_rgba(0,255,156,0.1)] flex flex-col gap-1 select-none pointer-events-none">
            <div className="flex justify-between border-b border-[#00FF9C]/20 pb-1 mb-2 opacity-50">
              <span>TERMINAL v1.0</span>
              <span>127.0.0.1</span>
            </div>
            <p className="opacity-80">system.boot()</p>
            <p className="opacity-80">drive.mount('/dev/portfolio')</p>
            <p className="text-white mt-1 animate-pulse font-bold">WELCOME_DIVYANSH</p>
            <p className="mt-auto text-[8px] opacity-30 italic">Authenticated Session_</p>
          </div>
        </Html>
      </mesh>

      <mesh
        name="screen_glass_glass_0"
        castShadow
        receiveShadow
        geometry={nodes.screen_glass_glass_0.geometry}
      >
        <meshStandardMaterial color="#00FF9C" transparent opacity={0.1} roughness={0} metalness={0.5} />
      </mesh>
      <mesh
        name="table_table_mat_0"
        castShadow
        receiveShadow
        geometry={nodes.table_table_mat_0.geometry}
      >
        <meshStandardMaterial color="#5D4037" roughness={0.7} metalness={0.1} />
      </mesh>
      <mesh
        name="computer_computer_mat_0"
        castShadow
        receiveShadow
        geometry={nodes.computer_computer_mat_0.geometry}
      >
        <meshStandardMaterial color="#C9BFA9" roughness={0.9} metalness={0} />
      </mesh>
      <mesh
        name="server_server_mat_0"
        castShadow
        receiveShadow
        geometry={nodes.server_server_mat_0.geometry}
      >
        <meshStandardMaterial color="#A89F8A" roughness={0.9} metalness={0} />
      </mesh>
      <mesh
        name="vhs_vhsPlayer_mat_0"
        castShadow
        receiveShadow
        geometry={nodes.vhs_vhsPlayer_mat_0.geometry}
      >
        <meshStandardMaterial color="#C9BFA9" roughness={0.9} metalness={0} />
      </mesh>
      <mesh
        name="shelf_stand_mat_0"
        castShadow
        receiveShadow
        geometry={nodes.shelf_stand_mat_0.geometry}
      >
        <meshStandardMaterial color="#A89F8A" roughness={0.9} metalness={0} />
      </mesh>
      <mesh
        name="keyboard_mat_mat_mat_0"
        castShadow
        receiveShadow
        geometry={nodes.keyboard_mat_mat_mat_0.geometry}
      >
        <meshStandardMaterial color="#C9BFA9" roughness={0.9} metalness={0} />
      </mesh>
      <mesh
        name="arm_arm_mat_0"
        castShadow
        receiveShadow
        geometry={nodes.arm_arm_mat_0.geometry}
      >
        <meshStandardMaterial color="#A89F8A" roughness={0.9} metalness={0} />
      </mesh>
      <mesh
        name="Tv_tv_mat_0"
        castShadow
        receiveShadow
        geometry={nodes.Tv_tv_mat_0.geometry}
      >
        <meshStandardMaterial color="#C9BFA9" roughness={0.9} metalness={0} />
      </mesh>
      <mesh
        name="Cables_cables_mat_0"
        castShadow
        receiveShadow
        geometry={nodes.Cables_cables_mat_0.geometry}
      >
        <meshStandardMaterial color="#2d2a24" roughness={0.5} metalness={0} />
      </mesh>
      <mesh
        name="props_props_mat_0"
        castShadow
        receiveShadow
        geometry={nodes.props_props_mat_0.geometry}
      >
        <meshStandardMaterial color="#C9BFA9" roughness={0.9} metalness={0} />
      </mesh>
      <mesh
        name="Ground_ground_mat_0"
        castShadow
        receiveShadow
        geometry={nodes.Ground_ground_mat_0.geometry}
      >
        <meshStandardMaterial color="#1a1a1a" roughness={0.9} metalness={0} />
      </mesh>
      <mesh
        name="peripherals_key_mat_0"
        castShadow
        receiveShadow
        geometry={nodes.peripherals_key_mat_0.geometry}
      >
        <meshStandardMaterial color="#A89F8A" roughness={0.9} metalness={0} emissive="#00FF9C" emissiveIntensity={0.3} />
      </mesh>
    </group>
  );
};

useGLTF.preload('/scene.gltf');
useTexture.preload('/assets/terminal.png');

export default HackerRoom;

