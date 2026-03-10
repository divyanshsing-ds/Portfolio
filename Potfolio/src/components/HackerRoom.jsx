import React from 'react';
import { useGLTF, useTexture } from '@react-three/drei';

const HackerRoom = (props) => {
  const { nodes, materials } = useGLTF('/scene.gltf');
  const screenTexture = useTexture('/assets/terminal.png');

  return (
    <group {...props} dispose={null}>
      <mesh
        name="screen_screens_0"
        castShadow
        receiveShadow
        geometry={nodes.screen_screens_0.geometry}
      >
        <meshStandardMaterial map={screenTexture} emissive={screenTexture} emissiveIntensity={0.5} toneMapped={false} />
      </mesh>

      <mesh
        name="screen_glass_glass_0"
        castShadow
        receiveShadow
        geometry={nodes.screen_glass_glass_0.geometry}
      >
        <meshStandardMaterial color="#6366f1" transparent opacity={0.2} roughness={0} metalness={1} />
      </mesh>
      <mesh
        name="table_table_mat_0"
        castShadow
        receiveShadow
        geometry={nodes.table_table_mat_0.geometry}
      >
        <meshStandardMaterial color="#111" roughness={0.2} metalness={0.8} />
      </mesh>
      <mesh
        name="computer_computer_mat_0"
        castShadow
        receiveShadow
        geometry={nodes.computer_computer_mat_0.geometry}
      >
        <meshStandardMaterial color="#222" roughness={0.1} metalness={1} />
      </mesh>
      <mesh
        name="server_server_mat_0"
        castShadow
        receiveShadow
        geometry={nodes.server_server_mat_0.geometry}
      >
        <meshStandardMaterial color="#333" roughness={0.3} metalness={0.7} />
      </mesh>
      <mesh
        name="vhs_vhsPlayer_mat_0"
        castShadow
        receiveShadow
        geometry={nodes.vhs_vhsPlayer_mat_0.geometry}
      >
        <meshStandardMaterial color="#111" roughness={0.1} metalness={1} />
      </mesh>
      <mesh
        name="shelf_stand_mat_0"
        castShadow
        receiveShadow
        geometry={nodes.shelf_stand_mat_0.geometry}
      >
        <meshStandardMaterial color="#222" roughness={0.4} metalness={0.6} />
      </mesh>
      <mesh
        name="keyboard_mat_mat_mat_0"
        castShadow
        receiveShadow
        geometry={nodes.keyboard_mat_mat_mat_0.geometry}
      >
        <meshStandardMaterial color="#111" roughness={0} metalness={1} />
      </mesh>
      <mesh
        name="arm_arm_mat_0"
        castShadow
        receiveShadow
        geometry={nodes.arm_arm_mat_0.geometry}
      >
        <meshStandardMaterial color="#222" roughness={0.2} metalness={0.8} />
      </mesh>
      <mesh
        name="Tv_tv_mat_0"
        castShadow
        receiveShadow
        geometry={nodes.Tv_tv_mat_0.geometry}
      >
        <meshStandardMaterial color="#111" roughness={0.1} metalness={0.9} />
      </mesh>
      <mesh
        name="Cables_cables_mat_0"
        castShadow
        receiveShadow
        geometry={nodes.Cables_cables_mat_0.geometry}
      >
        <meshStandardMaterial color="#000" roughness={0.5} metalness={0.5} />
      </mesh>
      <mesh
        name="props_props_mat_0"
        castShadow
        receiveShadow
        geometry={nodes.props_props_mat_0.geometry}
      >
        <meshStandardMaterial color="#333" roughness={0.2} metalness={0.8} />
      </mesh>
      <mesh
        name="Ground_ground_mat_0"
        castShadow
        receiveShadow
        geometry={nodes.Ground_ground_mat_0.geometry}
      >
        <meshStandardMaterial color="#050505" roughness={0.1} metalness={0.9} />
      </mesh>
      <mesh
        name="peripherals_key_mat_0"
        castShadow
        receiveShadow
        geometry={nodes.peripherals_key_mat_0.geometry}
      >
        <meshStandardMaterial color="#6366f1" roughness={0.1} metalness={0.9} emissive="#6366f1" emissiveIntensity={0.2} />
      </mesh>
    </group>
  );
};

useGLTF.preload('/scene.gltf');
useTexture.preload('/assets/terminal.png');

export default HackerRoom;

