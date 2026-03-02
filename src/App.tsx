import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { OrbitControls, Stars, ContactShadows, Environment, Sparkles, Grid } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette, ChromaticAberration, Noise } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import { DeveloperCard } from './components/DeveloperCard'
import { ProjectsGallery } from './components/ProjectsGallery'
import { Navbar } from './components/Navbar'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AboutUs } from './pages/AboutUs'
import { ContactMe } from './pages/ContactMe'
import { Footer } from './components/Footer'
import { AnimatePresence } from 'framer-motion'
import { useThree } from '@react-three/fiber'
import { useEffect } from 'react'

// Helper component to handle responsive camera positioning
function ResponsiveCamera() {
  const { camera, size } = useThree();

  useEffect(() => {
    // If screen is narrow (mobile portrait), move camera back to prevent overlapping
    if (size.width < 768) {
      camera.position.set(0, 2, 18);
    } else {
      camera.position.set(0, 2, 12);
    }
  }, [camera, size.width]);

  return null;
}


function App() {
  const location = useLocation();

  return (
    <div className="w-full h-full bg-neutral-950 font-sans relative overflow-hidden">
      <Navbar />

      {/* HTML Page Routes overlaying the 3D canvas */}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<div />} /> {/* Empty div to handle the route, 3D handles visuals */}
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<ContactMe />} />
        </Routes>
      </AnimatePresence>

      <Footer />

      <Canvas
        camera={{ position: [0, 2, 12], fov: 45 }}
        dpr={[1, 2]} /* Optimize pixel ratio for devices */
        gl={{ antialias: true }}
      >
        <color attach="background" args={['#030014']} /> {/* Deep space violet/black */}

        <Suspense fallback={null}>
          <ResponsiveCamera />
          <Environment preset="city" />
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />

          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

          {/* We only want developer card and gallery clearly visible on Home */}
          {location.pathname === '/' && (
            <>
              <DeveloperCard />
              <ProjectsGallery />
            </>
          )}

          <ContactShadows position={[0, -3.5, 0]} opacity={0.4} scale={20} blur={2} far={4} />

          <Grid
            position={[0, -3.4, 0]}
            infiniteGrid
            fadeDistance={50}
            fadeStrength={5}
            cellSize={0.6}
            sectionSize={3}
            cellColor="#0ea5e9"    // Cyan cell color
            sectionColor="#8b5cf6" // Purple section color
          />

          <Sparkles count={400} scale={30} size={2} speed={0.4} opacity={0.4} color="#38bdf8" />

          <EffectComposer>
            <Bloom luminanceThreshold={0.15} mipmapBlur intensity={1.5} />
            <ChromaticAberration
              blendFunction={BlendFunction.NORMAL}
              offset={[0.002, 0.002] as any}
            />
            <Noise opacity={0.05} />
            <Vignette eskil={false} offset={0.1} darkness={1.1} />
          </EffectComposer>

          <OrbitControls
            enablePan={false}
            enableZoom={true}
            minDistance={5}
            maxDistance={30}
            maxPolarAngle={Math.PI / 2 + 0.1} // Allow looking slightly below the horizon
          />
        </Suspense>
      </Canvas>

      {/* Optional HTML Loading Overlay/Instructions */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 text-white/50 text-sm tracking-widest pointer-events-none z-50">
        DRAG TO ROTATE &bull; SCROLL TO ZOOM
      </div>
    </div>
  )
}

export default App
