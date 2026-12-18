import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { clamp, lerp, smoothstep } from './StoryData';

/* ============================================================================
   3. SCENE 1: REAL-TIME 3D GLOSSY BOTS — "WE" + "YOU" -> "US" (THREE.JS)
   Inspired by the rounded glossy ceramic robot with glowing visor rim,
   happy arched LED eyes, glowing ear-pods, twin antennas, and stubby feet.
============================================================================ */
function buildGlossyBot3D({
  glowHex,
  shellTintHex,
  isLeft,
}: {
  glowHex: number;
  shellTintHex: number;
  isLeft: boolean;
}) {
  const root = new THREE.Group();

  const shellMat = new THREE.MeshPhysicalMaterial({
    color: shellTintHex,
    metalness: 0.08,
    roughness: 0.14,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  });

  const darkVisorMat = new THREE.MeshPhysicalMaterial({
    color: 0x0b0812,
    metalness: 0.35,
    roughness: 0.06,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
  });

  const glowMat = new THREE.MeshBasicMaterial({
    color: glowHex,
  });

  const wireStemMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    metalness: 0.65,
    roughness: 0.3,
  });

  // HEAD GROUP
  const head = new THREE.Group();
  head.position.set(0, 0.78, 0);
  const headSphere = new THREE.Mesh(new THREE.SphereGeometry(0.76, 40, 32), shellMat);
  headSphere.scale.set(1.06, 0.94, 0.98);
  head.add(headSphere);

  // Dark glossy curved visor recessed slightly at front
  const visor = new THREE.Mesh(new THREE.SphereGeometry(0.62, 36, 28), darkVisorMat);
  visor.scale.set(1.04, 0.86, 0.42);
  visor.position.set(0, -0.01, 0.56);
  head.add(visor);

  // Glowing LED rim around the visor
  const visorRim = new THREE.Mesh(new THREE.TorusGeometry(0.57, 0.028, 16, 64), glowMat);
  visorRim.scale.set(1.08, 0.88, 0.55);
  visorRim.position.set(0, -0.01, 0.66);
  head.add(visorRim);

  // Happy arched glowing eyes (^ ^)
  const makeHappyEye = (x: number) => {
    const eye = new THREE.Mesh(
      new THREE.TorusGeometry(0.11, 0.022, 12, 24, Math.PI),
      glowMat
    );
    eye.position.set(x, 0.05, 0.81);
    eye.rotation.z = 0;
    return eye;
  };
  const eyeL = makeHappyEye(-0.22);
  const eyeR = makeHappyEye(0.22);
  head.add(eyeL, eyeR);

  // Glowing ear-pods
  [-0.78, 0.78].forEach((ex) => {
    const earOuter = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.14, 28), shellMat);
    earOuter.rotation.z = Math.PI / 2;
    earOuter.position.set(ex, -0.02, 0);
    head.add(earOuter);

    const earGlow = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.04, 28), glowMat);
    earGlow.rotation.z = Math.PI / 2;
    earGlow.position.set(ex + Math.sign(ex) * 0.065, -0.02, 0);
    head.add(earGlow);
  });

  // Twin tilted glowing antennas
  [-0.4, 0.4].forEach((ax) => {
    const antGroup = new THREE.Group();
    antGroup.position.set(ax, 0.62, -0.02);
    antGroup.rotation.z = ax < 0 ? 0.28 : -0.28;

    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.018, 0.18, 12), wireStemMat);
    stem.position.y = 0.08;
    antGroup.add(stem);

    const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.26, 12), glowMat);
    tip.position.y = 0.28;
    antGroup.add(tip);

    head.add(antGroup);
  });

  root.add(head);

  // NECK COLLAR
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.12, 24), darkVisorMat);
  neck.position.set(0, 0.12, 0);
  root.add(neck);

  // ROUNDED GLOSSY TORSO
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.62, 36, 28), shellMat);
  body.scale.set(1.0, 0.92, 0.94);
  body.position.set(0, -0.34, 0);
  root.add(body);

  // Subtle glowing seam ring across upper torso
  const torsoTrim = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.012, 10, 48), glowMat);
  torsoTrim.rotation.x = Math.PI / 2.25;
  torsoTrim.position.set(0, -0.18, 0.02);
  root.add(torsoTrim);

  // ARMS (Rounded flipper-style pivots matching the reference bot)
  const makeArm = (sideSign: number) => {
    const pivot = new THREE.Group();
    pivot.position.set(sideSign * 0.56, -0.12, 0.06);
    const armMesh = new THREE.Mesh(new THREE.SphereGeometry(0.16, 22, 18), shellMat);
    armMesh.scale.set(0.68, 1.95, 0.78);
    armMesh.position.set(sideSign * 0.08, -0.26, 0.04);
    armMesh.rotation.z = sideSign * 0.26;
    pivot.add(armMesh);
    return pivot;
  };
  const armLeft = makeArm(-1);
  const armRight = makeArm(1);
  root.add(armLeft, armRight);

  // SEATED STUBBY FEET
  [-0.32, 0.32].forEach((fx) => {
    const foot = new THREE.Mesh(new THREE.SphereGeometry(0.24, 24, 18), shellMat);
    foot.scale.set(0.95, 0.78, 1.32);
    foot.position.set(fx, -0.82, 0.34);
    foot.rotation.y = fx < 0 ? 0.18 : -0.18;
    root.add(foot);
  });

  // Ground soft shadow disc
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.85, 32),
    new THREE.MeshBasicMaterial({ color: 0x0b1120, transparent: true, opacity: 0.08 })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(0, -0.98, 0.08);
  root.add(shadow);

  // Store refs for animation
  root.userData = { head, armLeft, armRight, isLeft };
  return root;
}

