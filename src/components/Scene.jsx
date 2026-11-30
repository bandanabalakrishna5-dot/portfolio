import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Icosahedron, OrbitControls, Stars } from '@react-three/drei'
import { useRef } from 'react'

function Core() {
  const ref = useRef()
  useFrame((_, delta) => { ref.current.rotation.y += delta * .18; ref.current.rotation.x += delta * .05 })
  return <Float speed={2} rotationIntensity={.55} floatIntensity={.8}><Icosahedron ref={ref} args={[1.35, 2]}><meshStandardMaterial color="#6d5dfc" emissive="#2349a4" emissiveIntensity={.55} wireframe /></Icosahedron></Float>
}
export default function Scene() { return <div className="scene" aria-hidden="true"><Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 4.8] }}><ambientLight intensity={.7}/><pointLight position={[3, 3, 3]} color="#60a5fa" intensity={20}/><Stars radius={28} depth={18} count={650} factor={2}/><Core/><OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={.55}/></Canvas></div> }
