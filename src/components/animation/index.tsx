"use client";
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

export function useWindowSize() {
  const [size, setSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1200,
    height: typeof window !== 'undefined' ? window.innerHeight : 800,
  });

  useEffect(() => {
    const handleResize = () => {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return size;
}

function GridToFlumeParticles({ 
  cols = 40,
  rows = 20,
  isSection3Or4InView = false, 
  isSection5Or6InView = false, 
  isSection7OrFinalInView = false,
  isIsometricFloorInView = false
}) {
  const mesh = useRef<THREE.Points>(null);
  const geometryRef = useRef<THREE.BufferGeometry>(null);
  const scrollFactor = useScrollFactor(800);
  const { width: windowWidth } = useWindowSize();
  const count = cols * rows;

  // Adjust parameters based on screen size
  const isMobile = windowWidth < 768;
  const isSmallLaptop = windowWidth < 1440;
  const particleSize = isMobile ? 0.05 : 0.03;
  const mobileScaleFactor =  isMobile ? 1.7 : 1.0;
  
  // Base positioning
  const baseYPosition = isMobile ? -3 : -3;

  // Rhombus (diamond) positioning
  const rhombusPositionX = isMobile ? -2 : -8;
  const rhombusPositionY = isMobile ? -2 : 1;
  const rhombusPositionZ = isMobile ? 2 : 10;

  // Rhombus dimensions
  const rhombusSize = isMobile ? 14 * mobileScaleFactor : 16 * mobileScaleFactor;
  const rhombusHeight = isMobile ? -2 * mobileScaleFactor : -4 * mobileScaleFactor;
  const centerShift = isMobile ? 0.7 : 0.7; // How much to shift the rhombus towards center

  // Isometric projection factors
  const isoXFactor = 0.7;
  const isoYFactor = 0;

  // Store all shape positions
  const flumePositions = useRef(new Float32Array(count * 3));
  const positions = useRef(new Float32Array(count * 3));
  const spherePositions = useRef(new Float32Array(count * 3));
  const ellipsoidPositions = useRef(new Float32Array(count * 3));
  const breakDirections = useRef(new Float32Array(count * 3));
  const gridPositions = useRef(new Float32Array(count * 3));
  const torusPositions = useRef(new Float32Array(count * 3));
  const torusUVs = useRef(new Float32Array(count * 2));
  const rhombusPositions = useRef(new Float32Array(count * 3));

  // Animation states
  const [breakProgress, setBreakProgress] = useState(0);
  const [isBreakReversing, setIsBreakReversing] = useState(false);
  const breakDuration = 1.0;
  const breakStartTime = useRef<number | null>(null);
  const breakReverseStartTime = useRef<number | null>(null);
  const wasSection3InView = useRef(false);

  const [ellipsoidMorph, setEllipsoidMorph] = useState(0);
  const ellipsoidMorphDuration = 0.8;
  const ellipsoidMorphStartTime = useRef<number | null>(null);
  const wasSection5Or6InView = useRef(false);

  const [waveMorph, setWaveMorph] = useState(0);
  const waveMorphDuration = 0.8;
  const waveMorphStartTime = useRef<number | null>(null);
  const wasWavesActive = useRef(false);

  const [gridToWavesMorph, setGridToWavesMorph] = useState(0);
  const gridToWavesMorphDuration = 1.5;
  const gridToWavesMorphStartTime = useRef<number | null>(null);
  const wasSection7OrFinalInView = useRef(false);

  const [rhombusMorph, setRhombusMorph] = useState(0);
  const [isRhombusReversing, setIsRhombusReversing] = useState(false);
  const rhombusMorphDuration = 1.0;
  const rhombusMorphStartTime = useRef<number | null>(null);
  const rhombusReverseStartTime = useRef<number | null>(null);
  const wasRhombusActive = useRef(false);

  // Handle animation timings
  useEffect(() => {
    if (isSection3Or4InView && !wasSection3InView.current) {
      breakStartTime.current = performance.now();
      breakReverseStartTime.current = null;
      setBreakProgress(0);
      setIsBreakReversing(false);
    }
    if (!isSection3Or4InView && wasSection3InView.current) {
      breakReverseStartTime.current = performance.now();
      breakStartTime.current = null;
      setIsBreakReversing(true);
    }
    wasSection3InView.current = isSection3Or4InView;
  }, [isSection3Or4InView]);

  useEffect(() => {
    if (isSection5Or6InView && !wasSection5Or6InView.current) {
      ellipsoidMorphStartTime.current = performance.now();
      setEllipsoidMorph(0);
    }
    if (!isSection5Or6InView && wasSection5Or6InView.current) {
      setEllipsoidMorph(0);
      ellipsoidMorphStartTime.current = null;
    }
    wasSection5Or6InView.current = isSection5Or6InView;
  }, [isSection5Or6InView]);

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

  useEffect(() => {
    if (isIsometricFloorInView && !wasRhombusActive.current) {
      rhombusMorphStartTime.current = performance.now();
      rhombusReverseStartTime.current = null;
      setRhombusMorph(0);
      setIsRhombusReversing(false);
    }
    if (!isIsometricFloorInView && wasRhombusActive.current) {
      rhombusReverseStartTime.current = performance.now();
      rhombusMorphStartTime.current = null;
      setIsRhombusReversing(true);
    }
    wasRhombusActive.current = isIsometricFloorInView;
  }, [isIsometricFloorInView]);

  // Generate all shape positions
  useEffect(() => {
    // Generate flume shape
    let i = 0;
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const x = (col / (cols - 1) - 0.5) * 16 * mobileScaleFactor;
        const angle = (row / (rows - 1)) * Math.PI * 2;
        const maxRadius = 5.0 * mobileScaleFactor;
        const minRadius = 0.35 * mobileScaleFactor;
        const maxX = 12 * mobileScaleFactor;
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
    
    // Generate torus
    const R = 1.7 * mobileScaleFactor;
    const r = 0.4 * mobileScaleFactor;
    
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
    
    // Generate ellipsoid
    i = 0;
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const u = col / (cols - 1);
        const v = row / (rows - 1);
        const theta = u * Math.PI * 2;
        const phi = v * Math.PI;
        const r = 2.5 * mobileScaleFactor;
        const x = r * Math.sin(phi) * Math.cos(theta);
        const y = r * Math.cos(phi);
        const z = r * Math.sin(phi) * Math.sin(theta);
        
        ellipsoidPositions.current[i * 3] = x * 4.0 * mobileScaleFactor;
        ellipsoidPositions.current[i * 3 + 1] = y * 0.8 * mobileScaleFactor;
        ellipsoidPositions.current[i * 3 + 2] = z * 2.5 * mobileScaleFactor;
        i++;
      }
    }
    
    // Generate grid
    i = 0;
    const gridWidth = isMobile ? 26 * mobileScaleFactor : 16 * mobileScaleFactor;
    const gridHeight = isMobile ? 24 * mobileScaleFactor : 8 * mobileScaleFactor;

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
    
    // Generate perfect rhombus (diamond) shape
    i = 0;
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const u = col / (cols - 1);
        const v = row / (rows - 1);
        
        // Create square coordinates
        const x = (u - 0.5) * rhombusSize * 2;
        const z = (v - 0.5) * rhombusSize * 2;
        
        // Rotate 45 degrees to make a diamond
        const rotatedX = (x - z) / Math.sqrt(2);
        const rotatedZ = (x + z) / Math.sqrt(2);
        
        // Shift so one corner is at center
        const shiftedX = rotatedX + rhombusSize * centerShift;
        const shiftedZ = rotatedZ;
        
        // Apply isometric projection
        const y = rhombusHeight;
        
        // Add subtle grid undulations
        const gridOffsetX = Math.sin(v * Math.PI * 8) * 0.05;
        const gridOffsetZ = Math.sin(u * Math.PI * 8) * 0.05;
        
        rhombusPositions.current[i * 3] = (shiftedX + gridOffsetX) * isoXFactor + rhombusPositionX;
        rhombusPositions.current[i * 3 + 1] = (y + (shiftedX * isoYFactor + shiftedZ * isoYFactor) * 0.5) + rhombusPositionY;
        rhombusPositions.current[i * 3 + 2] = (shiftedZ + gridOffsetZ) * isoXFactor + rhombusPositionZ;
        i++;
      }
    }
    
    // Random break directions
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
  }, [cols, rows, count, mobileScaleFactor, isMobile]);

  // Torus position generator helper
  function generateTorusPositions(cols: number, rows: number, R: number, r: number): Float32Array {
    const count = cols * rows;
    const positions = new Float32Array(count * 3);
    let i = 0;
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const u = col / (cols - 1) * Math.PI * 2;
        const v = row / (rows - 1) * Math.PI * 2;
        
        const x0 = (R + r * Math.cos(v)) * Math.cos(u);
        const y0 = (R + r * Math.cos(v)) * Math.sin(u);
        const z0 = r * Math.sin(v);
        
        const thetaY = Math.PI / 2.8;
        const x1 = x0 * Math.cos(thetaY) + z0 * Math.sin(thetaY);
        const y1 = y0;
        const z1 = -x0 * Math.sin(thetaY) + z0 * Math.cos(thetaY);
        
        const thetaX = 122;
        const x2 = x1;
        const y2 = y1 * Math.cos(thetaX) - z1 * Math.sin(thetaX);
        const z2 = y1 * Math.sin(thetaX) + z1 * Math.cos(thetaX);
        
        positions[i * 3] = x2 * mobileScaleFactor;
        positions[i * 3 + 1] = y2 * mobileScaleFactor;
        positions[i * 3 + 2] = z2 * mobileScaleFactor;
        i++;
      }
    }
    return positions;
  }

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();
    let i = 0;
    const flowSpeed = 1.5;

    // Calculate morph factors
    const sphereTarget = isSection3Or4InView && !isSection5Or6InView ? 1 : 0;
    const ellipsoidTarget = isSection5Or6InView ? 1 : 0;
    let breakPhase = 0;
    
    if (isSection3Or4InView && breakStartTime.current !== null) {
      breakPhase = Math.min(1, (performance.now() - breakStartTime.current) / (breakDuration * 1000));
      setBreakProgress(breakPhase);
      if (breakPhase >= 1) {
        breakStartTime.current = null;
      }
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

    // Animate rhombus morph
    let rhombusMorphValue = rhombusMorph;
    if (isIsometricFloorInView && rhombusMorphStartTime.current !== null && rhombusMorph < 1) {
      rhombusMorphValue = Math.min(1, (performance.now() - rhombusMorphStartTime.current) / (rhombusMorphDuration * 1000));
      setRhombusMorph(rhombusMorphValue);
    } else if (isRhombusReversing && rhombusReverseStartTime.current !== null) {
      rhombusMorphValue = Math.max(0, 1 - (performance.now() - rhombusReverseStartTime.current) / (rhombusMorphDuration * 1000));
      setRhombusMorph(rhombusMorphValue);
      if (rhombusMorphValue <= 0) {
        rhombusReverseStartTime.current = null;
        setIsRhombusReversing(false);
      }
    }

    if (breakPhase > 0) {
      // Animate torus
      const spinSpeed = -0.5;
      const spinAngle = time * spinSpeed;
      const R = 1.7 * mobileScaleFactor;
      const r = 0.4 * mobileScaleFactor;
      const thetaY = Math.PI / 2.8;
      const thetaX = isMobile ? 14.7 : 14;
      const torusXOffset = isMobile ? 0.1 * mobileScaleFactor : isSmallLaptop ? 2.2 * mobileScaleFactor : 4.2 * mobileScaleFactor;
      const torusYOffset = isMobile ? -1.5 : 0;
      for (let idx = 0; idx < count; idx++) {
        const u = torusUVs.current[idx * 2];
        const v = torusUVs.current[idx * 2 + 1];
        const theta = u * Math.PI * 2 + spinAngle;
        const phi = v * Math.PI * 2;
        
        const x0 = (R + r * Math.cos(phi)) * Math.cos(theta);
        const y0 = (R + r * Math.cos(phi)) * Math.sin(theta);
        const z0 = r * Math.sin(phi);
        
        const x1 = x0 * Math.cos(thetaY) + z0 * Math.sin(thetaY);
        const y1 = y0;
        const z1 = -x0 * Math.sin(thetaY) + z0 * Math.cos(thetaY);
        
        const x2 = x1;
        const y2 = y1 * Math.cos(thetaX) - z1 * Math.sin(thetaX);
        const z2 = y1 * Math.sin(thetaX) + z1 * Math.cos(thetaX);
        
        const flumeX = flumePositions.current[idx * 3];
        const flumeY = flumePositions.current[idx * 3 + 1];
        const flumeZ = flumePositions.current[idx * 3 + 2];
        
        const morph = breakPhase;
        positions.current[idx * 3] = flumeX * (1 - morph) + (x2 + torusXOffset) * morph;
        positions.current[idx * 3 + 1] = flumeY * (1 - morph) + (y2 + torusYOffset) * morph; 
        positions.current[idx * 3 + 2] = flumeZ * (1 - morph) + z2 * morph;
      }
    } else if (isRhombusReversing || isIsometricFloorInView) {
      // Morph to/from rhombus (diamond)
      let targetPositions;
      if (isSection7OrFinalInView) {
        targetPositions = gridPositions.current;
      } else {
        targetPositions = flumePositions.current;
      }

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const idx = row * cols + col;
          const rhombusX = rhombusPositions.current[idx * 3];
          const rhombusY = rhombusPositions.current[idx * 3 + 1];
          const rhombusZ = rhombusPositions.current[idx * 3 + 2];
          
          const targetX = targetPositions[idx * 3];
          const targetY = targetPositions[idx * 3 + 1];
          const targetZ = targetPositions[idx * 3 + 2];
          
          // For reversing, we want to go from rhombus (1) to target (0)
          const morphValue = isRhombusReversing ? rhombusMorphValue : rhombusMorphValue;
          
          const px = rhombusX * morphValue + targetX * (1 - morphValue);
          const py = rhombusY * morphValue + targetY * (1 - morphValue);
          const pz = rhombusZ * morphValue + targetZ * (1 - morphValue);
          
          positions.current[idx * 3] = px;
          positions.current[idx * 3 + 1] = py;
          positions.current[idx * 3 + 2] = pz;
        }
      }
    } else if (ellipsoidTarget > 0.01) {
      // Morph from sphere to grid
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const idx = row * cols + col;
          const sphereX = spherePositions.current[idx * 3];
          const sphereY = spherePositions.current[idx * 3 + 1];
          const sphereZ = spherePositions.current[idx * 3 + 2];
          
          const gridX = gridPositions.current[idx * 3];
          const gridY = gridPositions.current[idx * 3 + 1];
          const gridZ = gridPositions.current[idx * 3 + 2];
          
          const px = sphereX * (1 - ellipsoidMorphValue) + gridX * ellipsoidMorphValue;
          const py = sphereY * (1 - ellipsoidMorphValue) + gridY * ellipsoidMorphValue;
          const pz = sphereZ * (1 - ellipsoidMorphValue) + gridZ * ellipsoidMorphValue;
          
          positions.current[idx * 3] = px;
          positions.current[idx * 3 + 1] = py;
          positions.current[idx * 3 + 2] = pz;
        }
      }
    } else if (isSection7OrFinalInView) {
      // Morph from grid to waves
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const idx = row * cols + col;
          const gridX = gridPositions.current[idx * 3];
          const gridY = gridPositions.current[idx * 3 + 1];
          const gridZ = gridPositions.current[idx * 3 + 2];
          
          const x = (col / (cols - 1) - 0.5) * 16 * mobileScaleFactor;
          const z = (row / (rows - 1) - 0.5) * 8 * mobileScaleFactor;
          const baseY = baseYPosition * mobileScaleFactor;
          const timeVal = time * 1.2;
          const waveAmplitude = 1.2 * mobileScaleFactor;
          const wave =
            Math.sin((col / (cols - 1)) * Math.PI * 3 + timeVal) * 0.5 +
            Math.cos((row / (rows - 1)) * Math.PI * 3 + timeVal * 0.7) * 0.3;
          const y = baseY + wave * waveAmplitude;
          
          const px = gridX * (1 - gridToWavesMorphValue) + x * gridToWavesMorphValue;
          const py = gridY * (1 - gridToWavesMorphValue) + y * gridToWavesMorphValue;
          const pz = gridZ * (1 - gridToWavesMorphValue) + z * gridToWavesMorphValue;
          
          positions.current[idx * 3] = px;
          positions.current[idx * 3 + 1] = py;
          positions.current[idx * 3 + 2] = pz;
        }
      }
    } else if (scrollFactor > 0.99) {
      // Flowing animation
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
      // Default: waves → funnel morph on scroll
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const x = (col / (cols - 1) - 0.5) * 16 * mobileScaleFactor;
          const z = (row / (rows - 1) - 0.5) * 8 * mobileScaleFactor;

          const baseY = baseYPosition * mobileScaleFactor;
          const topY = 0;
          const verticalOffset = baseY * (1 - scrollFactor) + topY * scrollFactor;

          const waveAmplitude = 1.2 * mobileScaleFactor;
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
    
    // Set particle size
    let currentParticleSize = particleSize;
    if (isSection5Or6InView) {
      currentParticleSize = isMobile ? 0.03 : 0.018;
    }
    if (mesh.current) {
      (mesh.current.material as THREE.PointsMaterial).size = currentParticleSize;
    }
  });

  return (
    <points ref={mesh}>
      <bufferGeometry ref={geometryRef}>
        <bufferAttribute
          attach="attributes-position"
          count={positions.current.length / 3}
          array={positions.current}
          itemSize={3}
          args={[positions.current, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#435575"
        size={particleSize}
        sizeAttenuation
        opacity={0.94}
        transparent
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

interface FlumeFunnelProps {
  isSection3Or4InView?: boolean;
  isSection5Or6InView?: boolean;
  isSection7OrFinalInView?: boolean;
  isIsometricFloorInView?: boolean;
}

const FlumeFunnel: React.FC<FlumeFunnelProps> = ({ 
  isSection3Or4InView, 
  isSection5Or6InView, 
  isSection7OrFinalInView,
  isIsometricFloorInView = false
}) => {
  const { width: windowWidth } = useWindowSize();
  const isMobile = windowWidth < 768;
  
  // Adjust camera based on device
  const cameraFov = isMobile ? 75 : 60;
  const cameraPositionForDiamond: [number, number, number] = isMobile ?  [0, 2, 10] : [0, 3, 7];
  const cameraPosition: [number, number, number] = isMobile ? [0, -1, 10] : [0, 0, 7];
  const [positions, setPositions] = useState(cameraPosition)

  const dpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio, 2) : 1;

  useEffect(() => {
    setPositions(isIsometricFloorInView ? cameraPositionForDiamond : cameraPosition)
  }, [isIsometricFloorInView, isMobile]);

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      zIndex: 1,
      pointerEvents: 'none',
      background: '#0B0E13',
    }}>
      <Canvas 
        key={`${positions[0]}-${positions[1]}-${positions[2]}`}
        camera={{ position: positions, fov: cameraFov }} 
        gl={{ antialias: false }}
        dpr={dpr}
      >
        <ambientLight intensity={0.5} />
        <GridToFlumeParticles 
          cols={isMobile ? 40 : 80} 
          rows={isMobile ? 20 : 40} 
          isSection3Or4InView={isSection3Or4InView} 
          isSection5Or6InView={isSection5Or6InView} 
          isSection7OrFinalInView={isSection7OrFinalInView}
          isIsometricFloorInView={isIsometricFloorInView}
        />
      </Canvas>
    </div>
  );
};

export default FlumeFunnel;