import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { SYNTHETIC_TOPOLOGY_NODES, SYNTHETIC_ALERTS, SeverityLevel, TopologyNode } from '../../content/projectFacts';
import { SeverityBadge } from '../common/SeverityBadge';
import { RotateCcw, ZoomIn, ZoomOut, Sparkles } from 'lucide-react';

interface SceneAProps {
  activeFilter?: SeverityLevel | 'ALL' | string;
  selectedAlertId?: string | null;
  onSelectAlert?: (alertId: string) => void;
  hoveredTimelineAlertId?: string | null;
}

// Helper to create a soft, flicker-free radial glow texture in memory
function createGlowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
  gradient.addColorStop(0.25, 'rgba(255, 255, 255, 0.7)');
  gradient.addColorStop(0.6, 'rgba(255, 255, 255, 0.2)');
  gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export const SceneA_ThreatTopology: React.FC<SceneAProps> = ({
  activeFilter = 'ALL',
  selectedAlertId,
  onSelectAlert,
  hoveredTimelineAlertId
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredNode, setHoveredNode] = useState<TopologyNode | null>(null);

  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const nodeMeshesRef = useRef<Map<string, THREE.Group>>(new Map());
  const graphGroupRef = useRef<THREE.Group | null>(null);
  const targetReticleRef = useRef<THREE.Sprite | null>(null);

  // Default camera distance & rotation
  const DEFAULT_Z = 6.8;
  const targetRotX = useRef<number>(0);
  const targetRotY = useRef<number>(0);
  const currentRotX = useRef<number>(0);
  const currentRotY = useRef<number>(0);

  const targetZoom = useRef<number>(DEFAULT_Z);
  const currentZoom = useRef<number>(DEFAULT_Z);

  // Interaction tracking
  const isDragging = useRef<boolean>(false);
  const prevMouse = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragDistance = useRef<number>(0);
  const mousePos = useRef<THREE.Vector2>(new THREE.Vector2(-999, -999));
  const mouseNeedsCheck = useRef<boolean>(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
    camera.position.set(0, 0, DEFAULT_Z);
    cameraRef.current = camera;

    // 2. High-Performance WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
    rendererRef.current = renderer;
    container.appendChild(renderer.domElement);

    // 3. Emotional Celestial Lighting
    const ambientLight = new THREE.AmbientLight(0xdbeafe, 1.2);
    scene.add(ambientLight);

    const cosmicStarLight = new THREE.DirectionalLight(0x60a5fa, 1.8);
    cosmicStarLight.position.set(5, 6, 8);
    scene.add(cosmicStarLight);

    const warmCoreLight = new THREE.PointLight(0x38bdf8, 2.0, 15);
    warmCoreLight.position.set(0, 0, 3);
    scene.add(warmCoreLight);

    // Shared soft glow texture (flicker-free, additive)
    const glowTexture = createGlowTexture();

    // 4. Universe Galaxy Background (Stars & Cosmic Nebula Clouds)
    const galaxyGroup = new THREE.Group();
    scene.add(galaxyGroup);

    // A. Twinkling Universe Starfield (1,200 stars)
    const starCount = 1200;
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount; i++) {
      // Distribute stars in spherical deep space shell
      const r = 10 + Math.random() * 20;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPositions[i * 3 + 2] = r * Math.cos(phi);

      // Celestial color mix: diamond white, ice blue, ethereal violet, soft gold
      const rand = Math.random();
      if (rand < 0.55) {
        // Ice Blue / Diamond White
        starColors[i * 3] = 0.85;
        starColors[i * 3 + 1] = 0.92;
        starColors[i * 3 + 2] = 1.0;
      } else if (rand < 0.8) {
        // Deep Azure Blue
        starColors[i * 3] = 0.35;
        starColors[i * 3 + 1] = 0.65;
        starColors[i * 3 + 2] = 1.0;
      } else if (rand < 0.92) {
        // Soft Cosmic Violet
        starColors[i * 3] = 0.75;
        starColors[i * 3 + 1] = 0.45;
        starColors[i * 3 + 2] = 0.95;
      } else {
        // Starlight Gold
        starColors[i * 3] = 1.0;
        starColors[i * 3 + 1] = 0.88;
        starColors[i * 3 + 2] = 0.65;
      }
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

    const starMat = new THREE.PointsMaterial({
      size: 0.08,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const starField = new THREE.Points(starGeo, starMat);
    galaxyGroup.add(starField);

    // B. Cosmic Nebula Dust Clouds (Ethereal galaxy clouds)
    const nebulaCount = 180;
    const nebulaPositions = new Float32Array(nebulaCount * 3);
    const nebulaColors = new Float32Array(nebulaCount * 3);

    for (let i = 0; i < nebulaCount; i++) {
      const radius = 6 + Math.random() * 12;
      const angle = (i / nebulaCount) * Math.PI * 2 + Math.random() * 0.5;

      nebulaPositions[i * 3] = Math.cos(angle) * radius + (Math.random() - 0.5) * 4;
      nebulaPositions[i * 3 + 1] = Math.sin(angle) * (radius * 0.55) + (Math.random() - 0.5) * 3;
      nebulaPositions[i * 3 + 2] = -4 - Math.random() * 8;

      // Deep galactic nebula hues
      nebulaColors[i * 3] = 0.12 + Math.random() * 0.2;
      nebulaColors[i * 3 + 1] = 0.35 + Math.random() * 0.35;
      nebulaColors[i * 3 + 2] = 0.75 + Math.random() * 0.25;
    }

    const nebulaGeo = new THREE.BufferGeometry();
    nebulaGeo.setAttribute('position', new THREE.BufferAttribute(nebulaPositions, 3));
    nebulaGeo.setAttribute('color', new THREE.BufferAttribute(nebulaColors, 3));

    const nebulaMat = new THREE.PointsMaterial({
      size: 0.55,
      vertexColors: true,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const nebulaField = new THREE.Points(nebulaGeo, nebulaMat);
    galaxyGroup.add(nebulaField);

    // 5. Main Constellation Graph Group
    const graphGroup = new THREE.Group();
    scene.add(graphGroup);
    graphGroupRef.current = graphGroup;

    // Ethereal Constellation Tier Orbital Rings
    const tierRings: THREE.Line[] = [];
    [1.6, 2.7, 3.9].forEach((radius, idx) => {
      const ringGeo = new THREE.BufferGeometry();
      const points = [];
      const segments = 80;
      for (let i = 0; i <= segments; i++) {
        const theta = (i / segments) * Math.PI * 2;
        points.push(new THREE.Vector3(Math.cos(theta) * radius, Math.sin(theta) * (radius * 0.65), -0.2));
      }
      ringGeo.setFromPoints(points);
      const ringMat = new THREE.LineBasicMaterial({
        color: idx === 0 ? 0x38bdf8 : idx === 1 ? 0x60a5fa : 0x1e3a8a,
        transparent: true,
        opacity: idx === 2 ? 0.3 : 0.2,
        depthWrite: false
      });
      const ring = new THREE.Line(ringGeo, ringMat);
      graphGroup.add(ring);
      tierRings.push(ring);
    });

    // 6. Constellation Celestial Nodes (Planets & Beacons)
    const meshMap = new Map<string, THREE.Group>();
    const nodeBasePositions = new Map<string, THREE.Vector3>();
    const nodeGlowSprites: { sprite: THREE.Sprite; baseScale: number; speed: number; isThreat: boolean }[] = [];

    // Smooth spherical geometry (no jagged facets)
    const sphereGeo = new THREE.SphereGeometry(1, 24, 24);

    SYNTHETIC_TOPOLOGY_NODES.forEach((node, idx) => {
      const basePos = new THREE.Vector3(node.coords[0] * 1.15, node.coords[1] * 0.98, node.coords[2]);
      nodeBasePositions.set(node.id, basePos);

      const nodeGroup = new THREE.Group();
      nodeGroup.position.copy(basePos);
      nodeGroup.userData = { nodeId: node.id, basePos, index: idx };

      let coreColor = 0x38bdf8;
      let glowColor = 0x0284c7;
      let scale = 0.22;
      let emissive = 0x0284c7;
      let emissiveIntensity = 0.35;
      const isCritical = node.severity === 'CRITICAL';
      const isHigh = node.severity === 'HIGH';
      const isWarning = node.severity === 'WARNING';

      if (isCritical) {
        coreColor = 0xef4444;
        glowColor = 0xf87171;
        scale = 0.30;
        emissive = 0xef4444;
        emissiveIntensity = 0.65;
      } else if (isHigh) {
        coreColor = 0xf97316;
        glowColor = 0xfb923c;
        scale = 0.26;
        emissive = 0xf97316;
        emissiveIntensity = 0.55;
      } else if (isWarning) {
        coreColor = 0xeab308;
        glowColor = 0xfde047;
        scale = 0.24;
        emissive = 0xeab308;
        emissiveIntensity = 0.45;
      }

      // Pristine Solid Celestial Sphere (NO wireframe cage = ZERO flicker)
      const coreMat = new THREE.MeshStandardMaterial({
        color: coreColor,
        roughness: 0.2,
        metalness: 0.45,
        emissive,
        emissiveIntensity
      });
      const coreMesh = new THREE.Mesh(sphereGeo, coreMat);
      coreMesh.scale.set(scale, scale, scale);
      coreMesh.userData = { nodeId: node.id };
      nodeGroup.add(coreMesh);

      // Ethereal Soft Glow Billboard Sprite (Zero z-fighting, zero flicker, gorgeous atmosphere)
      const spriteMat = new THREE.SpriteMaterial({
        map: glowTexture,
        color: glowColor,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        opacity: isCritical ? 0.9 : isHigh ? 0.75 : 0.6
      });
      const glowSprite = new THREE.Sprite(spriteMat);
      const spriteScale = scale * (isCritical ? 3.4 : isHigh ? 2.8 : 2.2);
      glowSprite.scale.set(spriteScale, spriteScale, 1);
      nodeGroup.add(glowSprite);

      nodeGlowSprites.push({
        sprite: glowSprite,
        baseScale: spriteScale,
        speed: isCritical ? 2.5 : isHigh ? 1.8 : 1.2,
        isThreat: isCritical || isHigh
      });

      graphGroup.add(nodeGroup);
      meshMap.set(node.id, nodeGroup);
    });

    nodeMeshesRef.current = meshMap;

    // 7. Constellation Starlight Connection Bridges & Flowing Stardust
    interface ConnectionEdge {
      fromId: string;
      toId: string;
      line: THREE.Line;
      isThreat: boolean;
      points: THREE.Vector3[];
    }
    const connectionEdges: ConnectionEdge[] = [];

    SYNTHETIC_TOPOLOGY_NODES.forEach((node) => {
      const fromPos = nodeBasePositions.get(node.id)!;
      node.connections.forEach((targetId) => {
        const toPos = nodeBasePositions.get(targetId);
        if (toPos) {
          const isThreat = node.severity === 'CRITICAL' || node.severity === 'HIGH';
          const lineGeo = new THREE.BufferGeometry().setFromPoints([fromPos, toPos]);
          const lineMat = new THREE.LineBasicMaterial({
            color: isThreat ? 0xef4444 : 0x38bdf8,
            transparent: true,
            opacity: isThreat ? 0.8 : 0.4,
            depthWrite: false,
            linewidth: 1
          });
          const line = new THREE.Line(lineGeo, lineMat);
          graphGroup.add(line);

          connectionEdges.push({
            fromId: node.id,
            toId: targetId,
            line,
            isThreat,
            points: [fromPos.clone(), toPos.clone()]
          });
        }
      });
    });

    // Flowing Stardust Photons along Constellation Lines
    const PACKETS_PER_EDGE = 3;
    const totalPackets = connectionEdges.length * PACKETS_PER_EDGE;
    const packetPositions = new Float32Array(totalPackets * 3);
    const packetColors = new Float32Array(totalPackets * 3);

    const packetGeo = new THREE.BufferGeometry();
    packetGeo.setAttribute('position', new THREE.BufferAttribute(packetPositions, 3));
    packetGeo.setAttribute('color', new THREE.BufferAttribute(packetColors, 3));

    const packetMat = new THREE.PointsMaterial({
      size: 0.14,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const packetPoints = new THREE.Points(packetGeo, packetMat);
    graphGroup.add(packetPoints);

    // 8. Soft Target Reticle Halo for Selected Node (Additive Sprite = Zero flicker)
    const reticleMat = new THREE.SpriteMaterial({
      map: glowTexture,
      color: 0x38bdf8,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      opacity: 0.9
    });
    const reticleSprite = new THREE.Sprite(reticleMat);
    reticleSprite.scale.set(1.4, 1.4, 1);
    reticleSprite.visible = false;
    graphGroup.add(reticleSprite);
    targetReticleRef.current = reticleSprite;

    // 9. Event Listeners: Drag, Click, Wheel, Raycast
    const raycaster = new THREE.Raycaster();
    const domElement = renderer.domElement;

    const onPointerDown = (e: MouseEvent) => {
      isDragging.current = true;
      dragDistance.current = 0;
      prevMouse.current = { x: e.clientX, y: e.clientY };
    };

    const onPointerMove = (e: MouseEvent) => {
      const rect = domElement.getBoundingClientRect();
      mousePos.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mousePos.current.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      mouseNeedsCheck.current = true;

      if (isDragging.current) {
        const dx = e.clientX - prevMouse.current.x;
        const dy = e.clientY - prevMouse.current.y;
        dragDistance.current += Math.abs(dx) + Math.abs(dy);

        // Smooth celestial rotation
        targetRotY.current += dx * 0.005;
        targetRotX.current = Math.max(-0.6, Math.min(0.6, targetRotX.current + dy * 0.005));

        prevMouse.current = { x: e.clientX, y: e.clientY };
      }
    };

    const onPointerUp = () => {
      if (dragDistance.current < 5 && cameraRef.current) {
        raycaster.setFromCamera(mousePos.current, cameraRef.current);
        const clickableSpheres: THREE.Mesh[] = [];
        meshMap.forEach(group => {
          const core = group.children[0] as THREE.Mesh;
          if (core) clickableSpheres.push(core);
        });

        const hits = raycaster.intersectObjects(clickableSpheres);
        if (hits.length > 0) {
          const hitMesh = hits[0].object as THREE.Mesh;
          const nodeId = hitMesh.userData.nodeId as string;
          const nodeData = SYNTHETIC_TOPOLOGY_NODES.find((n) => n.id === nodeId);
          if (nodeData?.associatedAlertId && onSelectAlert) {
            onSelectAlert(nodeData.associatedAlertId);
          }
        }
      }
      isDragging.current = false;
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      targetZoom.current = Math.max(3.8, Math.min(9.5, targetZoom.current + e.deltaY * 0.004));
    };

    domElement.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('mouseup', onPointerUp);
    domElement.addEventListener('wheel', onWheel, { passive: false });

    // 10. Buttery Smooth 60fps Animation Loop
    const clock = new THREE.Clock();

    const animate = () => {
      animFrameRef.current = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      // Camera easing & user drag interpolation
      currentZoom.current += (targetZoom.current - currentZoom.current) * 0.18;
      camera.position.z = currentZoom.current;

      currentRotX.current += (targetRotX.current - currentRotX.current) * 0.18;
      currentRotY.current += (targetRotY.current - currentRotY.current) * 0.18;

      // Ultra-gentle celestial drift
      const ambientFloatX = isDragging.current ? 0 : Math.sin(time * 0.3) * 0.025;
      const ambientFloatY = isDragging.current ? 0 : Math.cos(time * 0.25) * 0.035;

      graphGroup.rotation.x = currentRotX.current + ambientFloatX;
      graphGroup.rotation.y = currentRotY.current + ambientFloatY;

      // Rotate cosmic starfield and nebula clouds very slowly (majestic depth)
      starField.rotation.y = time * 0.006;
      starField.rotation.x = Math.sin(time * 0.003) * 0.004;
      nebulaField.rotation.y = time * 0.008;

      // Counter-rotate tier rings
      tierRings.forEach((ring, idx) => {
        ring.rotation.z = time * (idx % 2 === 0 ? 0.04 : -0.03);
      });

      // Smooth harmonic node breathing (zero flicker)
      meshMap.forEach((group, nodeId) => {
        const base = nodeBasePositions.get(nodeId)!;
        const idx = group.userData.index || 0;
        const floatY = Math.sin(time * 1.4 + idx * 0.8) * 0.035;
        const floatZ = Math.cos(time * 1.1 + idx * 0.6) * 0.025;
        group.position.set(base.x, base.y + floatY, base.z + floatZ);
      });

      // Update connection lines smoothly
      connectionEdges.forEach((edge) => {
        const fromGroup = meshMap.get(edge.fromId);
        const toGroup = meshMap.get(edge.toId);
        if (fromGroup && toGroup) {
          const posAttr = edge.line.geometry.attributes.position as THREE.BufferAttribute;
          posAttr.setXYZ(0, fromGroup.position.x, fromGroup.position.y, fromGroup.position.z);
          posAttr.setXYZ(1, toGroup.position.x, toGroup.position.y, toGroup.position.z);
          posAttr.needsUpdate = true;
          edge.points[0].copy(fromGroup.position);
          edge.points[1].copy(toGroup.position);
        }
      });

      // Smooth flowing stardust photon packets
      const packetPosAttr = packetGeo.attributes.position as THREE.BufferAttribute;
      const packetColAttr = packetGeo.attributes.color as THREE.BufferAttribute;
      let packetIdx = 0;

      connectionEdges.forEach((edge, eIdx) => {
        const p0 = edge.points[0];
        const p1 = edge.points[1];
        const isThreatEdge = edge.isThreat;

        for (let p = 0; p < PACKETS_PER_EDGE; p++) {
          const speed = isThreatEdge ? 0.55 : 0.32;
          const offset = (p / PACKETS_PER_EDGE);
          const t = (time * speed + offset + eIdx * 0.2) % 1.0;

          const px = p0.x + (p1.x - p0.x) * t;
          const py = p0.y + (p1.y - p0.y) * t;
          const pz = p0.z + (p1.z - p0.z) * t;

          packetPosAttr.setXYZ(packetIdx, px, py, pz);

          if (isThreatEdge) {
            packetColAttr.setXYZ(packetIdx, 1.0, 0.35, 0.3);
          } else {
            packetColAttr.setXYZ(packetIdx, 0.35, 0.85, 1.0);
          }

          packetIdx++;
        }
      });
      packetPosAttr.needsUpdate = true;
      packetColAttr.needsUpdate = true;

      // Soft breathing planetary glow halos (Flicker-free sine modulation)
      nodeGlowSprites.forEach((glow) => {
        const pulse = Math.sin(time * glow.speed) * 0.2;
        const currentScale = glow.baseScale * (1.0 + pulse);
        glow.sprite.scale.set(currentScale, currentScale, 1);
        (glow.sprite.material as THREE.SpriteMaterial).opacity = 0.55 + pulse * 0.25;
      });

      // Reticle rotation & pulse
      if (reticleSprite.visible) {
        const reticlePulse = 1.2 + Math.sin(time * 3.0) * 0.15;
        reticleSprite.scale.set(reticlePulse, reticlePulse, 1);
      }

      // Raycaster check
      if (mouseNeedsCheck.current && !isDragging.current) {
        raycaster.setFromCamera(mousePos.current, camera);
        const clickableSpheres: THREE.Mesh[] = [];
        meshMap.forEach(group => {
          const core = group.children[0] as THREE.Mesh;
          if (core) clickableSpheres.push(core);
        });

        const hits = raycaster.intersectObjects(clickableSpheres);
        if (hits.length > 0) {
          const hitMesh = hits[0].object as THREE.Mesh;
          const nodeId = hitMesh.userData.nodeId;
          const nodeData = SYNTHETIC_TOPOLOGY_NODES.find((n) => n.id === nodeId);
          setHoveredNode(nodeData || null);
          container.style.cursor = 'pointer';
        } else {
          setHoveredNode(null);
          container.style.cursor = isDragging.current ? 'grabbing' : 'grab';
        }
        mouseNeedsCheck.current = false;
      }

      renderer.render(scene, camera);
    };

    animate();

    const onResize = () => {
      if (!container || !renderer || !camera) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', onResize);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('resize', onResize);
      domElement.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseup', onPointerUp);
      domElement.removeEventListener('wheel', onWheel);
      renderer.dispose();
      sphereGeo.dispose();
      starGeo.dispose();
      nebulaGeo.dispose();
      packetGeo.dispose();
      glowTexture.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onSelectAlert]);

  // Focus and Highlight based on Alert selection
  useEffect(() => {
    const alertId = hoveredTimelineAlertId || selectedAlertId;
    const meshMap = nodeMeshesRef.current;
    const reticle = targetReticleRef.current;

    if (!alertId) {
      meshMap.forEach((group) => {
        const core = group.children[0] as THREE.Mesh;
        const glow = group.children[1] as THREE.Sprite;
        if (core) {
          const mat = core.material as THREE.MeshStandardMaterial;
          mat.opacity = 1.0;
          mat.transparent = false;
        }
        if (glow) {
          glow.visible = true;
        }
      });
      if (reticle) reticle.visible = false;
      return;
    }

    const alert = SYNTHETIC_ALERTS.find((a) => a.id === alertId);
    if (!alert) return;

    meshMap.forEach((group, nodeId) => {
      const core = group.children[0] as THREE.Mesh;
      const glow = group.children[1] as THREE.Sprite;
      if (!core) return;
      const mat = core.material as THREE.MeshStandardMaterial;
      const isTargetNode = nodeId === alert.nodeId;
      const isPathNode = alert.attackPathNodeIds.includes(nodeId);

      if (isTargetNode || isPathNode) {
        mat.opacity = 1.0;
        mat.transparent = false;
        if (isTargetNode) {
          mat.emissiveIntensity = 0.95;
          if (reticle) {
            reticle.position.copy(group.position);
            reticle.visible = true;
          }
        }
        if (glow) glow.visible = true;
      } else {
        // Dim unselected celestial nodes
        mat.transparent = true;
        mat.opacity = 0.25;
        mat.emissiveIntensity = 0.05;
        if (glow) glow.visible = false;
      }
    });
  }, [selectedAlertId, hoveredTimelineAlertId]);

  // Snappy, Instant Camera Reset
  const handleResetCamera = useCallback(() => {
    targetZoom.current = DEFAULT_Z;
    currentZoom.current = DEFAULT_Z;
    targetRotX.current = 0;
    targetRotY.current = 0;
    currentRotX.current = 0;
    currentRotY.current = 0;

    if (cameraRef.current) {
      cameraRef.current.position.set(0, 0, DEFAULT_Z);
    }
    if (graphGroupRef.current) {
      graphGroupRef.current.rotation.set(0, 0, 0);
    }
    if (targetReticleRef.current) {
      targetReticleRef.current.visible = false;
    }

    if (onSelectAlert) {
      onSelectAlert('');
    }
  }, [onSelectAlert]);

  const handleZoom = (delta: number) => {
    targetZoom.current = Math.max(3.8, Math.min(9.5, targetZoom.current + delta));
  };

  return (
    <div className="relative w-full h-full min-h-[350px] flex flex-col select-none cursor-grab active:cursor-grabbing font-sans">
      {/* 3D Canvas */}
      <div ref={containerRef} className="flex-1 w-full h-full relative" />

      {/* Floating Hover Node Metadata Card */}
      {hoveredNode && (
        <div className="absolute top-4 left-4 z-20 px-4 py-3 rounded-xl bg-[#070e1e]/95 border border-sky-500/40 shadow-2xl font-mono text-xs space-y-2 pointer-events-none backdrop-blur-md">
          <div className="flex items-center justify-between gap-4 border-b border-slate-800 pb-1.5">
            <span className="font-bold text-white text-sm flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-sky-400" />
              {hoveredNode.label}
            </span>
            <SeverityBadge level={hoveredNode.severity} size="sm" />
          </div>
          <div className="text-slate-300">IP: <span className="text-sky-300 font-bold">{hoveredNode.ip}</span></div>
          {hoveredNode.threatClass && (
            <div className="text-slate-300">Classification: <span className="text-amber-300 font-bold">{hoveredNode.threatClass}</span></div>
          )}
          {hoveredNode.associatedAlertId && (
            <div className="text-xs text-sky-400 font-semibold pt-0.5">
              Click celestial node to isolate attack vector
            </div>
          )}
        </div>
      )}

      {/* Bottom Floating Controls Strip */}
      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono text-slate-300 pointer-events-none">
        {/* Simple Clean Legend */}
        <div className="flex items-center gap-4 px-4 py-2 rounded-xl bg-[#070e1e]/90 border border-slate-800/80 pointer-events-auto backdrop-blur-md shadow-lg">
          <span className="flex items-center gap-1.5 font-medium text-slate-200">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" /> Normal
          </span>
          <span className="flex items-center gap-1.5 font-medium text-slate-200">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_#eab308]" /> Warning
          </span>
          <span className="flex items-center gap-1.5 font-medium text-slate-200">
            <span className="w-2.5 h-2.5 rounded-full bg-orange-400 shadow-[0_0_8px_#f97316]" /> High
          </span>
          <span className="flex items-center gap-1.5 font-medium text-slate-200">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400 shadow-[0_0_8px_#ef4444]" /> Critical
          </span>
        </div>

        {/* Camera Tools: Reset, Zoom */}
        <div className="flex items-center gap-2 pointer-events-auto">
          <button
            onClick={() => handleZoom(-1.0)}
            className="p-2 rounded-xl bg-[#070e1e]/90 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-colors shadow-md backdrop-blur-sm"
            title="Zoom In"
            aria-label="Zoom In"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleZoom(1.0)}
            className="p-2 rounded-xl bg-[#070e1e]/90 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-colors shadow-md backdrop-blur-sm"
            title="Zoom Out"
            aria-label="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            onClick={handleResetCamera}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#070e1e]/90 border border-slate-800 hover:border-slate-700 text-slate-200 hover:text-white transition-colors text-xs font-bold shadow-md backdrop-blur-sm"
            title="Reset Camera & View"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset View</span>
          </button>
        </div>
      </div>
    </div>
  );
};
