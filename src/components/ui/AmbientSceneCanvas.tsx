"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Lightweight Three.js depth field behind the hero & upper viewport.
 * Automatically pauses rendering when scrolled off-screen so video playback gets 100% GPU headroom.
 */
export function AmbientSceneCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let animationFrameId = 0;
    let isInViewport = true;

    try {
      const scene = new THREE.Scene();
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
      camera.position.z = 11;

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(width, height);
      renderer.setClearColor(0x000000, 0);
      container.appendChild(renderer.domElement);

      const particleCount = 130;
      const positions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);
      const blue = new THREE.Color("#356BFF");
      const white = new THREE.Color("#A8B8E8");

      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 24;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;

        const c = i % 3 === 0 ? blue : white;
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
      }

      const particleGeometry = new THREE.BufferGeometry();
      particleGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3)
      );
      particleGeometry.setAttribute(
        "color",
        new THREE.BufferAttribute(colors, 3)
      );

      const particleMaterial = new THREE.PointsMaterial({
        size: 0.055,
        vertexColors: true,
        transparent: true,
        opacity: 0.52,
        depthWrite: false,
      });

      const particles = new THREE.Points(particleGeometry, particleMaterial);
      scene.add(particles);

      const ringGeo1 = new THREE.TorusGeometry(4.4, 0.012, 12, 96);
      const ringMat1 = new THREE.MeshBasicMaterial({
        color: 0x356bff,
        transparent: true,
        opacity: 0.16,
      });
      const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
      ring1.position.set(2.4, 0.2, -2.5);
      ring1.rotation.set(Math.PI * 0.36, Math.PI * 0.12, 0);
      scene.add(ring1);

      const ringGeo2 = new THREE.TorusGeometry(2.9, 0.01, 12, 80);
      const ringMat2 = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.07,
      });
      const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
      ring2.position.set(2.4, 0.2, -2.5);
      ring2.rotation.set(-Math.PI * 0.28, Math.PI * 0.22, 0);
      scene.add(ring2);

      let targetX = 0;
      let targetY = 0;

      const updateTargetFromCoords = (clientX: number, clientY: number) => {
        if (!isInViewport) return;
        const w = window.innerWidth || 1;
        const h = window.innerHeight || 1;
        targetX = (clientX / w - 0.5) * 1.1;
        targetY = -(clientY / h - 0.5) * 0.8;
      };

      const handlePointerMove = (e: PointerEvent) => {
        updateTargetFromCoords(e.clientX, e.clientY);
      };

      const handleTouchStartOrMove = (e: TouchEvent) => {
        const touch = e.touches[0];
        if (!touch) return;
        updateTargetFromCoords(touch.clientX, touch.clientY);
      };

      const handleResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      const clock = new THREE.Clock();

      const animate = () => {
        if (!isInViewport || document.hidden) {
          animationFrameId = 0;
          return;
        }
        animationFrameId = window.requestAnimationFrame(animate);

        const elapsed = clock.getElapsedTime();
        particles.rotation.y = elapsed * 0.025 + targetX * 0.16;
        particles.rotation.x = Math.sin(elapsed * 0.1) * 0.04 + targetY * 0.12;

        ring1.rotation.z = elapsed * 0.06;
        ring1.rotation.y = Math.PI * 0.12 + targetX * 0.24;
        ring2.rotation.z = -elapsed * 0.045;
        ring2.rotation.x = -Math.PI * 0.28 + targetY * 0.22;

        camera.position.x += (targetX * 0.55 - camera.position.x) * 0.045;
        camera.position.y += (targetY * 0.45 - camera.position.y) * 0.045;

        renderer?.render(scene, camera);
      };

      const startLoop = () => {
        if (animationFrameId === 0 && isInViewport && !document.hidden) {
          clock.getDelta();
          animate();
        }
      };

      const observer = new IntersectionObserver(
        ([entry]) => {
          isInViewport = entry.isIntersecting;
          if (isInViewport) {
            startLoop();
          } else if (animationFrameId !== 0) {
            window.cancelAnimationFrame(animationFrameId);
            animationFrameId = 0;
          }
        },
        { threshold: 0.01 }
      );
      observer.observe(container);

      const handleVisibilityChange = () => {
        if (document.hidden && animationFrameId !== 0) {
          window.cancelAnimationFrame(animationFrameId);
          animationFrameId = 0;
        } else if (!document.hidden) {
          startLoop();
        }
      };

      window.addEventListener("pointermove", handlePointerMove, {
        passive: true,
      });
      window.addEventListener("touchstart", handleTouchStartOrMove, {
        passive: true,
      });
      window.addEventListener("touchmove", handleTouchStartOrMove, {
        passive: true,
      });
      window.addEventListener("resize", handleResize, { passive: true });
      document.addEventListener("visibilitychange", handleVisibilityChange);

      startLoop();

      return () => {
        observer.disconnect();
        if (animationFrameId !== 0) {
          window.cancelAnimationFrame(animationFrameId);
        }
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("touchstart", handleTouchStartOrMove);
        window.removeEventListener("touchmove", handleTouchStartOrMove);
        window.removeEventListener("resize", handleResize);
        document.removeEventListener("visibilitychange", handleVisibilityChange);
        particleGeometry.dispose();
        particleMaterial.dispose();
        ringGeo1.dispose();
        ringMat1.dispose();
        ringGeo2.dispose();
        ringMat2.dispose();
        if (renderer) {
          renderer.dispose();
          renderer.domElement.remove();
        }
      };
    } catch {
      return undefined;
    }
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-90"
    />
  );
}
