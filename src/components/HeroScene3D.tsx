import React, { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, Html, Lightformer, RoundedBox, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { PROFILE } from '../data/portfolioData';

interface ErrorBoundaryState {
  hasError: boolean;
}

class SceneErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

const PortraitFallback: React.FC = () => (
  <div className="relative mx-auto flex h-[430px] w-full max-w-[380px] items-center justify-center sm:h-[490px]">
    <div className="absolute inset-4 rounded-[32px] bg-gradient-to-br from-electric/22 via-transparent to-violetSoft/22 blur-2xl" />
    {/* Offset layered decorative frame */}
    <div
      aria-hidden="true"
      className="absolute h-[360px] w-[285px] translate-x-4 translate-y-4 rounded-[26px] border border-electric/25 bg-charcoal/50"
    />
    <div className="dimensional-glass relative w-[290px] overflow-hidden rounded-[26px] p-3 shadow-glass sm:w-[320px]">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[18px] bg-charcoal">
        <img
          src={PROFILE.portraitSrc}
          alt="Pranali Songirkar professional portrait"
          className="h-full w-full object-cover object-top"
        />
      </div>
      <div className="mt-3 flex items-center justify-between px-1 font-mono text-[10px] uppercase tracking-[0.2em] text-silver-muted">
        <span>Python · SQL · QA</span>
        <span className="text-electric-light">2027</span>
      </div>
    </div>
  </div>
);

function useCoverTexture(url: string, planeWidth: number, planeHeight: number) {
  const texture = useTexture(url);

  const configured = useMemo(() => {
    const clone = texture.clone();
    clone.colorSpace = THREE.SRGBColorSpace;
    clone.minFilter = THREE.LinearFilter;
    clone.magFilter = THREE.LinearFilter;
    clone.generateMipmaps = false;

    const img = clone.image as HTMLImageElement | undefined;
    if (img && img.width && img.height) {
      const imgAspect = img.width / img.height;
      const planeAspect = planeWidth / planeHeight;
      if (imgAspect > planeAspect) {
        const repeatX = planeAspect / imgAspect;
        clone.repeat.set(repeatX, 1);
        clone.offset.set((1 - repeatX) / 2, 0);
      } else {
        const repeatY = imgAspect / planeAspect;
        clone.repeat.set(1, repeatY);
        clone.offset.set(0, Math.min(1 - repeatY, (1 - repeatY) * 0.85));
      }
    }
    clone.needsUpdate = true;
    return clone;
  }, [texture, planeWidth, planeHeight]);

  useEffect(() => () => configured.dispose(), [configured]);

  return configured;
}

const AmbientParticles: React.FC<{ reducedMotion: boolean }> = ({ reducedMotion }) => {
  const pointsRef = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const count = 80;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 2.6 + Math.random() * 2.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI * 0.8;
      positions[i * 3] = Math.cos(theta) * Math.cos(phi) * radius;
      positions[i * 3 + 1] = Math.sin(phi) * radius * 0.85;
      positions[i * 3 + 2] = Math.sin(theta) * Math.cos(phi) * radius - 0.9;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((_, delta) => {
    if (reducedMotion || !pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.032;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={0.03}
        color="#668CFF"
        transparent
        opacity={0.5}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
};

interface HeroRigProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}

const HeroRig: React.FC<HeroRigProps> = ({ pointerRef, reducedMotion }) => {
  const { viewport } = useThree();
  const rigRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const sphereRef = useRef<THREE.Mesh>(null);
  const facetARef = useRef<THREE.Mesh>(null);
  const facetBRef = useRef<THREE.Mesh>(null);

  const rigScale = Math.min(1, Math.max(0.7, (viewport.width * 0.9) / 4.85));
  const isCompact = viewport.width < 4.9;

  // Prominent layered portrait plane
  const portraitW = 2.26;
  const portraitH = 2.86;
  const portraitTexture = useCoverTexture(PROFILE.portraitSrc, portraitW, portraitH);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (rigRef.current) {
      const targetRotY = reducedMotion
        ? -0.07
        : pointerRef.current.x * 0.22 - 0.06 + Math.sin(t * 0.32) * 0.025;
      const targetRotX = reducedMotion
        ? 0.02
        : -pointerRef.current.y * 0.14 + 0.015 + Math.cos(t * 0.38) * 0.02;
      rigRef.current.rotation.y = THREE.MathUtils.lerp(
        rigRef.current.rotation.y,
        targetRotY,
        Math.min(delta * 4, 1)
      );
      rigRef.current.rotation.x = THREE.MathUtils.lerp(
        rigRef.current.rotation.x,
        targetRotX,
        Math.min(delta * 4, 1)
      );
    }

    if (!reducedMotion) {
      if (ringARef.current) ringARef.current.rotation.z += delta * 0.13;
      if (ringBRef.current) ringBRef.current.rotation.z -= delta * 0.1;
      if (sphereRef.current) {
        sphereRef.current.position.y = 1.46 + Math.sin(t * 0.95) * 0.08;
        sphereRef.current.rotation.y += delta * 0.22;
      }
      if (facetARef.current) {
        facetARef.current.rotation.x += delta * 0.2;
        facetARef.current.rotation.y += delta * 0.16;
      }
      if (facetBRef.current) {
        facetBRef.current.rotation.x -= delta * 0.18;
        facetBRef.current.rotation.z += delta * 0.22;
      }
    }
  });

  return (
    <group ref={rigRef} position={[0, -0.05, 0]} scale={rigScale}>
      <Float speed={reducedMotion ? 0 : 1.15} rotationIntensity={0.035} floatIntensity={0.11}>
        <group>
          {/* Secondary offset layered glass slate for editorial depth */}
          <RoundedBox args={[2.46, 3.06, 0.04]} radius={0.16} smoothness={4} position={[0.38, -0.28, -0.52]}>
            <meshPhysicalMaterial
              color="#668CFF"
              metalness={0.2}
              roughness={0.16}
              transmission={0.58}
              thickness={0.3}
              transparent
              opacity={0.26}
            />
          </RoundedBox>

          {/* Subtle violet rear accent slab */}
          <RoundedBox args={[2.32, 2.92, 0.03]} radius={0.16} smoothness={4} position={[-0.28, 0.22, -0.44]}>
            <meshStandardMaterial color="#8B7CFF" metalness={0.45} roughness={0.38} transparent opacity={0.24} />
          </RoundedBox>

          {/* Main architectural slate backing */}
          <RoundedBox args={[2.56, 3.16, 0.14]} radius={0.16} smoothness={4} position={[0, 0, -0.14]}>
            <meshStandardMaterial color="#171C2B" metalness={0.78} roughness={0.28} />
          </RoundedBox>

          {/* Electric-blue subtle metallic inner trim */}
          <RoundedBox args={[2.4, 3.0, 0.06]} radius={0.12} smoothness={4} position={[0, 0, -0.04]}>
            <meshStandardMaterial color="#668CFF" metalness={0.85} roughness={0.25} />
          </RoundedBox>

          {/* Pranali's actual professional portrait — crisp unedited identity */}
          <mesh position={[0, 0, 0.005]}>
            <planeGeometry args={[portraitW, portraitH]} />
            <meshBasicMaterial map={portraitTexture} toneMapped={false} />
          </mesh>

          {/* Dimensional glass border rails */}
          <RoundedBox args={[2.68, 0.095, 0.22]} radius={0.04} smoothness={3} position={[0, 1.59, 0.02]}>
            <meshPhysicalMaterial
              color="#E6EAF2"
              metalness={0.18}
              roughness={0.08}
              transmission={0.72}
              thickness={0.4}
              ior={1.45}
              transparent
              opacity={0.8}
            />
          </RoundedBox>
          <RoundedBox args={[2.68, 0.095, 0.22]} radius={0.04} smoothness={3} position={[0, -1.59, 0.02]}>
            <meshPhysicalMaterial
              color="#E6EAF2"
              metalness={0.18}
              roughness={0.08}
              transmission={0.72}
              thickness={0.4}
              ior={1.45}
              transparent
              opacity={0.8}
            />
          </RoundedBox>
          <RoundedBox args={[0.095, 3.28, 0.22]} radius={0.04} smoothness={3} position={[-1.29, 0, 0.02]}>
            <meshPhysicalMaterial
              color="#8B7CFF"
              metalness={0.2}
              roughness={0.1}
              transmission={0.68}
              thickness={0.4}
              ior={1.45}
              transparent
              opacity={0.72}
            />
          </RoundedBox>
          <RoundedBox args={[0.095, 3.28, 0.22]} radius={0.04} smoothness={3} position={[1.29, 0, 0.02]}>
            <meshPhysicalMaterial
              color="#668CFF"
              metalness={0.2}
              roughness={0.1}
              transmission={0.68}
              thickness={0.4}
              ior={1.45}
              transparent
              opacity={0.72}
            />
          </RoundedBox>

          {/* Corner metallic pins */}
          {[
            [-1.28, 1.58],
            [1.28, 1.58],
            [-1.28, -1.58],
            [1.28, -1.58],
          ].map(([x, y], idx) => (
            <mesh key={idx} position={[x, y, 0.14]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.04, 0.04, 0.04, 24]} />
              <meshStandardMaterial color="#E6EAF2" metalness={0.95} roughness={0.14} />
            </mesh>
          ))}
        </group>
      </Float>

      {/* Orbital Ring A — Electric blue metallic hairline */}
      <group rotation={[1.22, 0.34, -0.26]}>
        <mesh ref={ringARef}>
          <torusGeometry args={[2.06, 0.012, 16, 128]} />
          <meshStandardMaterial color="#668CFF" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>

      {/* Orbital Ring B — Muted violet hairline */}
      <group rotation={[-1.08, -0.44, 0.4]}>
        <mesh ref={ringBRef}>
          <torusGeometry args={[2.3, 0.009, 16, 128]} />
          <meshStandardMaterial color="#8B7CFF" metalness={0.85} roughness={0.24} />
        </mesh>
      </group>

      {/* Glossy Chrome Sphere */}
      <mesh ref={sphereRef} position={[1.64, 1.46, 0.48]}>
        <sphereGeometry args={[0.26, 48, 48]} />
        <meshPhysicalMaterial
          color="#E6EAF2"
          metalness={0.96}
          roughness={0.05}
          clearcoat={1}
          clearcoatRoughness={0.05}
        />
      </mesh>

      {/* Secondary frosted violet glass orb */}
      <Float speed={reducedMotion ? 0 : 1.7} rotationIntensity={0.15} floatIntensity={0.2}>
        <mesh position={[-1.72, -1.2, 0.42]}>
          <sphereGeometry args={[0.17, 36, 36]} />
          <meshPhysicalMaterial
            color="#8B7CFF"
            metalness={0.25}
            roughness={0.12}
            transmission={0.68}
            thickness={0.8}
            ior={1.45}
            transparent
            opacity={0.9}
          />
        </mesh>
      </Float>

      {/* Floating metallic accents */}
      <Float speed={reducedMotion ? 0 : 1.5} rotationIntensity={0.3} floatIntensity={0.22}>
        <mesh ref={facetARef} position={[-1.72, 1.12, -0.18]}>
          <octahedronGeometry args={[0.18, 0]} />
          <meshStandardMaterial color="#668CFF" metalness={0.92} roughness={0.18} />
        </mesh>
      </Float>

      <Float speed={reducedMotion ? 0 : 1.35} rotationIntensity={0.32} floatIntensity={0.2}>
        <mesh ref={facetBRef} position={[1.76, -1.16, 0.1]}>
          <icosahedronGeometry args={[0.16, 0]} />
          <meshStandardMaterial color="#E6EAF2" metalness={0.94} roughness={0.16} />
        </mesh>
      </Float>

      {/* Crisp Floating Technical Labels — original domain set, zero overlap */}
      <Html position={[isCompact ? -0.25 : -0.68, isCompact ? 1.96 : 1.88, 0.45]} center zIndexRange={[10, 0]}>
        <div className="pointer-events-none select-none whitespace-nowrap rounded-full border border-electric/45 bg-navy/90 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-offwhite shadow-lg backdrop-blur-md sm:px-3 sm:text-[9px] sm:tracking-[0.16em]">
          <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-electric" />
          Software Engineering
        </div>
      </Html>

      <Html position={[isCompact ? -1.48 : -1.72, isCompact ? -1.86 : 0.35, 0.56]} center zIndexRange={[10, 0]}>
        <div className="pointer-events-none select-none whitespace-nowrap rounded-full border border-violetSoft/45 bg-navy/90 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-violetSoft-light shadow-lg backdrop-blur-md sm:px-3 sm:text-[9px] sm:tracking-[0.16em]">
          <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-violetSoft" />
          AI
        </div>
      </Html>

      <Html position={[isCompact ? 0.0 : 1.72, isCompact ? -1.86 : 0.54, 0.58]} center zIndexRange={[10, 0]}>
        <div className="pointer-events-none select-none whitespace-nowrap rounded-full border border-electric/45 bg-navy/90 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-electric-light shadow-lg backdrop-blur-md sm:px-3 sm:text-[9px] sm:tracking-[0.16em]">
          <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-electric" />
          QA
        </div>
      </Html>

      <Html position={[isCompact ? 1.44 : 1.66, isCompact ? -1.86 : -0.78, 0.55]} center zIndexRange={[10, 0]}>
        <div className="pointer-events-none select-none whitespace-nowrap rounded-full border border-silver/30 bg-navy/90 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-offwhite shadow-lg backdrop-blur-md sm:px-3 sm:text-[9px] sm:tracking-[0.16em]">
          <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-silver" />
          Cloud
        </div>
      </Html>

      <AmbientParticles reducedMotion={reducedMotion} />
    </group>
  );
};

