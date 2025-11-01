"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useTexture } from "@react-three/drei";
import type { Mesh } from "three";

const generateFibonacciSphere = (count: number, radius: number) => {
  const points: [number, number, number][] = [];
  const phi = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i += 1) {
    const y = 1 - (i / (count - 1)) * 2;
    const distance = Math.sqrt(1 - y * y);
    const theta = phi * i;
    const x = Math.cos(theta) * distance;
    const z = Math.sin(theta) * distance;
    points.push([x * radius, y * radius, z * radius]);
  }

  return points;
};

type SphereImageProps = {
  url: string;
  position: [number, number, number];
  onClick: (url: string) => void;
};

const SphereImage = ({ url, position, onClick }: SphereImageProps) => {
  const meshRef = useRef<Mesh>(null);
  const texture = useTexture(url);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.lookAt(0, 0, 0);
      meshRef.current.rotateY(Math.PI);
    }
  });

  return (
    <mesh
      ref={meshRef}
      position={position}
      onClick={(event) => {
        event.stopPropagation();
        onClick(url);
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "";
      }}
    >
      <planeGeometry args={[1.6, 1.6]} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  );
};

type SphereGalleryProps = {
  images: string[];
  onSelect: (src: string) => void;
};

export const SphereGallery = ({ images, onSelect }: SphereGalleryProps) => {
  const positions = useMemo(() => generateFibonacciSphere(images.length, 8), [images.length]);

  return (
    <div className="relative w-full max-w-5xl aspect-square mx-auto overflow-hidden rounded-full border border-white/10 bg-black/40 backdrop-blur-xl shadow-[0_40px_120px_rgba(0,0,0,0.45)]">
      <Canvas camera={{ position: [0, 0, 18], fov: 40 }}>
        <color attach="background" args={["#05070d"]} />
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 5, 5]} intensity={0.6} />
        <directionalLight position={[-5, -3, -5]} intensity={0.4} />
        {images.map((src, index) => (
          <SphereImage key={src} url={src} position={positions[index]} onClick={onSelect} />
        ))}
        <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={0.6} />
      </Canvas>
    </div>
  );
};
