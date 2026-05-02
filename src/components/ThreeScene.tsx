import { Canvas } from '@react-three/fiber'
import { OrbitControls, Stars, Float, MeshDistortMaterial } from '@react-three/drei'

export default function ThreeScene() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
          <mesh>
            <sphereGeometry args={[1, 64, 64]} />
            <MeshDistortMaterial
              color="#4338ca"
              attach="material"
              distort={0.5}
              speed={2}
              roughness={0}
            />
          </mesh>
        </Float>

        <OrbitControls enableZoom={false} autoRotate />
      </Canvas>
    </div>
  )
}