export const HeroScene3D: React.FC = () => {
  const pointerRef = useRef({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      pointerRef.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      };
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  if (contextLost) return <PortraitFallback />;

  return (
    <SceneErrorBoundary fallback={<PortraitFallback />}>
      <div className="relative mx-auto h-[380px] w-full max-w-[660px] sm:h-[470px] lg:h-[590px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-electric/20 via-transparent to-violetSoft/18 blur-3xl"
        />

        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0, 7.6], fov: 40 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('webglcontextlost', (e) => {
              e.preventDefault();
              setContextLost(true);
            });
          }}
          aria-label="Interactive 3D portrait frame featuring Pranali Songirkar with Python, SQL, Automation, and Software Engineering badges"
        >
          <ambientLight intensity={0.48} />
          <directionalLight position={[4, 5, 5]} intensity={1.15} color="#E6EAF2" />
          <pointLight position={[-4, 2, 3]} intensity={1.0} color="#668CFF" />
          <pointLight position={[3, -3, 2]} intensity={0.85} color="#8B7CFF" />

          <Environment resolution={256} frames={1}>
            <Lightformer form="rect" intensity={2.2} position={[0, 5, 4]} scale={[10, 4, 1]} color="#E6EAF2" />
            <Lightformer
              form="ring"
              intensity={1.9}
              position={[-6, 1, 2]}
              rotation={[0, Math.PI / 2, 0]}
              scale={6}
              color="#668CFF"
            />
            <Lightformer
              form="rect"
              intensity={1.6}
              position={[6, -2, 1]}
              rotation={[0, -Math.PI / 2, 0]}
              scale={[8, 6, 1]}
              color="#8B7CFF"
            />
          </Environment>

          <Suspense fallback={null}>
            <HeroRig pointerRef={pointerRef} reducedMotion={reducedMotion} />
          </Suspense>
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
};
