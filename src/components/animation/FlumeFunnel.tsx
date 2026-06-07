import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function useScrollFactor(maxScroll = 600) {
  const [factor, setFactor] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      const f = Math.max(0, Math.min(1, scrollY / maxScroll));
      setFactor(f);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, [maxScroll]);
  return factor;
}

// Update GridToFlumeParticles to accept isSection5Or6InView
function GridToFlumeParticles({ cols = 80, rows = 40, isSection3Or4InView = false, isSection5Or6InView = false, isSection7OrFinalInView = false }) { // Reduced to 80×40 (3,200 particles)
  const mesh = useRef<THREE.Points>(null);
  const geometryRef = useRef<THREE.BufferGeometry>(null);
  const scrollFactor = useScrollFactor(800);
  const count = cols * rows;

  // Store flume shape
  const flumePositions = useRef(new Float32Array(count * 3));
  const positions = useRef(new Float32Array(count * 3));
  // Store sphere shape
  const spherePositions = useRef(new Float32Array(count * 3));
  // Store ellipsoid shape
  const ellipsoidPositions = useRef(new Float32Array(count * 3));
  // Store random directions for break-apart
  const breakDirections = useRef(new Float32Array(count * 3));
  // Store grid shape for perspective effect
  const gridPositions = useRef(new Float32Array(count * 3));
  // Add torusPositions ref
  const torusPositions = useRef(new Float32Array(count * 3));
  // Add torusUVs ref to store (u, v) for each particle
  const torusUVs = useRef(new Float32Array(count * 2));

  // Track break-apart animation progress
  const [breakProgress, setBreakProgress] = useState(0);
  const [isBreakReversing, setIsBreakReversing] = useState(false); // NEW: track reverse
  const breakDuration = 1.0; // seconds for break-apart
  const breakStartTime = useRef<number | null>(null);
  const breakReverseStartTime = useRef<number | null>(null); // NEW: reverse timer
  const wasSection3InView = useRef(false);

  // Track ellipsoid morph animation progress
  const [ellipsoidMorph, setEllipsoidMorph] = useState(0);
  const ellipsoidMorphDuration = 0.8; // seconds
  const ellipsoidMorphStartTime = useRef<number | null>(null);
  const wasSection5Or6InView = useRef(false);

  // Track wave morph animation progress
  const [waveMorph, setWaveMorph] = useState(0);
  const waveMorphDuration = 0.8; // seconds
  const waveMorphStartTime = useRef<number | null>(null);
  const wasWavesActive = useRef(false);

  // Track grid-to-waves morph for section 7/final
  const [gridToWavesMorph, setGridToWavesMorph] = useState(0);
  const gridToWavesMorphDuration = 0.8; // seconds
  const gridToWavesMorphStartTime = useRef<number | null>(null);
  const wasSection7OrFinalInView = useRef(false);

  // Handle ellipsoid morph timing
  useEffect(() => {
    if (isSection5Or6InView && !wasSection5Or6InView.current) {
      // Section 5/6 just became visible, start morph
      ellipsoidMorphStartTime.current = performance.now();
      setEllipsoidMorph(0);
    }
    if (!isSection5Or6InView && wasSection5Or6InView.current) {
      // Section 5/6 just left, reset
      setEllipsoidMorph(0);
      ellipsoidMorphStartTime.current = null;
    }
    wasSection5Or6InView.current = isSection5Or6InView;
  }, [isSection5Or6InView]);

  // Handle wave morph timing
  useEffect(() => {
    const isWavesActive = !isSection3Or4InView && !isSection5Or6InView;
    if (isWavesActive && !wasWavesActive.current) {
      waveMorphStartTime.current = performance.now();
      setWaveMorph(0);
    }
    if (!isWavesActive && wasWavesActive.current) {
      setWaveMorph(0);
      waveMorphStartTime.current = null;
    }
    wasWavesActive.current = isWavesActive;
  }, [isSection3Or4InView, isSection5Or6InView]);

  // Handle grid-to-waves morph timing
  useEffect(() => {
    if (isSection7OrFinalInView && !wasSection7OrFinalInView.current) {
      gridToWavesMorphStartTime.current = performance.now();
      setGridToWavesMorph(0);
    }
    if (!isSection7OrFinalInView && wasSection7OrFinalInView.current) {
      setGridToWavesMorph(0);
      gridToWavesMorphStartTime.current = null;
    }
    wasSection7OrFinalInView.current = isSection7OrFinalInView;
  }, [isSection7OrFinalInView]);

  // Utility function to generate torus positions
  function generateTorusPositions(cols: number, rows: number, R: number, r: number): Float32Array {
    const count = cols * rows;
    const positions = new Float32Array(count * 3);
    let i = 0;
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const u = col / (cols - 1) * Math.PI * 2;
        const v = row / (rows - 1) * Math.PI * 2;
        // === To change the torus orientation, swap the x, y, z assignments below ===
        // X axis (vertical ring, default):
        //   const x = (R + r * Math.cos(v)) * Math.cos(u);
        //   const z = (R + r * Math.cos(v)) * Math.sin(u);
        //   const y = r * Math.sin(v);
        // Y axis (horizontal ring):
        //   const z = (R + r * Math.cos(v)) * Math.cos(u);
        //   const y = (R + r * Math.cos(v)) * Math.sin(u);
        //   const x = r * Math.sin(v);
        // Z axis:
        //   const y = (R + r * Math.cos(v)) * Math.cos(u);
        //   const x = (R + r * Math.cos(v)) * Math.sin(u);
        //   const z = r * Math.sin(v);
        //
        // For custom angles, use rotation matrices as below:
        // 1. Start with default torus (lying flat in XZ plane)
        const x0 = (R + r * Math.cos(v)) * Math.cos(u);
        const y0 = (R + r * Math.cos(v)) * Math.sin(u);
        const z0 = r * Math.sin(v);
        // 2. Rotate 45° around Y axis
        // === To change the torus orientation, edit the angles below ===
        // thetaY controls rotation around the Y axis (left/right turn)
        // thetaX controls rotation around the X axis (tilt up/down)
        // Example: thetaY = Math.PI / 4 is 45 degrees, thetaX = Math.PI / 6 is 30 degrees
        // ===
        const thetaY = Math.PI / 2.8; // 45 degrees
        const x1 = x0 * Math.cos(thetaY) + z0 * Math.sin(thetaY);
        const y1 = y0;
        const z1 = -x0 * Math.sin(thetaY) + z0 * Math.cos(thetaY);
        // 3. Rotate 30° around X axis
        const thetaX = 122;
        const x2 = x1;
        const y2 = y1 * Math.cos(thetaX) - z1 * Math.sin(thetaX);
        const z2 = y1 * Math.sin(thetaX) + z1 * Math.cos(thetaX);
        // (Optional) To exaggerate the oblique effect, edit skewFactor below
        // const skewFactor = 0.3; // Try 0.2-0.4 for subtle effect
        const x = x2;
        const y = y2;
        const z = z2;
        positions[i * 3] = x;
        positions[i * 3 + 1] = y;
        positions[i * 3 + 2] = z;
        i++;
      }
    }
    return positions;
  }

  // Generate flume, torus, ellipsoid, and break directions
  useEffect(() => {
    let i = 0;
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        // Funnel X offset for animation
        // We'll apply the offset in useFrame for dynamic movement
        const x = (col / (cols - 1) - 0.5) * 16;
        const angle = (row / (rows - 1)) * Math.PI * 2;
        const maxRadius = 5.0;
        const minRadius = 0.35;
        const maxX = 12;
        const normX = Math.abs(x) / maxX;
        const smoothNorm = Math.pow(normX, 1.15);
        const radius = minRadius + (maxRadius - minRadius) * smoothNorm;
        const y = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        flumePositions.current[i * 3] = x;
        flumePositions.current[i * 3 + 1] = y;
        flumePositions.current[i * 3 + 2] = z;
        i++;
      }
    }
    // Torus
    const R = 1.7; // Major radius (smaller for a reduced torus size)
    const r = 0.4; // Minor radius (thin tube for ring look)
    // Store (u, v) for each particle for animation
    i = 0;
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const u = col / (cols - 1);
        const v = row / (rows - 1);
        torusUVs.current[i * 2] = u;
        torusUVs.current[i * 2 + 1] = v;
        i++;
      }
    }
    const torusArray = generateTorusPositions(cols, rows, R, r);
    torusPositions.current.set(torusArray);
    // Ellipsoid: much wider and flatter for perspective effect in section 5/6
    // --- Rounded object: Ellipsoid shape for morphing (used in section 5/6) ---
    i = 0;
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const u = col / (cols - 1);
        const v = row / (rows - 1);
        const theta = u * Math.PI * 2;
        const phi = v * Math.PI;
        const r = 2.5; // smaller sphere radius
        const x = r * Math.sin(phi) * Math.cos(theta);
        const y = r * Math.cos(phi);
        const z = r * Math.sin(phi) * Math.sin(theta);
        // Ellipsoid: much wider and flatter for perspective effect in section 5/6
        // --- Rounded object: Ellipsoid shape for morphing (used in section 5/6) ---
        ellipsoidPositions.current[i * 3] = x * 4.0;
        ellipsoidPositions.current[i * 3 + 1] = y * 0.8;
        ellipsoidPositions.current[i * 3 + 2] = z * 2.5;
        i++;
      }
    }
    // Grid (flat, centered, straight rows and columns)
    i = 0;
    const gridWidth = 16;
    const gridHeight = 8;
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const x = (col / (cols - 1) - 0.5) * gridWidth;
        const y = (row / (rows - 1) - 0.5) * gridHeight;
        const z = 0;
        gridPositions.current[i * 3] = x;
        gridPositions.current[i * 3 + 1] = y;
        gridPositions.current[i * 3 + 2] = z;
        i++;
      }
    }
    // Random break directions (normalized)
    for (let j = 0; j < count; j++) {
      let dx = Math.random() * 2 - 1;
      let dy = Math.random() * 2 - 1;
      let dz = Math.random() * 2 - 1;
      const len = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
      dx /= len; dy /= len; dz /= len;
      breakDirections.current[j * 3] = dx;
      breakDirections.current[j * 3 + 1] = dy;
      breakDirections.current[j * 3 + 2] = dz;
    }
  }, [cols, rows, count]);

  // Handle break-apart animation timing
  useEffect(() => {
    if (isSection3Or4InView && !wasSection3InView.current) {
      // Section 3 just became visible, start break-apart
      breakStartTime.current = performance.now();
      breakReverseStartTime.current = null;
      setBreakProgress(0);
      setIsBreakReversing(false);
    }
    if (!isSection3Or4InView && wasSection3InView.current) {
      // Section 3 just left, start reverse animation
      breakReverseStartTime.current = performance.now();
      breakStartTime.current = null;
      setIsBreakReversing(true);
    }
    wasSection3InView.current = isSection3Or4InView;
  }, [isSection3Or4InView]);

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();
    let i = 0;
    const flowSpeed = 1.5;

    // Calculate morph factors
    // Sphere if section 3 or 4, ellipsoid if section 5 or 6
    const sphereTarget = isSection3Or4InView && !isSection5Or6InView ? 1 : 0;
    const ellipsoidTarget = isSection5Or6InView ? 1 : 0;
    let breakPhase = 0;
    // --- Morph forward ---
    if (isSection3Or4InView && breakStartTime.current !== null) {
      breakPhase = Math.min(1, (performance.now() - breakStartTime.current) / (breakDuration * 1000));
      setBreakProgress(breakPhase);
      if (breakPhase >= 1) {
        breakStartTime.current = null; // Stop updating
      }
    // --- Morph backward (reverse) ---
    } else if (!isSection3Or4InView && isBreakReversing && breakReverseStartTime.current !== null) {
      breakPhase = Math.max(0, 1 - (performance.now() - breakReverseStartTime.current) / (breakDuration * 1000));
      setBreakProgress(breakPhase);
      if (breakPhase <= 0) {
        breakReverseStartTime.current = null;
        setIsBreakReversing(false);
      }
    } else {
      breakPhase = breakProgress;
    }

    // Animate ellipsoid morph
    let ellipsoidMorphValue = ellipsoidMorph;
    if (isSection5Or6InView && ellipsoidMorphStartTime.current !== null && ellipsoidMorph < 1) {
      ellipsoidMorphValue = Math.min(1, (performance.now() - ellipsoidMorphStartTime.current) / (ellipsoidMorphDuration * 1000));
      setEllipsoidMorph(ellipsoidMorphValue);
    } else if (!isSection5Or6InView) {
      ellipsoidMorphValue = 0;
    }

    // Animate wave morph
    let waveMorphValue = waveMorph;
    const isWavesActive = !isSection3Or4InView && !isSection5Or6InView;
    if (isWavesActive && waveMorphStartTime.current !== null && waveMorph < 1) {
      waveMorphValue = Math.min(1, (performance.now() - waveMorphStartTime.current) / (waveMorphDuration * 1000));
      setWaveMorph(waveMorphValue);
    } else if (!isWavesActive) {
      waveMorphValue = 0;
    }

    // Animate grid-to-waves morph
    let gridToWavesMorphValue = gridToWavesMorph;
    if (isSection7OrFinalInView && gridToWavesMorphStartTime.current !== null && gridToWavesMorph < 1) {
      gridToWavesMorphValue = Math.min(1, (performance.now() - gridToWavesMorphStartTime.current) / (gridToWavesMorphDuration * 1000));
      setGridToWavesMorph(gridToWavesMorphValue);
    } else if (!isSection7OrFinalInView) {
      gridToWavesMorphValue = 0;
    }

    // Funnel X offset: from -6 (left) to 0 (center) as breakPhase goes 0->1
    const funnelXOffset = -6 * (1 - breakPhase);

    if (breakPhase > 0) {
      // Animate torus like a spinning wheel
      const spinSpeed = -0.5; // Adjust for faster/slower spin
      const spinAngle = time * spinSpeed;
      const R = 1.7;
      const r = 0.4;
      const thetaY = Math.PI / 2.8;
      const thetaX = 14;
      const torusXOffset = 4.2; // Move torus to the right
      for (let idx = 0; idx < count; idx++) {
        const u = torusUVs.current[idx * 2];
        const v = torusUVs.current[idx * 2 + 1];
        // Animate the torus by adding spinAngle to u (the major angle)
        const theta = u * Math.PI * 2 + spinAngle;
        const phi = v * Math.PI * 2;
        // Torus formula (XZ plane, then rotate as before)
        const x0 = (R + r * Math.cos(phi)) * Math.cos(theta);
        const y0 = (R + r * Math.cos(phi)) * Math.sin(theta);
        const z0 = r * Math.sin(phi);
        // Apply your custom rotations (as in your generateTorusPositions)
        const x1 = x0 * Math.cos(thetaY) + z0 * Math.sin(thetaY);
        const y1 = y0;
        const z1 = -x0 * Math.sin(thetaY) + z0 * Math.cos(thetaY);
        // 3. Rotate 30° around X axis
        const x2 = x1;
        const y2 = y1 * Math.cos(thetaX) - z1 * Math.sin(thetaX);
        const z2 = y1 * Math.sin(thetaX) + z1 * Math.cos(thetaX);
        // Morph from flume to animated torus
        const flumeX = flumePositions.current[idx * 3];
        const flumeY = flumePositions.current[idx * 3 + 1];
        const flumeZ = flumePositions.current[idx * 3 + 2];
        const morph = breakPhase;
        positions.current[idx * 3] = flumeX * (1 - morph) + (x2 + torusXOffset) * morph;
        positions.current[idx * 3 + 1] = flumeY * (1 - morph) + y2 * morph;
        positions.current[idx * 3 + 2] = flumeZ * (1 - morph) + z2 * morph;
      }
    } else if (ellipsoidTarget > 0.01) {
      // Morph from sphere to grid (no break apart)
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const idx = row * cols + col;
          // Sphere position
          const sphereX = spherePositions.current[idx * 3];
          const sphereY = spherePositions.current[idx * 3 + 1];
          const sphereZ = spherePositions.current[idx * 3 + 2];
          // Grid position
          const gridX = gridPositions.current[idx * 3];
          const gridY = gridPositions.current[idx * 3 + 1];
          const gridZ = gridPositions.current[idx * 3 + 2];
          // Interpolate sphere -> grid
          const px = sphereX * (1 - ellipsoidMorphValue) + gridX * ellipsoidMorphValue;
          const py = sphereY * (1 - ellipsoidMorphValue) + gridY * ellipsoidMorphValue;
          const pz = sphereZ * (1 - ellipsoidMorphValue) + gridZ * ellipsoidMorphValue;
          positions.current[idx * 3] = px;
          positions.current[idx * 3 + 1] = py;
          positions.current[idx * 3 + 2] = pz;
        }
      }
    } else if (isSection7OrFinalInView) {
      // Morph from grid to waves for section 7/final
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const idx = row * cols + col;
          // Grid position
          const gridX = gridPositions.current[idx * 3];
          const gridY = gridPositions.current[idx * 3 + 1];
          const gridZ = gridPositions.current[idx * 3 + 2];
          // Wave position (as in the start)
          const x = (col / (cols - 1) - 0.5) * 16;
          const z = (row / (rows - 1) - 0.5) * 8;
          const baseY = -3;
          const timeVal = time * 1.2;
          const waveAmplitude = 1.2;
          const wave =
            Math.sin((col / (cols - 1)) * Math.PI * 3 + timeVal) * 0.5 +
            Math.cos((row / (rows - 1)) * Math.PI * 3 + timeVal * 0.7) * 0.3;
          const y = baseY + wave * waveAmplitude;
          // Interpolate grid -> wave
          const px = gridX * (1 - gridToWavesMorphValue) + x * gridToWavesMorphValue;
          const py = gridY * (1 - gridToWavesMorphValue) + y * gridToWavesMorphValue;
          const pz = gridZ * (1 - gridToWavesMorphValue) + z * gridToWavesMorphValue;
          positions.current[idx * 3] = px;
          positions.current[idx * 3 + 1] = py;
          positions.current[idx * 3 + 2] = pz;
        }
      }
    } else if (scrollFactor > 0.99) {
      // Optimized flowing animation (funnel)
      for (let row = 0; row < rows; row++) {
        const offset = (time * flowSpeed) % cols;
        for (let col = 0; col < cols; col++) {
          const virtualCol = (col + offset) % cols;
          const colA = Math.floor(virtualCol);
          const colB = (colA + 1) % cols;
          const t = virtualCol % 1;

          const idxA = row * cols + colA;
          const idxB = row * cols + colB;

          positions.current[i * 3] = colB > colA
            ? flumePositions.current[idxA * 3] * (1-t) + flumePositions.current[idxB * 3] * t
            : flumePositions.current[idxA * 3];
          positions.current[i * 3 + 1] = colB > colA
            ? flumePositions.current[idxA * 3 + 1] * (1-t) + flumePositions.current[idxB * 3 + 1] * t
            : flumePositions.current[idxA * 3 + 1];
          positions.current[i * 3 + 2] = colB > colA
            ? flumePositions.current[idxA * 3 + 2] * (1-t) + flumePositions.current[idxB * 3 + 2] * t
            : flumePositions.current[idxA * 3 + 2];
          i++;
        }
      }
    } else {
      // Default: waves → funnel morph on scroll (restore original logic)
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const x = (col / (cols - 1) - 0.5) * 16;
          const z = (row / (rows - 1) - 0.5) * 8;

          const baseY = -3;
          const topY = 0;
          const verticalOffset = baseY * (1 - scrollFactor) + topY * scrollFactor;

          const waveAmplitude = 1.2;
          const wave =
            Math.sin((col / (cols - 1)) * Math.PI * 3 + time * 1.2) * 0.5 +
            Math.cos((row / (rows - 1)) * Math.PI * 3 + time * 0.7) * 0.3;

          const y = verticalOffset + wave * waveAmplitude * (1 - scrollFactor);

          const flumeX = flumePositions.current[i * 3];
          const flumeY = flumePositions.current[i * 3 + 1];
          const flumeZ = flumePositions.current[i * 3 + 2];

          positions.current[i * 3] = x * (1 - scrollFactor) + flumeX * scrollFactor;
          positions.current[i * 3 + 1] = y * (1 - scrollFactor) + flumeY * scrollFactor;
          positions.current[i * 3 + 2] = z * (1 - scrollFactor) + flumeZ * scrollFactor;
          i++;
        }
      }
    }

    if (geometryRef.current) {
      geometryRef.current.attributes.position.needsUpdate = true;
    }
    // Set particle size based on section
    let particleSize = 0.03;
    if (isSection5Or6InView) {
      particleSize = 0.018;
    }
    if (mesh.current) {
      (mesh.current.material as THREE.PointsMaterial).size = particleSize;
    }
  });

  return (
    <points ref={mesh}>
      <bufferGeometry ref={geometryRef}>
        <bufferAttribute
          attach="attributes-position"
          array={positions.current}
          itemSize={3}
          args={[positions.current, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#33ccff"
        size={0.03} // Smaller particles for subtlety
        sizeAttenuation
        opacity={0.94} // More opaque
        transparent
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

// Add prop type for FlumeFunnel
interface FlumeFunnelProps {
  isSection3Or4InView?: boolean;
  isSection5Or6InView?: boolean;
  isSection7OrFinalInView?: boolean;
}

// Update FlumeFunnel to accept props
const FlumeFunnel: React.FC<FlumeFunnelProps> = ({ isSection3Or4InView, isSection5Or6InView, isSection7OrFinalInView }) => {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      zIndex: 10,
      pointerEvents: 'none',
      background: '#000',
    }}>
      <Canvas camera={{ position: [0, 0, 7], fov: 60 }} gl={{ antialias: false }}>
        <ambientLight intensity={0.5} />
        <GridToFlumeParticles cols={80} rows={40} isSection3Or4InView={isSection3Or4InView} isSection5Or6InView={isSection5Or6InView} isSection7OrFinalInView={isSection7OrFinalInView} />
      </Canvas>
    </div>
  );
};

export default FlumeFunnel;