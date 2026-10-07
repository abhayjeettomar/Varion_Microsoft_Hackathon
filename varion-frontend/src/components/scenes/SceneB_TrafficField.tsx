import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface SceneBProps {
  viewMode: 'naive' | 'security';
  imbalanceStep?: number; // 1: SMOTE, 2: Rebalancing, 3: Class-weighted loss
}

export const SceneB_TrafficField: React.FC<SceneBProps> = ({ viewMode, imbalanceStep = 1 }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const animFrameRef = useRef<number | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05080D, 0.08);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 50);
    camera.position.set(0, 0, 6.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
    container.appendChild(renderer.domElement);

    // 1. Majority Normal Flows Cloud (~99% of total traffic)
    const normalCount = imbalanceStep === 2 ? 300 : 500;
    const normalBasePositions = new Float32Array(normalCount * 3);
    const normalPositions = new Float32Array(normalCount * 3);

    for (let i = 0; i < normalCount; i++) {
      const x = (Math.random() - 0.5) * 5.2;
      const y = (Math.random() - 0.5) * 3.6;
      const z = (Math.random() - 0.5) * 2.6;
      normalBasePositions[i * 3] = x;
      normalBasePositions[i * 3 + 1] = y;
      normalBasePositions[i * 3 + 2] = z;
      normalPositions[i * 3] = x;
      normalPositions[i * 3 + 1] = y;
      normalPositions[i * 3 + 2] = z;
    }

    const normalGeo = new THREE.BufferGeometry();
    normalGeo.setAttribute('position', new THREE.BufferAttribute(normalPositions, 3));
    const normalMat = new THREE.PointsMaterial({
      color: 0x64748B,
      size: 0.05,
      transparent: true,
      opacity: 0.7
    });
    const normalPoints = new THREE.Points(normalGeo, normalMat);
    scene.add(normalPoints);

    // 2. Rare Attack Minority Flows (<1% of total traffic)
    const attackCount = imbalanceStep === 1 || imbalanceStep === 2 ? 14 : 4;
    const attackPositions = new Float32Array(attackCount * 3);
    const attackCoords: [number, number, number][] = [
      [1.4, 0.8, -0.4],
      [-1.2, 0.9, 0.3],
      [0.6, -1.1, -0.2],
      [-0.8, -0.8, 0.5]
    ];

    for (let i = 0; i < attackCount; i++) {
      if (i < 4) {
        attackPositions[i * 3] = attackCoords[i][0];
        attackPositions[i * 3 + 1] = attackCoords[i][1];
        attackPositions[i * 3 + 2] = attackCoords[i][2];
      } else {
        const base = attackCoords[i % 4];
        attackPositions[i * 3] = base[0] + (Math.random() - 0.5) * 0.4;
        attackPositions[i * 3 + 1] = base[1] + (Math.random() - 0.5) * 0.4;
        attackPositions[i * 3 + 2] = base[2] + (Math.random() - 0.5) * 0.4;
      }
    }

    const attackGeo = new THREE.BufferGeometry();
    attackGeo.setAttribute('position', new THREE.BufferAttribute(attackPositions, 3));
    const attackMat = new THREE.PointsMaterial({
      color: viewMode === 'naive' ? 0x64748B : 0xEF4444,
      size: viewMode === 'naive' ? 0.05 : imbalanceStep === 3 ? 0.16 : 0.11,
      transparent: true,
      opacity: viewMode === 'naive' ? 0.7 : 0.95
    });
    const attackPoints = new THREE.Points(attackGeo, attackMat);
    scene.add(attackPoints);

    // Dynamic Pulsing Warning Halos around Attacks in Security Mode
    const halosGroup = new THREE.Group();
    scene.add(halosGroup);
    const haloRings: THREE.Mesh[] = [];

    if (viewMode === 'security') {
      const haloGeo = new THREE.RingGeometry(0.08, 0.12, 16);
      const haloMat = new THREE.MeshBasicMaterial({
        color: 0xEF4444,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.8
      });

      attackCoords.forEach(([x, y, z]) => {
        const halo = new THREE.Mesh(haloGeo, haloMat.clone());
        halo.position.set(x, y, z);
        halosGroup.add(halo);
        haloRings.push(halo);
      });
    }

    // Dynamic Animation Loop
    const clock = new THREE.Clock();

    const animate = () => {
      animFrameRef.current = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      // Ripple wave through normal particles
      const posAttr = normalGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < normalCount; i++) {
        const bx = normalBasePositions[i * 3];
        const by = normalBasePositions[i * 3 + 1];
        const bz = normalBasePositions[i * 3 + 2];
        const wave = Math.sin(time * 1.5 + bx * 1.2) * 0.08;
        posAttr.setY(i, by + wave);
      }
      posAttr.needsUpdate = true;

      // Rotate point field gently
      normalPoints.rotation.y = time * 0.04;
      attackPoints.rotation.y = time * 0.04;
      halosGroup.rotation.y = time * 0.04;

      // Pulse halo rings
      if (viewMode === 'security') {
        const pulseCycle = (time * 2.0) % 1.0;
        haloRings.forEach(halo => {
          const s = 0.8 + pulseCycle * 1.8;
          halo.scale.set(s, s, s);
          (halo.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.8 * (1.0 - pulseCycle));
        });
      }

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      normalGeo.dispose();
      normalMat.dispose();
      attackGeo.dispose();
      attackMat.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [viewMode, imbalanceStep]);

  return (
    <div className="relative w-full h-full min-h-[300px] flex flex-col select-none font-sans">
      <div ref={containerRef} className="flex-1 w-full h-full" />
      <div className="absolute top-4 right-4 text-xs font-mono px-3 py-1.5 rounded-lg bg-slate-950/90 border border-slate-800 text-slate-300 backdrop-blur-md shadow-md">
        {viewMode === 'naive' 
          ? 'Naive Accuracy View: Attack Minority (<1%) Classified Normal & Missed' 
          : 'Security View: Class-Weighted Model Surfacing Rare Threats with Beacon Rings'}
      </div>
    </div>
  );
};
