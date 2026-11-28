'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function BackgroundCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Respect reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let animationFrameId: number;
    let isVisible = true;

    // Setup Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x080808, 0.0018);

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      1,
      1500
    );
    camera.position.z = 520;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);

    // Particle Count based on screen size
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 65 : 140;
    const maxConnectionDistance = isMobile ? 85 : 115;

    // Particle Positions & Velocities
    const particlePositions = new Float32Array(particleCount * 3);
    const particleVelocities: { x: number; y: number; z: number }[] = [];

    const spreadX = isMobile ? 600 : 1000;
    const spreadY = isMobile ? 500 : 700;
    const spreadZ = 400;

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * spreadX;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * spreadY;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * spreadZ;

      particleVelocities.push({
        x: (Math.random() - 0.5) * 0.28,
        y: (Math.random() - 0.5) * 0.28,
        z: (Math.random() - 0.5) * 0.22
      });
    }

    // Particle Points
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

    // Warm Silver particle material
    const particleMaterial = new THREE.PointsMaterial({
      color: 0xC5C2BB,
      size: isMobile ? 2.5 : 3.0,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // Line Connections Geometry
    const maxConnections = (particleCount * (particleCount - 1)) / 2;
    const linePositions = new Float32Array(maxConnections * 6);
    const lineColors = new Float32Array(maxConnections * 6);

    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    lineGeometry.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));

    const lineMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending
    });

    const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(lines);

    // Mouse Tracking for subtle parallax
    let mouseX = 0;
    let mouseY = 0;
    let targetCameraX = 0;
    let targetCameraY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX - window.innerWidth / 2) * 0.15;
      mouseY = (e.clientY - window.innerHeight / 2) * 0.15;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Handle Resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize, { passive: true });

    // Visibility Observer to pause when off-screen / tab inactive
    const handleVisibilityChange = () => {
      isVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Animation Loop
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (!isVisible) return;

      // Smooth camera interpolation toward mouse
      targetCameraX += (mouseX - targetCameraX) * 0.035;
      targetCameraY += (-mouseY - targetCameraY) * 0.035;
      camera.position.x = targetCameraX;
      camera.position.y = targetCameraY;
      camera.lookAt(scene.position);

      // Rotate scene slowly
      scene.rotation.y += 0.0004;

      // Update particle positions
      const positions = particleGeometry.attributes.position.array as Float32Array;

      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] += particleVelocities[i].x;
        positions[i * 3 + 1] += particleVelocities[i].y;
        positions[i * 3 + 2] += particleVelocities[i].z;

        // Boundary bounce
        if (Math.abs(positions[i * 3]) > spreadX / 2) particleVelocities[i].x *= -1;
        if (Math.abs(positions[i * 3 + 1]) > spreadY / 2) particleVelocities[i].y *= -1;
        if (Math.abs(positions[i * 3 + 2]) > spreadZ / 2) particleVelocities[i].z *= -1;
      }
      particleGeometry.attributes.position.needsUpdate = true;

      // Calculate Connections between nearby particles
      let lineIndex = 0;
      let colorIndex = 0;
      const linePos = lineGeometry.attributes.position.array as Float32Array;
      const lineCol = lineGeometry.attributes.color.array as Float32Array;

      for (let i = 0; i < particleCount; i++) {
        for (let j = i + 1; j < particleCount; j++) {
          const dx = positions[i * 3] - positions[j * 3];
          const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
          const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (dist < maxConnectionDistance) {
            const alpha = 1.0 - dist / maxConnectionDistance;

            linePos[lineIndex++] = positions[i * 3];
            linePos[lineIndex++] = positions[i * 3 + 1];
            linePos[lineIndex++] = positions[i * 3 + 2];

            linePos[lineIndex++] = positions[j * 3];
            linePos[lineIndex++] = positions[j * 3 + 1];
            linePos[lineIndex++] = positions[j * 3 + 2];

            // Warm silver fade to charcoal
            const r = 0.77 * alpha;
            const g = 0.76 * alpha;
            const b = 0.73 * alpha;

            lineCol[colorIndex++] = r;
            lineCol[colorIndex++] = g;
            lineCol[colorIndex++] = b;

            lineCol[colorIndex++] = r;
            lineCol[colorIndex++] = g;
            lineCol[colorIndex++] = b;
          }
        }
      }

      lineGeometry.setDrawRange(0, lineIndex / 3);
      lineGeometry.attributes.position.needsUpdate = true;
      lineGeometry.attributes.color.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup resources properly
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);

      particleGeometry.dispose();
      particleMaterial.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 0,
        opacity: 0.65
      }}
      aria-hidden="true"
    />
  );
}
