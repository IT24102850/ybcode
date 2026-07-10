import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  MeshTransmissionMaterial,
  Text,
  ScrollControls,
  Grid,
  useScroll,
} from '@react-three/drei'
import { useRef } from 'react'
import { motion, useTransform } from 'framer-motion'

import './App.css'

function Logo() {
  // This component will hold all your 3D objects
  return (
    <>
      {/* Central Emblem */}
      <mesh>
        <cylinderGeometry args={[1.7, 1.7, 0.2, 6]} />
        <MeshTransmissionMaterial
          backside
          color="#00f0ff"
          transmission={0.8}
          thickness={0.2}
          roughness={0.1}
          anisotropy={0.1}
          chromaticAberration={0.03}
        />
      </mesh>
      <Text fontSize={1.5} position={[0, 0, 0.11]} color="#00f0ff">
        Y
      </Text>
    </>
  )
}

function Scene() {
  const scroll = useScroll() // From @react-three/drei
  const { camera } = useThree();
  const groupRef = useRef();

  // Scroll-linked parallax animation for the 3D scene
  useFrame(() => {
    // Move camera forward based on scroll
    camera.position.z = 5 - scroll.offset * 3.5;
    // Rotate the whole scene
    if (groupRef.current) {
      groupRef.current.rotation.y = -scroll.offset * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      <Logo />
      <Grid cellColor="#00f0ff" sectionColor="#005577" args={[30, 30]} position={[0, -2, 0]} infiniteGrid fadeDistance={15} />
    </group>
  );
}

function App() {
  // Variants for staggered animations with Framer Motion
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, // Time between each child animation
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  return (
    <>
      {/* The ScrollControls component from Drei creates a scrollable area for the canvas */}
      <ScrollControls pages={2} damping={0.1}>
        <Canvas
          style={{ background: '#04070a' }}
          camera={{ position: [0, 0, 5], fov: 75 }}
        >
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} color="#00f0ff" intensity={2} />
          <Scene />
        </Canvas>
      </ScrollControls>

      {/* 2D HTML Overlay for UI, animated with Framer Motion */}
      <motion.div
        className="overlay"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 variants={itemVariants}>Revolutionizing Code</motion.h1>
        <motion.p variants={itemVariants}>The central design idea is to transform the traditional 2D layout into a fully immersive, 3D digital ecosystem.</motion.p>
        <motion.button variants={itemVariants} className="cta-button">GET STARTED</motion.button>
      </motion.div>
    </>
  )
}

export default App
