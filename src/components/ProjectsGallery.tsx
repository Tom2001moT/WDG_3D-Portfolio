import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Float, Text, Line } from '@react-three/drei';
import * as THREE from 'three';
import { useGithubRepos } from '../hooks/useGithubRepos';
import type { Repository } from '../hooks/useGithubRepos';

interface ProjectNodeProps {
    repo: Repository;
    position: [number, number, number];
}

function ProjectNode({ repo, position }: ProjectNodeProps) {
    const meshRef = useRef<THREE.Mesh>(null);
    const [hovered, setHovered] = useState(false);

    useFrame((_, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.x += delta * 0.2;
            meshRef.current.rotation.y += delta * 0.3;

            // Scale animation on hover
            const baseScale = repo.name === 'FreshtoCook' ? 1.5 : 1;
            const targetScale = hovered ? baseScale * 1.2 : baseScale;
            meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
        }
    });

    const isFeatured = repo.name === 'FreshtoCook';
    // FreshToCook gets a vibrant neon pink/magenta. Others get neon cyan.
    const defaultColor = isFeatured ? '#ec4899' : '#0891b2'; // Pink vs Dark Cyan
    const hoverColor = isFeatured ? '#f472b6' : '#22d3ee'; // Light Pink vs Bright Cyan
    const emissiveColor = isFeatured ? '#db2777' : '#06b6d4'; // Deep Pink vs Cyan
    const emissiveIntensity = isFeatured ? 3 : 1.5;

    return (
        <>
            {/* High-tech connection line to the core */}
            <Line
                points={[[0, 0, 0], position]}
                color={hovered || isFeatured ? hoverColor : "#2a2a40"}
                opacity={hovered || isFeatured ? 0.6 : 0.2}
                transparent
                lineWidth={hovered ? 2 : 1}
            />

            <group position={position}>
                <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
                    <mesh
                        ref={meshRef}
                        onPointerOver={() => setHovered(true)}
                        onPointerOut={() => setHovered(false)}
                        onClick={() => window.open(repo.html_url, '_blank')}
                    >
                        {isFeatured ? (
                            <icosahedronGeometry args={[0.6, 0]} /> // Special richer shape for featured
                        ) : (
                            <octahedronGeometry args={[0.5, 0]} />
                        )}
                        <meshStandardMaterial
                            color={hovered ? hoverColor : defaultColor}
                            wireframe={!hovered && !isFeatured} // Featured is solid by default
                            emissive={hovered || isFeatured ? hoverColor : emissiveColor}
                            emissiveIntensity={hovered ? emissiveIntensity * 1.5 : emissiveIntensity}
                        />
                    </mesh>

                    {/* Add energy rings to featured project */}
                    {isFeatured && (
                        <>
                            <mesh rotation={[Math.PI / 2, 0, 0]}>
                                <torusGeometry args={[1, 0.02, 16, 100]} />
                                <meshBasicMaterial color="#f472b6" transparent opacity={0.6} />
                            </mesh>
                            <mesh rotation={[0, Math.PI / 4, 0]}>
                                <torusGeometry args={[1.2, 0.015, 16, 100]} />
                                <meshBasicMaterial color="#ec4899" transparent opacity={0.4} />
                            </mesh>
                        </>
                    )}

                    {/* Always display project name */}
                    <Text
                        position={[0, isFeatured ? -1.0 : -0.8, 0]}
                        fontSize={isFeatured ? 0.35 : 0.25}
                        color={hovered || isFeatured ? hoverColor : '#ffffff'}
                        anchorX="center"
                        anchorY="middle"
                        outlineWidth={0.02}
                        outlineColor="#000000"
                    >
                        {repo.name}
                    </Text>


                    {hovered && (
                        <Html position={[0, 0.8, 0]} center zIndexRange={[100, 0]}>
                            <div className="bg-black/80 backdrop-blur-xl text-white p-3 rounded-xl border border-cyan-500/50 w-56 shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all">
                                <h3 className="font-bold text-sm text-cyan-300 truncate">{repo.name}</h3>
                                {repo.description && (
                                    <p className="text-xs text-gray-300 mt-1 line-clamp-2">{repo.description}</p>
                                )}
                                <div className="flex items-center gap-2 mt-2 text-xs text-cyan-400">
                                    {repo.language && <span className="px-1.5 py-0.5 bg-cyan-900/40 rounded border border-cyan-500/30">{repo.language}</span>}
                                    <span>★ {repo.stargazers_count}</span>
                                </div>
                            </div>
                        </Html>
                    )}
                </Float>
            </group>
        </>
    );
}

export function ProjectsGallery() {
    const { repos, loading, error } = useGithubRepos('Tom2001moT');
    const groupRef = useRef<THREE.Group>(null);

    // Rotate the entire gallery slowly
    useFrame((_, delta) => {
        if (groupRef.current) {
            groupRef.current.rotation.y += delta * 0.05;
        }
    });

    if (loading || error || repos.length === 0) return null;

    // Scale radius based on number of projects (roughly 1 unit of radius per 4 projects, minimum 4)
    const radius = Math.max(4, repos.length * 0.4);

    return (
        <group ref={groupRef} position={[0, 0, 0]}>
            {repos.map((repo, index) => {
                const angle = (index / repos.length) * Math.PI * 2;
                const x = Math.cos(angle) * radius;
                const z = Math.sin(angle) * radius;
                // Vary Y slightly for visual interest
                const y = Math.sin(index * 2) * 1.5;

                return (
                    <ProjectNode
                        key={repo.id}
                        repo={repo}
                        position={[x, y, z]}
                    />
                );
            })}
        </group>
    );
}
