'use client';
import { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/** Ambient particle network: drifting points with faint connecting lines near the
 *  cursor, plus a slow-rotating wireframe core. No game-like shapes, just texture. */
function Field() {
  const count = 420;
  const group = useRef(null);
  const pointsRef = useRef(null);
  const linesRef = useRef(null);
  const pointer = useRef(new THREE.Vector2(10, 10));

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 16;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;
    }
    return arr;
  }, []);

  const colors = useMemo(() => {
    const palette = [new THREE.Color('#0b0b0c'), new THREE.Color('#46464b'), new THREE.Color('#6b0c15')];
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const c = palette[Math.random() < 0.08 ? 2 : Math.random() < 0.4 ? 1 : 0];
      arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b;
    }
    return arr;
  }, []);

  const lineGeo = useMemo(() => new THREE.BufferGeometry(), []);
  const maxLines = count * 3;
  const linePositions = useMemo(() => new Float32Array(maxLines * 2 * 3), [maxLines]);

  useFrame(({ clock, pointer: ptr }) => {
    const t = clock.getElapsedTime();
    if (group.current) group.current.rotation.y = t * 0.015;
    pointer.current.set(ptr.x * 8, ptr.y * 5);

    const geo = pointsRef.current?.geometry;
    if (!geo) return;
    const pos = geo.attributes.position.array;
    let li = 0;
    const px = pointer.current.x, py = pointer.current.y;
    for (let i = 0; i < count; i++) {
      const ix = i * 3;
      const x = positions[ix] + Math.sin(t * 0.3 + i) * 0.15;
      const y = positions[ix + 1] + Math.cos(t * 0.25 + i) * 0.15;
      const z = positions[ix + 2];
      pos[ix] = x; pos[ix + 1] = y; pos[ix + 2] = z;
      const d = Math.hypot(x - px, y - py);
      if (d < 3.2 && li < maxLines - 1) {
        linePositions[li * 6] = x; linePositions[li * 6 + 1] = y; linePositions[li * 6 + 2] = z;
        linePositions[li * 6 + 3] = px; linePositions[li * 6 + 4] = py; linePositions[li * 6 + 5] = 0;
        li++;
      }
    }
    geo.attributes.position.needsUpdate = true;
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions.subarray(0, li * 6), 3));
    lineGeo.attributes.position.needsUpdate = true;
    if (linesRef.current) linesRef.current.geometry = lineGeo;
  });

  return (
    <group ref={group}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.055} vertexColors transparent opacity={0.65} sizeAttenuation depthWrite={false} />
      </points>
      <lineSegments ref={linesRef}>
        <bufferGeometry />
        <lineBasicMaterial color="#46464b" transparent opacity={0.14} />
      </lineSegments>
    </group>
  );
}

function Core() {
  const ref = useRef(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (!ref.current) return;
    ref.current.rotation.y = t * 0.18;
    ref.current.rotation.x = t * 0.09;
    ref.current.position.y = Math.sin(t * 0.6) * 0.3;
  });
  return (
    <mesh ref={ref} position={[3.2, 0.4, -3]}>
      <icosahedronGeometry args={[1.6, 1]} />
      <meshBasicMaterial color="#0b0b0c" wireframe transparent opacity={0.22} />
    </mesh>
  );
}

function Rig() {
  const { camera } = useThree();
  useFrame((state) => {
    camera.position.x += (state.pointer.x * 0.6 - camera.position.x) * 0.02;
    camera.position.y += (state.pointer.y * 0.4 - camera.position.y) * 0.02;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function Scene() {
  return (
    <Canvas camera={{ position: [0, 0, 7], fov: 45 }} gl={{ antialias: true, alpha: true }} dpr={[1, 1.75]}>
      <Rig />
      <Field />
      <Core />
    </Canvas>
  );
}
