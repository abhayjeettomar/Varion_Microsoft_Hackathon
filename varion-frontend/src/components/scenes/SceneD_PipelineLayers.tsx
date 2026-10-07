import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { PROJECT_FACTS } from '../../content/projectFacts';

interface SceneDProps {
  activeStageIndex: number; // 0 to 5
}

export const SceneD_PipelineLayers: React.FC<SceneDProps> = ({ activeStageIndex }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const animFrameRef = useRef<number | null>(null);
  const cameraTargetX = useRef<number>(0);
  const currentCameraX = useRef<number>(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05080D, 0.08);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 50);
    camera.position.set(0, 1.4, 5.0);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
    container.appendChild(renderer.domElement);

    // Dynamic Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x38bdf8, 1.5);
    dirLight.position.set(3, 5, 4);
    scene.add(dirLight);

    // 5 Stages + 1 Analyst Decision Endpoint
    const platformsGroup = new THREE.Group();
    scene.add(platformsGroup);

    const stages = PROJECT_FACTS.pipelineStages;
    const platformMeshes: THREE.Mesh[] = [];

    stages.forEach((stg, i) => {
      const posX = (i - 2.5) * 1.8;
      const posZ = -i * 0.4;

      const isDone = stg.status === 'DONE';
      const isEndpoint = stg.status === 'ENDPOINT';

      const geo = new THREE.BoxGeometry(1.2, 0.12, 1.2);
      const mat = new THREE.MeshStandardMaterial({
        color: isEndpoint ? 0x0EA5E9 : isDone ? 0x10B981 : 0x334155,
        wireframe: !isDone && !isEndpoint,
        roughness: 0.35,
        metalness: 0.6,
        emissive: isEndpoint ? 0x0EA5E9 : isDone ? 0x10B981 : 0x000000,
        emissiveIntensity: 0.35
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(posX, 0, posZ);
      platformsGroup.add(mesh);
      platformMeshes.push(mesh);
    });

    // Particle flow stream connecting platforms
    const streamCount = 90;
    const streamPositions = new Float32Array(streamCount * 3);
    const streamProgress: number[] = [];

    for (let i = 0; i < streamCount; i++) {
      streamProgress.push(Math.random());
    }

    const streamGeo = new THREE.BufferGeometry();
    streamGeo.setAttribute('position', new THREE.BufferAttribute(streamPositions, 3));
    const streamMat = new THREE.PointsMaterial({
      color: 0x38BDF8,
      size: 0.08,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending
    });
    const streamParticles = new THREE.Points(streamGeo, streamMat);
    scene.add(streamParticles);

    const clock = new THREE.Clock();
    const animate = () => {
      animFrameRef.current = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const time = clock.getElapsedTime();

      // Camera interpolation
      currentCameraX.current = THREE.MathUtils.lerp(currentCameraX.current, cameraTargetX.current, 0.1);
      camera.position.x = currentCameraX.current;
      camera.lookAt(currentCameraX.current, 0, -activeStageIndex * 0.4);

      // Pulse active platform
      platformMeshes.forEach((mesh, idx) => {
        if (idx === activeStageIndex) {
          mesh.position.y = Math.sin(time * 3.0) * 0.04;
        } else {
          mesh.position.y = 0;
        }
      });

      // Flowing particle data packets
      const posAttr = streamGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < streamCount; i++) {
        streamProgress[i] = (streamProgress[i] + delta * 0.22) % 1;
        const totalX = (streamProgress[i] * 5 - 2.5) * 1.8;
        const totalZ = -(streamProgress[i] * 5) * 0.4;
        posAttr.setXYZ(i, totalX, 0.22 + Math.sin(streamProgress[i] * Math.PI * 5) * 0.12, totalZ);
      }
      posAttr.needsUpdate = true;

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
      streamGeo.dispose();
      streamMat.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [activeStageIndex]);

  useEffect(() => {
    cameraTargetX.current = (activeStageIndex - 2.5) * 1.8;
  }, [activeStageIndex]);

  return (
    <div className="relative w-full h-full min-h-[300px] flex flex-col select-none font-sans">
      <div ref={containerRef} className="flex-1 w-full h-full" />
      <div className="absolute top-4 left-4 text-xs font-mono px-3.5 py-2 rounded-lg bg-slate-950/90 border border-slate-800 text-slate-300 backdrop-blur-md shadow-md">
        Solid Platforms = Implemented Stage · Outlined = Planned · Final Node = Human Advisory Endpoint
      </div>
    </div>
  );
};
