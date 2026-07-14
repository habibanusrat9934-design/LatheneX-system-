import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, useTexture, Stars, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

const EarthMesh = () => {
  const groupRef = useRef<THREE.Group>(null);
  const earthRef = useRef<THREE.Mesh>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);
  const scrollRef = useRef(0);
  
  // Real earth map textures for premium look
  const [colorMap, normalMap, specularMap] = useTexture([
    'https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg',
    'https://unpkg.com/three-globe/example/img/earth-topology.png',
    'https://unpkg.com/three-globe/example/img/earth-water.png'
  ]);

  useFrame(({ clock }) => {
    if (groupRef.current && earthRef.current && cloudsRef.current) {
      const scrollY = window.scrollY;
      const time = clock.getElapsedTime();
      
      // Smoothly interpolate scroll value for buttery-smooth animations
      scrollRef.current = THREE.MathUtils.lerp(scrollRef.current, scrollY, 0.05);
      
      // Continuous rotation using lerped scroll
      earthRef.current.rotation.y = scrollRef.current * 0.0005 + time * 0.05;
      cloudsRef.current.rotation.y = scrollRef.current * 0.0006 + time * 0.06; // Clouds move slightly faster
      
      // Scale up as we scroll
      const baseScale = 0.8;
      const targetScale = baseScale + scrollRef.current * 0.0002; 
      // Smoothly interpolate scale
      groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.05);

      // Camera Orbit around the planet based on lerped scroll
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, scrollRef.current * 0.0005, 0.05);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, scrollRef.current * -0.001, 0.05);
    }
  });

  // Custom shader for the atmosphere glow
  const customGlowMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        c: { value: 0.2 },
        p: { value: 4.0 },
        glowColor: { value: new THREE.Color("#0ea5e9") },
        viewVector: { value: new THREE.Vector3(0, 0, 5) }
      },
      vertexShader: `
        uniform vec3 viewVector;
        uniform float c;
        uniform float p;
        varying float intensity;
        void main() {
          vec3 vNormal = normalize( normalMatrix * normal );
          vec3 vNormel = normalize( normalMatrix * viewVector );
          intensity = pow( c - dot(vNormal, vNormel), p );
          gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
        }
      `,
      fragmentShader: `
        uniform vec3 glowColor;
        varying float intensity;
        void main() {
          vec3 glow = glowColor * intensity;
          gl_FragColor = vec4( glow, intensity * 0.8 ); 
        }
      `,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false
    });
  }, []);

  return (
    <group ref={groupRef}>
      <Float speed={1} rotationIntensity={0.1} floatIntensity={0.2}>
        {/* Main Earth */}
        <mesh ref={earthRef}>
          <sphereGeometry args={[1, 64, 64]} />
          <meshPhongMaterial 
            map={colorMap}
            normalMap={normalMap}
            specularMap={specularMap}
            shininess={30}
          />
        </mesh>

        {/* Clouds (simulated with a slightly transparent copy since we lack a cloud map in this example, but let's make it an atmosphere blur) */}
        <mesh ref={cloudsRef} scale={1.015}>
          <sphereGeometry args={[1, 64, 64]} />
          <meshPhongMaterial
            color="#ffffff"
            transparent={true}
            opacity={0.15}
            blending={THREE.NormalBlending}
            depthWrite={false}
          />
        </mesh>

        {/* Atmosphere Glow */}
        <mesh scale={1.2} material={customGlowMaterial}>
          <sphereGeometry args={[1, 64, 64]} />
        </mesh>
      </Float>
    </group>
  );
};

