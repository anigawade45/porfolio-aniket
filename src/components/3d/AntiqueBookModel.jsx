import React, { useRef, useMemo, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createCoverTextures, createPaperBlockTexture } from './bookTextureGenerator';

export default function AntiqueBookModel({ isOpening, onAnimationComplete, onClick }) {
    const hingeRef = useRef();
    const rootRef = useRef();
    const animationProgress = useRef(0);
    const completionCalled = useRef(false);
    
    // Capture dynamic pose when opening starts to avoid snapping
    const startPos = useRef(new THREE.Vector3(0, -0.12, 0));
    const startRot = useRef(new THREE.Euler(-1.14, -0.16, 0.20));
    const hasCapturedStart = useRef(false);

    const [hovered, setHovered] = useState(false);

    // Reset animation state when isOpening returns to false (re-closing the book)
    useEffect(() => {
        if (!isOpening) {
            animationProgress.current = 0;
            completionCalled.current = false;
            hasCapturedStart.current = false;

            if (hingeRef.current) {
                hingeRef.current.rotation.y = 0;
            }
        }
    }, [isOpening]);

    // Generate procedural textures once
    const { coverTextures, paperTexture } = useMemo(() => {
        return {
            coverTextures: createCoverTextures(),
            paperTexture: createPaperBlockTexture()
        };
    }, []);

    // Frame-by-frame smooth 3D cover opening physics
    useFrame((state, delta) => {
        if (!hingeRef.current || !rootRef.current) return;

        // Subtle organic breathing hover on idle
        if (!isOpening) {
            const time = state.clock.getElapsedTime();
            const targetY = hovered ? 0.04 : -0.12;
            const targetRotX = hovered ? -1.06 : -1.14;
            const targetRotY = hovered ? -0.10 : -0.16;
            const targetRotZ = hovered ? 0.25 : 0.20;

            rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, targetY + Math.sin(time * 1.5) * 0.012, 0.08);
            rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetRotX, 0.08);
            rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetRotY, 0.08);
            rootRef.current.rotation.z = THREE.MathUtils.lerp(rootRef.current.rotation.z, targetRotZ, 0.08);
            return;
        }

        // Capture actual initial pose on the very first opening frame
        if (!hasCapturedStart.current) {
            startPos.current.copy(rootRef.current.position);
            startRot.current.copy(rootRef.current.rotation);
            hasCapturedStart.current = true;
        }

        // Opening animation sequence
        if (animationProgress.current < 1) {
            animationProgress.current = Math.min(1, animationProgress.current + delta * 0.65);
            
            // Cubic ease out curve
            const t = animationProgress.current;
            const easeOut = 1 - Math.pow(1 - t, 3);

            // Rotate front cover around spine hinge (0 to -176 degrees)
            const targetAngle = -Math.PI * 0.98 * easeOut;
            hingeRef.current.rotation.y = targetAngle;

            // Camera/Book stage centers and levels out as it opens smoothly from captured start pose
            rootRef.current.rotation.x = THREE.MathUtils.lerp(startRot.current.x, -0.12, easeOut);
            rootRef.current.rotation.y = THREE.MathUtils.lerp(startRot.current.y, 0, easeOut);
            rootRef.current.rotation.z = THREE.MathUtils.lerp(startRot.current.z, 0, easeOut);
            
            rootRef.current.position.x = THREE.MathUtils.lerp(startPos.current.x, 0.65, easeOut);
            rootRef.current.position.y = THREE.MathUtils.lerp(startPos.current.y, 0.1, easeOut);
            rootRef.current.position.z = THREE.MathUtils.lerp(startPos.current.z, 0.6, easeOut);

            // Trigger completion exactly once when animation completes
            if (animationProgress.current >= 1 && !completionCalled.current) {
                completionCalled.current = true;
                onAnimationComplete?.();
            }
        }
    });

    const coverWidth = 2.4;
    const coverHeight = 3.3;
    const coverDepth = 0.08;
    const paperBlockDepth = 0.42;

    // Materials
    const leatherBackMaterial = useMemo(() => {
        return new THREE.MeshStandardMaterial({
            color: '#2e180c',
            roughness: 0.82,
            metalness: 0.12
        });
    }, []);

    const paperBlockMaterial = useMemo(() => {
        return new THREE.MeshStandardMaterial({
            map: paperTexture,
            roughness: 0.90,
            metalness: 0.02
        });
    }, [paperTexture]);

    const frontCoverFaceMaterial = useMemo(() => {
        return new THREE.MeshStandardMaterial({
            map: coverTextures.colorTexture,
            bumpMap: coverTextures.bumpTexture,
            bumpScale: 0.04,
            roughnessMap: coverTextures.roughTexture,
            roughness: 0.65,
            metalness: 0.35
        });
    }, [coverTextures]);

    const innerCoverMaterial = useMemo(() => {
        return new THREE.MeshStandardMaterial({
            color: '#241309',
            roughness: 0.88,
            metalness: 0.05
        });
    }, []);

    return (
        <group
            ref={rootRef}
            position={[0, -0.12, 0]}
            rotation={[-1.14, -0.16, 0.20]}
            scale={1.25}
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
            onClick={(event) => {
                event.stopPropagation();
                if (!isOpening) {
                    onClick?.();
                }
            }}
        >
            {/* 1. BACK LEATHER COVER */}
            <mesh position={[0, 0, 0]} castShadow receiveShadow material={leatherBackMaterial}>
                <boxGeometry args={[coverWidth, coverHeight, coverDepth]} />
            </mesh>

            {/* 2. ROUNDED LEATHER SPINE */}
            <group position={[-coverWidth / 2, 0, paperBlockDepth / 2 + 0.02]}>
                {/* Curved Spine Hull */}
                <mesh
                    rotation={[0, 0, 0]}
                    position={[0, 0, 0]}
                    castShadow
                    material={leatherBackMaterial}
                >
                    <cylinderGeometry
                        args={[
                            paperBlockDepth / 2 + 0.03,
                            paperBlockDepth / 2 + 0.03,
                            coverHeight,
                            24,
                            1,
                            false,
                            Math.PI * 0.5,
                            Math.PI
                        ]}
                    />
                </mesh>

                {/* 5 Raised Spine Cord Ribs */}
                {[-1.1, -0.55, 0, 0.55, 1.1].map((yPos, idx) => (
                    <mesh key={idx} position={[-0.03, yPos, 0]} castShadow>
                        <boxGeometry args={[0.07, 0.05, paperBlockDepth + 0.06]} />
                        <meshStandardMaterial color="#3a1e0f" roughness={0.7} />
                    </mesh>
                ))}
            </group>

            {/* 3. THICK AGED PAPER BLOCK */}
            <mesh
                position={[0.04, 0, paperBlockDepth / 2 + coverDepth / 2]}
                castShadow
                receiveShadow
                material={paperBlockMaterial}
            >
                <boxGeometry args={[coverWidth - 0.12, coverHeight - 0.12, paperBlockDepth]} />
            </mesh>

            {/* Under-Cover Top Parchment Leaf */}
            <mesh position={[0.04, 0, paperBlockDepth + coverDepth / 2 + 0.002]}>
                <planeGeometry args={[coverWidth - 0.14, coverHeight - 0.14]} />
                <meshStandardMaterial color="#f4ebdb" roughness={0.9} />
            </mesh>

            {/* 4. HINGED FRONT COVER (Pivots around Left Spine Edge) */}
            <group
                ref={hingeRef}
                position={[-coverWidth / 2, 0, paperBlockDepth + coverDepth + 0.008]}
            >
                {/* Front Face of the Cover (Occupies local Z from 0 to coverDepth) */}
                <mesh
                    position={[coverWidth / 2, 0, coverDepth / 2]}
                    castShadow
                    material={frontCoverFaceMaterial}
                >
                    <boxGeometry args={[coverWidth, coverHeight, coverDepth]} />
                </mesh>

                {/* Inner Face of Front Cover (At z = 0.001 with rotation [0, PI, 0] for correct outward normal) */}
                <mesh
                    position={[coverWidth / 2, 0, 0.001]}
                        rotation={[0, Math.PI, 0]}
                    material={innerCoverMaterial}
                >
                    <planeGeometry args={[coverWidth - 0.02, coverHeight - 0.02]} />
                </mesh>
            </group>
        </group>
    );
}
