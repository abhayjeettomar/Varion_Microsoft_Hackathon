import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface SceneCProps {
  scrubProgress: number; // 0 to 1
  isRetrained: boolean;
}

export const SceneC_DriftSpace: React.FC<SceneCProps> = ({ scrubProgress, isRetrained }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const animFrameRef = useRef<number | null>(null);
  const boundaryPlaneRef = useRef<THREE.Mesh | null>(null);
  const currentCloudRef = useRef<THREE.Points | null>(null);
  const scanLineRef = useRef<THREE.Line | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05080D, 0.08);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 50);
    camera.position.set(0, 1.2, 5.5);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
    container.appendChild(renderer.domElement);

    // 1. Reference Distribution Cloud (Baseline)
    const refCount = 200;
    const refPositions = new Float32Array(refCount * 3);
    for (let i = 0; i < refCount; i++) {
      refPositions[i * 3] = -1.2 + (Math.random() - 0.5) * 1.6;
      refPositions[i * 3 + 1] = (Math.random() - 0.5) * 1.4;
      refPositions[i * 3 + 2] = (Math.random() - 0.5) * 1.4;
    }
    const refGeo = new THREE.BufferGeometry();
    refGeo.setAttribute('position', new THREE.BufferAttribute(refPositions, 3));
    const refMat = new THREE.PointsMaterial({
      color: 0x0EA5E9,
      size: 0.07,
      transparent: true,
      opacity: 0.8
    });
    const refCloud = new THREE.Points(refGeo, refMat);
    scene.add(refCloud);

    // 2. Current Distribution Cloud (Drifting away from baseline)
    const currCount = 200;
    const currPositions = new Float32Array(currCount * 3);
    for (let i = 0; i < currCount; i++) {
      currPositions[i * 3] = 0.8 + (Math.random() - 0.5) * 1.6;
      currPositions[i * 3 + 1] = (Math.random() - 0.5) * 1.4;
      currPositions[i * 3 + 2] = (Math.random() - 0.5) * 1.4;
    }
    const currGeo = new THREE.BufferGeometry();
    currGeo.setAttribute('position', new THREE.BufferAttribute(currPositions, 3));
    const currMat = new THREE.PointsMaterial({
      color: 0xF97316,
      size: 0.075,
      transparent: true,
      opacity: 0.85
    });
    const currentCloud = new THREE.Points(currGeo, currMat);
    scene.add(currentCloud);
    currentCloudRef.current = currentCloud;

    // 3. Model Decision Boundary Plane with Grid Lines
    const planeGeo = new THREE.PlaneGeometry(3.6, 2.6, 6, 6);
    const planeMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.25,
      wireframe: true
    });
    const boundaryPlane = new THREE.Mesh(planeGeo, planeMat);
    boundaryPlane.rotation.y = Math.PI / 4;
    scene.add(boundaryPlane);
    boundaryPlaneRef.current = boundaryPlane;

    // 4. Sweeping Scanning Laser Line on Boundary
    const scanGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-1.8, 0, 0),
      new THREE.Vector3(1.8, 0, 0)
    ]);
    const scanMat = new THREE.LineBasicMaterial({
      color: 0x00ffff,
      transparent: true,
      opacity: 0.8,
      linewidth: 2
    });
    const scanLine = new THREE.Line(scanGeo, scanMat);
    boundaryPlane.add(scanLine);
    scanLineRef.current = scanLine;

    // 5. Divergence Threshold Plane (Conceptual indicator)
    const thresholdGeo = new THREE.PlaneGeometry(3.6, 2.6);
    const thresholdMat = new THREE.MeshBasicMaterial({
      color: 0xEF4444,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.2,
      wireframe: true
    });
    const thresholdPlane = new THREE.Mesh(thresholdGeo, thresholdMat);
    thresholdPlane.position.set(1.5, 0, 0);
    thresholdPlane.rotation.y = Math.PI / 4;
    scene.add(thresholdPlane);

    // Animation Loop
    const clock = new THREE.Clock();
    const animate = () => {
      animFrameRef.current = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      // Scan laser sweeping back and forth on decision plane
      if (scanLineRef.current) {
        scanLineRef.current.position.y = Math.sin(time * 2.5) * 1.1;
      }

      // Gentle cloud bobbing
      refCloud.rotation.y = Math.sin(time * 0.3) * 0.05;
      if (currentCloudRef.current) {
        currentCloudRef.current.rotation.y = Math.cos(time * 0.35) * 0.05;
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
      refGeo.dispose();
      refMat.dispose();
      currGeo.dispose();
      currMat.dispose();
      planeGeo.dispose();
      planeMat.dispose();
      thresholdGeo.dispose();
      thresholdMat.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Update drift position based on scrubber & re-aligned boundary plane
  useEffect(() => {
    if (!currentCloudRef.current || !boundaryPlaneRef.current) return;

    const driftX = 0.8 + scrubProgress * 1.4;
    currentCloudRef.current.position.x = driftX - 0.8;

    if (isRetrained) {
      boundaryPlaneRef.current.position.x = (driftX - 0.8) / 2;
      boundaryPlaneRef.current.rotation.y = Math.PI / 3.5;
    } else {
      boundaryPlaneRef.current.position.x = 0;
      boundaryPlaneRef.current.rotation.y = Math.PI / 4;
    }
  }, [scrubProgress, isRetrained]);

  return (
    <div className="relative w-full h-full min-h-[300px] flex flex-col select-none font-sans">
      <div ref={containerRef} className="flex-1 w-full h-full" />
      <div className="absolute top-4 left-4 flex items-center gap-4 text-xs font-mono px-3.5 py-2 rounded-lg bg-slate-950/90 border border-slate-800 text-slate-300 backdrop-blur-md shadow-md">
        <span className="flex items-center gap-1.5 font-medium">
          <span className="w-2.5 h-2.5 rounded-full bg-sky-400" /> Reference Baseline
        </span>
        <span className="flex items-center gap-1.5 font-medium">
          <span className="w-2.5 h-2.5 rounded-full bg-orange-400" /> Live Flow Telemetry
        </span>
        <span className="flex items-center gap-1.5 font-medium">
          <span className="w-2.5 h-2.5 border border-red-500" /> KS Divergence Threshold
        </span>
      </div>
    </div>
  );
};