export function RobotGapStage({ progress }: { progress: number }) {
  const mountRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(progress);
  progressRef.current = progress;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const w = container.clientWidth || 680;
    const h = container.clientHeight || 260;
    const camera = new THREE.PerspectiveCamera(34, w / h, 0.1, 100);
    camera.position.set(0, 0.25, 7.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Bright softbox studio lighting for glossy ceramic look
    scene.add(new THREE.AmbientLight(0xffffff, 1.45));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.6);
    keyLight.position.set(4, 6, 6);
    scene.add(keyLight);
    const violetRim = new THREE.DirectionalLight(0xf5f0e6, 1.2);
    violetRim.position.set(-5, 2, 3);
    scene.add(violetRim);
    const blueRim = new THREE.DirectionalLight(0x7653a6, 1.0);
    blueRim.position.set(5, -1, 3);
    scene.add(blueRim);

    // Left Bot ("WE" — MTG Muted Violet)
    const weBot = buildGlossyBot3D({
      glowHex: 0x7653a6,
      shellTintHex: 0xf5f0e6,
      isLeft: true,
    });
    scene.add(weBot);

    // Right Bot ("YOU" — Client Oat Milk / Soft Violet)
    const youBot = buildGlossyBot3D({
      glowHex: 0x9675c6,
      shellTintHex: 0xfaf7f2,
      isLeft: false,
    });
    scene.add(youBot);

    const resize = () => {
      if (!container) return;
      const nw = container.clientWidth || 680;
      const nh = container.clientHeight || 260;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', resize);

    let rafId: number;
    const clock = new THREE.Clock();
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const localT = clamp(progressRef.current / 0.21, 0, 1);

      const isWave = localT >= 0.04 && localT < 0.24;
      const isHandshake = localT >= 0.62;

      const moveT = smoothstep(0.14, 0.72, localT);
      const xPos = lerp(2.55, 0.92, moveT);

      const bob = Math.sin(t * 2.2) * 0.05;
      const walkBob = moveT > 0 && moveT < 1 ? Math.abs(Math.sin(localT * Math.PI * 10)) * 0.1 : 0;

      // Position & gently turn them toward each other
      weBot.position.set(-xPos, -0.05 + bob + walkBob, 0);
      youBot.position.set(xPos, -0.05 + bob * -1 + walkBob, 0);

      const faceTurn = lerp(0.28, 0.52, moveT);
      weBot.rotation.y = faceTurn;
      youBot.rotation.y = -faceTurn;

      // Keep both bots upright and professional
      weBot.rotation.z = 0;
      youBot.rotation.z = 0;

      // Animate head nodding & arm greeting/handshake
      const { armLeft: weL, armRight: weR, head: weH } = weBot.userData;
      const { armLeft: youL, armRight: youR, head: youH } = youBot.userData;

      weH.rotation.z = Math.sin(t * 1.8) * 0.04;
      youH.rotation.z = -Math.sin(t * 1.8) * 0.04;

      if (isWave) {
        weR.rotation.z = 1.95 + Math.sin(t * 8) * 0.25;
        weR.rotation.x = 0.25;
        youL.rotation.z = 0;
      } else if (isHandshake) {
        const shakeBob = Math.sin(t * 9) * 0.08;
        weR.rotation.z = 0.88 + shakeBob;
        weR.rotation.x = -0.35;
        weL.rotation.z = 0;
        youL.rotation.z = -0.88 - shakeBob;
        youL.rotation.x = -0.35;
        youR.rotation.z = 0;
      } else {
        weR.rotation.z = 0;
        weR.rotation.x = 0;
        weL.rotation.z = 0;
        youL.rotation.z = 0;
        youL.rotation.x = 0;
        youR.rotation.z = 0;
      }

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
  }, []);

  // Normalize Scene 1 local progress (0.00 -> 0.21) for HUD overlays
  const localT = clamp(progress / 0.21, 0, 1);
  const isHandshake = localT >= 0.62;
  const moveT = smoothstep(0.14, 0.72, localT);
  const xDist = Math.max(58, lerp(190, 68, moveT));
  const gapWidth = Math.max(0, xDist * 2 - 110);
  const showGapLine = gapWidth > 18 && !isHandshake;
  const showQuestion = localT < 0.26;
  const showUs = localT >= 0.72;

  return (
    <div className="pointer-events-none relative z-10 mt-4 flex h-[240px] w-full max-w-[760px] items-center justify-center md:mt-6 md:h-[268px]">
      {/* Real-time 3D WebGL Canvas hosting both glossy ceramic robots */}
      <div ref={mountRef} className="absolute inset-0 h-full w-full" />

      {/* Unified "US" badge revealed on handshake */}
      <div
        className="absolute top-0 flex flex-col items-center transition-all duration-500"
        style={{
          opacity: showUs ? 1 : 0,
          transform: showUs ? 'translateY(0) scale(1)' : 'translateY(10px) scale(0.85)',
        }}
      >
        <span
          className="rounded-full px-5 py-1.5 text-sm font-extrabold tracking-[0.2em] text-[#F5F0E6] shadow-[0_12px_28px_-6px_rgba(118,83,166,0.45)]"
          style={{
            background: 'linear-gradient(90deg, #5B3D85 0%, #9675C6 100%)',
            fontFamily: "'Plus Jakarta Sans', 'Manrope', sans-serif",
          }}
        >
          US
        </span>
      </div>

      {/* Shrinking Gap Line between the two 3D bots */}
      <div
        className="absolute top-[52%] left-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center transition-opacity duration-300"
        style={{
          width: `${Math.max(0, gapWidth)}px`,
          opacity: showGapLine ? 1 : 0,
        }}
      >
        <span
          className="mb-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#475569]"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          GAP
        </span>
        <div className="h-[2px] w-full border-t-2 border-dashed border-[#7653A6]" />
      </div>

      {/* LEFT LABEL: WE */}
      <span
        className="absolute top-2 rounded-full border border-[#7653A6]/25 bg-[#FAF7F2]/90 px-3 py-0.5 text-[11px] font-bold tracking-[0.18em] text-[#5B3D85] shadow-sm transition-opacity duration-300"
        style={{
          transform: `translateX(${-xDist}px)`,
          opacity: showUs ? 0 : 1,
          fontFamily: "'Plus Jakarta Sans', 'Manrope', sans-serif",
        }}
      >
        WE
      </span>

      {/* RIGHT LABEL: YOU + initial "?" */}
      <div
        className="absolute top-2 flex flex-col items-center transition-opacity duration-300"
        style={{
          transform: `translateX(${xDist}px)`,
          opacity: showUs ? 0 : 1,
        }}
      >
        <span
          className="mb-1 text-xl font-extrabold text-[#7653A6] transition-all duration-300"
          style={{
            opacity: showQuestion ? 1 : 0,
            transform: showQuestion ? 'translateY(0) scale(1)' : 'translateY(-6px) scale(0.7)',
            fontFamily: "'Plus Jakarta Sans', sans-serif",
          }}
        >
          ?
        </span>
        <span
          className="rounded-full border border-[#D9CCE9] bg-[#FAF7F2]/90 px-3 py-0.5 text-[11px] font-bold tracking-[0.18em] text-[#7653A6] shadow-sm"
          style={{ fontFamily: "'Plus Jakarta Sans', 'Manrope', sans-serif" }}
        >
          YOU
        </span>
      </div>
    </div>
  );
}
