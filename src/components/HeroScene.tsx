import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function HeroScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      // Gracefully skip WebGL if unavailable on the device
      return;
    }

    const scene = new THREE.Scene();
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.z = 9;

    const isMobile = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Subtle geometric wireframe torus knot
    const knotGeometry = new THREE.TorusKnotGeometry(2.15, 0.52, isMobile ? 72 : 120, 16);
    const knotMaterial = new THREE.MeshBasicMaterial({
      color: 0xcaff47,
      wireframe: true,
      transparent: true,
      opacity: 0.085,
    });
    const torusKnot = new THREE.Mesh(knotGeometry, knotMaterial);
    torusKnot.position.set(isMobile ? 0 : 2.8, isMobile ? 0.6 : 0.15, -1.5);
    scene.add(torusKnot);

    // Secondary accent ring
    const ringGeometry = new THREE.RingGeometry(3.4, 3.43, 96);
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0x8b6cff,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.14,
    });
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    ring.position.copy(torusKnot.position);
    ring.rotation.x = Math.PI * 0.36;
    ring.rotation.y = Math.PI * 0.14;
    scene.add(ring);

    // Ambient particle constellation
    const particleCount = isMobile ? 220 : 520;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const colorCyan = new THREE.Color('#CAFF47');
    const colorIndigo = new THREE.Color('#FF62B8');
    const colorSlate = new THREE.Color('#94A3B8');

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 20;
      positions[i3 + 1] = (Math.random() - 0.5) * 12;
      positions[i3 + 2] = (Math.random() - 0.5) * 10 - 2;

      const mix = Math.random();
      const c = mix < 0.33 ? colorCyan : mix < 0.66 ? colorIndigo : colorSlate;
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particlesMaterial = new THREE.PointsMaterial({
      size: isMobile ? 0.045 : 0.038,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      sizeAttenuation: true,
      depthWrite: false,
    });

    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    // Pointer parallax state
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handlePointerMove = (e: MouseEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Initial static frame
    renderer.render(scene, camera);

    let frameId = 0;
    let isVisible = true;
    const clock = new THREE.Clock();

    const handleVisibilityChange = () => {
      isVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    if (!prefersReducedMotion) {
      const animate = () => {
        frameId = requestAnimationFrame(animate);
        if (!isVisible) return;

        const elapsed = clock.getElapsedTime();

        pointer.x += (pointer.targetX - pointer.x) * 0.04;
        pointer.y += (pointer.targetY - pointer.y) * 0.04;

        torusKnot.rotation.x = elapsed * 0.11 + pointer.y * 0.25;
        torusKnot.rotation.y = elapsed * 0.16 + pointer.x * 0.3;

        ring.rotation.z = -elapsed * 0.08;
        ring.rotation.x = Math.PI * 0.36 + pointer.y * 0.12;

        particles.rotation.y = elapsed * 0.025 + pointer.x * 0.08;
        particles.rotation.x = -pointer.y * 0.05;

        renderer.render(scene, camera);
      };
      animate();
    }

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      knotGeometry.dispose();
      knotMaterial.dispose();
      ringGeometry.dispose();
      ringMaterial.dispose();
      particlesGeometry.dispose();
      particlesMaterial.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-90"
    />
  );
}
