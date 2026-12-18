import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { lerp, smoothstep } from './StoryData';

/* ============================================================================
   3. SCENE 1: OPPOSING 3D IT SCULPTURES (THREE.JS)
   Left: Frosted-glass blueprint node prism
   Right: Dark titanium modular compute blade with cyan pins & dual orbital rings
============================================================================ */
type Hero3DStageProps = {
  progressRef: { current: number };
  pointerRef: { current: { x: number; y: number } };
};

export function Hero3DStage({ progressRef, pointerRef }: Hero3DStageProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;
    const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 100);
    camera.position.set(0, 0.15, 7.6);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Studio softbox lighting
    scene.add(new THREE.AmbientLight(0xffffff, 1.35));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.5);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);
    const coolRim = new THREE.DirectionalLight(0x38bdf8, 1.1);
    coolRim.position.set(-5, -2, 3);
    scene.add(coolRim);

    // LEFT GROUP: Frosted-glass blueprint node prism
    const leftGroup = new THREE.Group();
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xeef2ff,
      metalness: 0.05,
      roughness: 0.18,
      transparent: true,
      opacity: 0.58,
      side: THREE.DoubleSide,
    });
    const edgeMat = new THREE.LineBasicMaterial({ color: 0x6366f1, transparent: true, opacity: 0.5 });

    [-0.28, 0, 0.28].forEach((ox, idx) => {
      const planeGeo = new THREE.PlaneGeometry(1.75, 1.75);
      const plane = new THREE.Mesh(planeGeo, glassMat);
      plane.position.set(ox, idx * 0.06 - 0.06, -idx * 0.16);
      plane.rotation.y = 0.42;
      leftGroup.add(plane);
      const edges = new THREE.LineSegments(new THREE.EdgesGeometry(planeGeo), edgeMat);
      edges.position.copy(plane.position);
      edges.rotation.copy(plane.rotation);
      leftGroup.add(edges);
    });

    // Blueprint wireframe octahedron + cobalt nodes
    const cageGeo = new THREE.OctahedronGeometry(1.38, 0);
    const cage = new THREE.LineSegments(
      new THREE.EdgesGeometry(cageGeo),
      new THREE.LineBasicMaterial({ color: 0x7653a6, transparent: true, opacity: 0.4 })
    );
    leftGroup.add(cage);

    const nodeMat = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.2, metalness: 0.6 });
    [
      [-0.85, 0.72, 0.2],
      [0.72, 0.65, -0.1],
      [-0.62, -0.74, 0.35],
      [0.82, -0.42, 0.15],
      [0.05, 0.96, -0.25],
      [0.12, -0.88, -0.1],
    ].forEach(([nx, ny, nz]) => {
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.085, 16, 16), nodeMat);
      dot.position.set(nx, ny, nz);
      leftGroup.add(dot);
    });
    scene.add(leftGroup);

    // RIGHT GROUP: Dark titanium modular compute blade + cyan pins + orbital rings
    const rightGroup = new THREE.Group();
    const bodyGeo = new THREE.BoxGeometry(2.15, 1.32, 0.28);
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x0b0f19,
      metalness: 0.85,
      roughness: 0.22,
    });
    const blade = new THREE.Mesh(bodyGeo, bodyMat);
    rightGroup.add(blade);

    const bladeEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(bodyGeo),
      new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.5 })
    );
    rightGroup.add(bladeEdges);

    // 4 Cyan pin connectors along the inner left edge
    const pinMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.45,
      roughness: 0.25,
      metalness: 0.7,
    });
    [-0.42, -0.14, 0.14, 0.42].forEach((py) => {
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.42, 12), pinMat);
      pin.rotation.z = Math.PI / 2;
      pin.position.set(-1.18, py, 0);
      rightGroup.add(pin);
    });

    // Dual orbital rings
    const ringGeo1 = new THREE.TorusGeometry(1.42, 0.018, 12, 72);
    const ring1 = new THREE.Mesh(
      ringGeo1,
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.72 })
    );
    ring1.rotation.set(0.35, 0.22, 0.1);
    rightGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(1.62, 0.014, 12, 72);
    const ring2 = new THREE.Mesh(
      ringGeo2,
      new THREE.MeshBasicMaterial({ color: 0x334155, transparent: true, opacity: 0.65 })
    );
    ring2.rotation.set(-0.48, 0.55, 0.35);
    rightGroup.add(ring2);
    scene.add(rightGroup);

    // Bokeh orbs in MTG Violet & Lavender palette
    const bokeh = Array.from({ length: 58 }, () => ({
      angle: Math.random() * Math.PI * 2,
      radius: 0.16 + Math.random() * 0.96,
      z: Math.random(),
      size: 6 + Math.random() * 24,
      hue:
        Math.random() > 0.65
          ? '217,204,233' // Lavender Mist #D9CCE9
          : Math.random() > 0.35
          ? '150,117,198' // Soft Violet #9675C6
          : '118,83,166', // Muted Violet #7653A6
    }));

    // Fiber streak trails in MTG Violet / Lavender
    const streaks = Array.from({ length: 42 }, () => ({
      angle: Math.random() * Math.PI * 2,
      z: Math.random(),
      len: 0.06 + Math.random() * 0.14,
      color:
        Math.random() > 0.72
          ? '217,204,233'
          : Math.random() > 0.42
          ? '166,154,183'
          : '118,83,166',
    }));
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const particles = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({ color: 0x2563eb, size: 0.065, transparent: true, opacity: 0.85 })
    );
    scene.add(particles);

    const resize = () => {
      if (!container) return;
      const nw = container.clientWidth || window.innerWidth;
      const nh = container.clientHeight || window.innerHeight;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', resize);

    let rafId: number;
    const clock = new THREE.Clock();
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const p = progressRef.current;
      if (p > 0.28) return;

      const elapsed = clock.getElapsedTime();
      const ptr = pointerRef.current;
      const converge = smoothstep(0, 0.2, p);
      const spreadX = lerp(3.4, 2.05, converge);

      leftGroup.position.set(-spreadX + ptr.x * 0.18, Math.sin(elapsed * 0.9) * 0.12 + ptr.y * 0.12, 0);
      leftGroup.rotation.y = 0.28 + Math.sin(elapsed * 0.5) * 0.08 + ptr.x * 0.15;
      leftGroup.rotation.x = Math.cos(elapsed * 0.4) * 0.06 - ptr.y * 0.1;

      rightGroup.position.set(spreadX + ptr.x * 0.18, Math.cos(elapsed * 0.85) * 0.12 + ptr.y * 0.12, 0);
      rightGroup.rotation.y = -0.32 - Math.sin(elapsed * 0.55) * 0.08 + ptr.x * 0.15;
      rightGroup.rotation.x = Math.sin(elapsed * 0.45) * 0.05 - ptr.y * 0.1;
      ring1.rotation.z += 0.004;
      ring2.rotation.z -= 0.003;

      streamLines.forEach(({ line, phase, baseY }) => {
        const attr = line.geometry.attributes.position;
        for (let j = 0; j < attr.count; j++) {
          const u = j / (attr.count - 1);
          const x = lerp(-spreadX + 0.9, spreadX - 0.9, u);
          const wave = Math.sin(u * Math.PI * 2.5 + elapsed * 1.6 + phase) * 0.12 * Math.sin(u * Math.PI);
          attr.setXYZ(j, x, baseY + wave, Math.cos(u * Math.PI + elapsed + phase) * 0.08);
        }
        attr.needsUpdate = true;
      });

      const pAttr = particles.geometry.attributes.position;
      pSeeds.forEach((sd, i) => {
        sd.u = (sd.u + sd.speed) % 1;
        const x = lerp(-spreadX + 0.95, spreadX - 0.95, sd.u);
        const y = sd.yOff * Math.sin(sd.u * Math.PI) + Math.sin(elapsed * 2 + i) * 0.04;
        pAttr.setXYZ(i, x, y, sd.zOff);
      });
      pAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [progressRef, pointerRef]);

  return <div ref={mountRef} className="pointer-events-none absolute inset-0 z-[5]" />;
}