const createPlanetTexture = (type: string) => {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // fill base
  if (type === 'mars') {
    ctx.fillStyle = '#c1440e';
    ctx.fillRect(0, 0, 1024, 512);
    // craters
    for(let i=0; i<5000; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? '#e77d11' : '#a0310b';
      ctx.beginPath();
      ctx.arc(Math.random() * 1024, Math.random() * 512, Math.random() * 5, 0, Math.PI * 2);
      ctx.fill();
    }
    // dark patches
    ctx.fillStyle = 'rgba(0,0,0,0.1)';
    for(let i=0; i<100; i++) {
      ctx.beginPath();
      ctx.arc(Math.random() * 1024, Math.random() * 512, Math.random() * 50 + 10, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (type === 'venus') {
    ctx.fillStyle = '#eecb8b';
    ctx.fillRect(0, 0, 1024, 512);
    // clouds/swirls
    ctx.fillStyle = 'rgba(255,255,255,0.2)';
    for(let i=0; i<500; i++) {
      ctx.fillRect(Math.random() * 1024, Math.random() * 512, Math.random() * 100, Math.random() * 10);
    }
    ctx.fillStyle = '#d3a567';
    for(let i=0; i<5000; i++) {
      ctx.beginPath();
      ctx.arc(Math.random() * 1024, Math.random() * 512, Math.random() * 8 + 2, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (type === 'jupiter') {
    const colors = ['#d39c7e', '#c88b3a', '#e0c9a6', '#9c6b30', '#c88b3a', '#d39c7e', '#e0c9a6', '#9c6b30'];
    for(let y=0; y<512; y++) {
      // Create bands
      const band = Math.floor((Math.sin(y * 0.05 + Math.random()*0.5) + 1) / 2 * (colors.length - 1));
      ctx.fillStyle = colors[band] || colors[0];
      ctx.fillRect(0, y, 1024, 2);
    }
    // Red spot
    ctx.fillStyle = '#9c6b30';
    ctx.beginPath();
    ctx.ellipse(600, 300, 40, 20, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (type === 'neptune') {
    ctx.fillStyle = '#274687';
    ctx.fillRect(0, 0, 1024, 512);
    // storms
    for(let i=0; i<100; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? '#3a6add' : '#1e3568';
      ctx.beginPath();
      ctx.ellipse(Math.random() * 1024, Math.random() * 512, Math.random() * 40, Math.random() * 10, 0, 0, Math.PI*2);
      ctx.fill();
    }
  } else if (type === 'saturn') {
    const colors = ['#eaddcf', '#d8ca9d', '#c6b38f', '#eaddcf', '#d8ca9d'];
    for(let y=0; y<512; y++) {
      const band = Math.floor((Math.sin(y * 0.08) + 1) / 2 * (colors.length - 1));
      ctx.fillStyle = colors[band] || colors[0];
      ctx.fillRect(0, y, 1024, 2);
    }
  } else if (type === 'moon') {
    ctx.fillStyle = '#888888';
    ctx.fillRect(0, 0, 1024, 512);
    // craters
    for(let i=0; i<10000; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? '#666666' : '#aaaaaa';
      ctx.beginPath();
      ctx.arc(Math.random() * 1024, Math.random() * 512, Math.random() * 4, 0, Math.PI * 2);
      ctx.fill();
    }
    for(let i=0; i<200; i++) {
      ctx.fillStyle = '#555555';
      ctx.beginPath();
      ctx.arc(Math.random() * 1024, Math.random() * 512, Math.random() * 20 + 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
};

const OtherPlanets = () => {
  const groupRef = useRef<THREE.Group>(null);
  const marsRef = useRef<THREE.Mesh>(null);
  const moonRef = useRef<THREE.Mesh>(null);
  const venusRef = useRef<THREE.Mesh>(null);
  const jupiterRef = useRef<THREE.Mesh>(null);
  const saturnGroupRef = useRef<THREE.Group>(null);
  const neptuneRef = useRef<THREE.Mesh>(null);
  const scrollRef = useRef(0);

  const marsTex = useMemo(() => createPlanetTexture('mars'), []);
  const venusTex = useMemo(() => createPlanetTexture('venus'), []);
  const jupiterTex = useMemo(() => createPlanetTexture('jupiter'), []);
  const neptuneTex = useMemo(() => createPlanetTexture('neptune'), []);
  const saturnTex = useMemo(() => createPlanetTexture('saturn'), []);
  const moonTex = useMemo(() => createPlanetTexture('moon'), []);

  useFrame(({ clock }) => {
    const scrollY = window.scrollY;
    const time = clock.getElapsedTime();
    
    // Smoothly interpolate scroll value for buttery-smooth animations
    scrollRef.current = THREE.MathUtils.lerp(scrollRef.current, scrollY, 0.05);
    
    // Smooth orbit based on lerped scroll and time
    if (groupRef.current) {
      groupRef.current.rotation.y = scrollRef.current * 0.001 + time * 0.05;
      groupRef.current.rotation.x = Math.sin(scrollRef.current * 0.0005) * 0.2;
      groupRef.current.rotation.z = Math.cos(scrollRef.current * 0.0005) * 0.1;
    }

    if (marsRef.current) marsRef.current.rotation.y += 0.01;
    if (moonRef.current) moonRef.current.rotation.y += 0.005;
    if (venusRef.current) venusRef.current.rotation.y += 0.015;
    if (jupiterRef.current) jupiterRef.current.rotation.y += 0.008;
    if (saturnGroupRef.current) saturnGroupRef.current.rotation.y += 0.01;
    if (neptuneRef.current) neptuneRef.current.rotation.y += 0.012;
  });

  return (
    <group ref={groupRef}>
      {/* Mars */}
      <mesh ref={marsRef} position={[-2.5, 1.2, -1.5]} scale={0.2}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial map={marsTex || undefined} color={marsTex ? undefined : "#c1440e"} roughness={0.9} />
      </mesh>
      {/* Moon / Asteroid */}
      <mesh ref={moonRef} position={[1.8, -1.2, 1]} scale={0.1}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial map={moonTex || undefined} color={moonTex ? undefined : "#888888"} roughness={1.0} />
      </mesh>
      {/* Venus */}
      <mesh ref={venusRef} position={[2.5, 1.5, -2]} scale={0.25}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial map={venusTex || undefined} color={venusTex ? undefined : "#eecb8b"} roughness={0.6} />
      </mesh>
      {/* Jupiter */}
      <mesh ref={jupiterRef} position={[-3.5, -1.5, -3]} scale={0.5}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial map={jupiterTex || undefined} color={jupiterTex ? undefined : "#d39c7e"} roughness={0.7} />
      </mesh>
      {/* Saturn */}
      <group ref={saturnGroupRef} position={[4, -0.5, -4]} rotation={[0.2, 0, -0.2]}>
        <mesh scale={0.4}>
          <sphereGeometry args={[1, 64, 64]} />
          <meshStandardMaterial map={saturnTex || undefined} color={saturnTex ? undefined : "#eaddcf"} roughness={0.6} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} scale={0.4}>
          <ringGeometry args={[1.2, 2.2, 64]} />
          <meshStandardMaterial map={saturnTex || undefined} color={saturnTex ? undefined : "#c3a171"} side={THREE.DoubleSide} transparent opacity={0.8} />
        </mesh>
      </group>
      {/* Neptune */}
      <mesh ref={neptuneRef} position={[-1.5, -2.5, 2]} scale={0.3}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial map={neptuneTex || undefined} color={neptuneTex ? undefined : "#274687"} roughness={0.4} />
      </mesh>
    </group>
  );
};

export default function Background3DModel() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none flex items-center justify-center opacity-100">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 3, 5]} intensity={2} color="#ffffff" />
        <directionalLight position={[-5, -1, -5]} intensity={0.5} color="#0ea5e9" />
        <React.Suspense fallback={null}>
          <EarthMesh />
          <OtherPlanets />
          {/* Digital Particles floating around */}
          <Sparkles count={400} scale={5} size={1.5} speed={0.4} opacity={0.5} color="#0ea5e9" />
          <Stars radius={10} depth={50} count={1500} factor={4} saturation={0} fade speed={1} />
        </React.Suspense>
      </Canvas>
    </div>
  );
}
