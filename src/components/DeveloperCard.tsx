import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Text, Html, MeshTransmissionMaterial, Icosahedron } from '@react-three/drei';
import * as THREE from 'three';
import { Github, Twitter, Facebook, Instagram, MessageCircle, Send } from 'lucide-react';

export function DeveloperCard() {
    const groupRef = useRef<THREE.Group>(null);

    // Optional: subtle continuous rotation
    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1;
        }
    });

    return (
        <group ref={groupRef} position={[0, 0, 0]}>
            <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
                <group position={[0, 1, 0]}>
                    {/* Futuristic Hologram Core */}
                    <Float speed={3} rotationIntensity={2} floatIntensity={2}>
                        <Icosahedron args={[2, 0]} position={[0, 0.2, -2]}>
                            <MeshTransmissionMaterial
                                backside
                                backsideThickness={1}
                                thickness={0.5}
                                roughness={0.1}
                                transmission={1}
                                ior={1.2}
                                chromaticAberration={0.5}
                                anisotropy={1}
                                color="#d946ef" // Fuchsia neon core
                            />
                        </Icosahedron>

                        {/* Orbiting energy rings */}
                        <mesh position={[0, 0.2, -2]} rotation={[Math.PI / 2, 0, 0]}>
                            <torusGeometry args={[2.5, 0.02, 16, 100]} />
                            <meshBasicMaterial color="#22d3ee" transparent opacity={0.5} />
                        </mesh>
                        <mesh position={[0, 0.2, -2]} rotation={[Math.PI / 3, Math.PI / 4, 0]}>
                            <torusGeometry args={[2.8, 0.01, 16, 100]} />
                            <meshBasicMaterial color="#f472b6" transparent opacity={0.3} />
                        </mesh>
                    </Float>

                    <Text
                        fontSize={0.8}
                        color="#ffffff"
                        anchorX="center"
                        anchorY="middle"
                        position={[0, 0.5, 0]}
                        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfMZhrib2Bg-4.ttf"
                    >
                        Thomas Francis
                    </Text>
                    <Text
                        fontSize={0.3}
                        color="#a0aec0"
                        anchorX="center"
                        anchorY="middle"
                        position={[0, -0.2, 0]}
                        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfMZhrib2Bg-4.ttf"
                    >
                        Fullstack Web Developer & Certified Ethical Hacker & Gamer
                    </Text>
                </group>

                {/* Social Links HTML Overlay */}
                <Html position={[0, -1.5, 0]} center transform distanceFactor={5} zIndexRange={[100, 0]}>
                    <div className="flex flex-wrap justify-center gap-2 md:gap-4 p-2 md:p-4 bg-black/60 backdrop-blur-xl rounded-2xl border border-cyan-500/30 shadow-[0_0_20px_rgba(6,182,212,0.3)] w-[240px] md:w-auto">
                        <a href="https://github.com/Tom2001moT" target="_blank" rel="noreferrer" className="text-gray-300 hover:text-cyan-400 hover:scale-110 transition-all">
                            <Github size={24} />
                        </a>
                        <a href="https://x.com/_thomas_francis" target="_blank" rel="noreferrer" className="text-gray-300 hover:text-cyan-400 hover:scale-110 transition-all">
                            <Twitter size={24} />
                        </a>
                        <a href="https://www.facebook.com/share/14UjB73S5G6/" target="_blank" rel="noreferrer" className="text-gray-300 hover:text-cyan-400 hover:scale-110 transition-all">
                            <Facebook size={24} />
                        </a>
                        <a href="https://www.instagram.com/_th._om._as_?igsh=ZXBsNDh4N2M2MHZz" target="_blank" rel="noreferrer" className="text-gray-300 hover:text-cyan-400 hover:scale-110 transition-all">
                            <Instagram size={24} />
                        </a>
                        <a href="https://wa.me/qr/FKSYLGI7G4NZP1" target="_blank" rel="noreferrer" className="text-gray-300 hover:text-cyan-400 hover:scale-110 transition-all">
                            <MessageCircle size={24} /> {/* Using MessageCircle for WhatsApp placeholder */}
                        </a>
                        <a href="https://t.me/WhiteDeathGaming" target="_blank" rel="noreferrer" className="text-gray-300 hover:text-cyan-400 hover:scale-110 transition-all">
                            <Send size={24} /> {/* Using Send icon as a proxy for Telegram */}
                        </a>
                    </div>
                </Html>
            </Float>
        </group>
    );
}
