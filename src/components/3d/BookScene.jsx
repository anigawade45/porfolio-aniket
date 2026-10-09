import React, { useMemo, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import AntiqueBookModel from './AntiqueBookModel';
import { createDeskWoodTexture } from './bookTextureGenerator';

function DeskSurface() {
    const woodTexture = useMemo(() => createDeskWoodTexture(), []);

    return (
        <mesh
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, -0.28, 0]}
            receiveShadow
        >
            <planeGeometry args={[36, 28]} />
            <meshStandardMaterial
                map={woodTexture}
                roughness={0.85}
                metalness={0.08}
            />
        </mesh>
    );
}

export default function BookScene({ isOpening, onAnimationComplete, onClick }) {
    return (
        <div className="w-full h-full relative cursor-pointer select-none">
            <Canvas
                shadows
                camera={{ position: [0, 2.1, 3.6], fov: 38 }}
                gl={{
                    antialias: true,
                    alpha: true,
                    powerPreference: 'high-performance',
                    toneMapping: THREE.ACESFilmicToneMapping,
                    toneMappingExposure: 1.05
                }}
                className="w-full h-full"
            >
                {/* 1. BALANCED NATURAL SCHOLAR LIGHTING */}
                
                {/* Soft warm ambient room fill */}
                <ambientLight intensity={0.65} color="#ffe8d0" />

                {/* Primary Directional Candlelight Key Light */}
                <directionalLight
                    position={[3.5, 6, 3.5]}
                    intensity={2.2}
                    color="#ffe4b8"
                    castShadow
                    shadow-mapSize-width={2048}
                    shadow-mapSize-height={2048}
                    shadow-bias={-0.0001}
                />

                {/* Overhead Spotlight on Gold Lettering & Filigree */}
                <pointLight
                    position={[0, 3.2, 1.2]}
                    intensity={0.8}
                    distance={8}
                    color="#ffd585"
                />

                {/* Warm Fill Light from Left Edge */}
                <pointLight
                    position={[-3.5, 2.2, 1.5]}
                    intensity={0.55}
                    color="#e09040"
                />

                {/* Soft Backlight for Leather Edge Definition */}
                <directionalLight
                    position={[-1, 4, -3]}
                    intensity={0.65}
                    color="#ffc880"
                />

                <Suspense fallback={null}>
                    {/* 2. DESK TABLETOP (Aligned flush beneath book) */}
                    <DeskSurface />

                    {/* 3. 3D ANTIQUE BOOK MODEL */}
                    <AntiqueBookModel
                        isOpening={isOpening}
                        onAnimationComplete={onAnimationComplete}
                        onClick={onClick}
                    />
                </Suspense>
            </Canvas>
        </div>
    );
}
