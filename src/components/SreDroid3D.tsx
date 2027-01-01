import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface SreDroid3DProps {
  currentPage: number;
}

const GUIDE_SPEECH: Record<number, string> = {
  0: 'Hey! I’m Kritesh’s SRE guide — hover any button!',
  1: 'Hover any card — let’s inspect the metrics!',
  2: 'Click a company card to open the full log.',
  3: 'Swipe the deck or hover any hop to trace!',
  4: 'Pick a domain — watch the cluster react.',
  5: 'Ready to connect? Copy or send an email!',
};

function getContextualHoverLine(el: Element): string | null {
  const text = (el.textContent || el.getAttribute('aria-label') || '').toLowerCase();

  // Impact cards
  if (text.includes('723+') || text.includes('lambdas modernized')) {
    return '723+ AWS Lambdas modernized to Py 3.11!';
  }
  if (text.includes('security hub') || text.includes('+25%')) {
    return '+25% AWS Security Hub NIST boost!';
  }
  if (text.includes('al16') || text.includes('linux migration')) {
    return 'Full prod fleet migrated AL2016 → AL2023!';
  }
  if (text.includes('24/7') || text.includes('multi-cloud observability')) {
    return '24/7 Azure & AWS telemetry — 99.99% uptime!';
  }

  // Experience cards
  if (text.includes('druva') && text.includes('current role')) {
    return 'Current role: Staff Engineer @ Druva!';
  }
  if (text.includes('integrichain')) {
    return 'Site Reliability Engineer @ IntegriChain!';
  }
  if (text.includes('nokia')) {
    return 'Engineering Intern roots @ Nokia!';
  }
  if (text.includes('chandigarh university')) {
    return 'B.E. CS (AI & ML) · CGPA 7.88!';
  }
  if (text.includes('languages') && text.includes('hindi')) {
    return 'Fluent in English & Hindi!';
  }

  // Systems case studies
  if (text.includes('finwise')) {
    return 'FinWise on local Floci K8s + Gmail OAuth!';
  }
  if (text.includes('low-noise alerting')) {
    return 'Coralogix + Grafana + PagerDuty ops!';
  }
  if (text.includes('serverless upgrade') || text.includes('nist hardening')) {
    return '723+ Lambdas & NIST compliance hardening!';
  }
  if (text.includes('database backup')) {
    return 'Zero-toil Python + Rundeck DB DR!';
  }

  // Stack domains
  if (text.includes('cloud & infrastructure')) {
    return 'AWS, Azure, Terraform, Linux & Nginx!';
  }
  if (text.includes('containers & orchestration')) {
    return 'Kubernetes, Docker, Helm & Floci K8s!';
  }
  if (text.includes('observability & sre')) {
    return 'Coralogix, Grafana, Datadog & PagerDuty!';
  }
  if (text.includes('automation & delivery')) {
    return 'Python, Bash, Jenkins & Rundeck!';
  }
  if (text.includes('cluster-inspector')) {
    return 'Move cursor on the 3D figure to inspect!';
  }

  // Buttons & CTAs
  if (text.includes('explore systems')) {
    return 'Click to jump straight into Systems!';
  }
  if (text.includes('resume')) {
    return 'Grab Kritesh’s resume PDF right here!';
  }
  if (text.includes('linkedin')) {
    return 'Connect with Kritesh on LinkedIn!';
  }
  if (text.includes('github')) {
    return 'Check out Kritesh’s GitHub repos!';
  }
  if (text.includes('copy email')) {
    return 'Decodes Base64 straight to your clipboard!';
  }
  if (text.includes('send email')) {
    return 'Opens mail directly to Kritesh!';
  }
  if (text.includes('inspect details')) {
    return 'Open the full architecture breakdown!';
  }
  if (text.includes('back to top')) {
    return 'Beam us back to overview.sh!';
  }

  return null;
}

type ReactionKind = 'none' | 'hover' | 'click';

function createRoundedBoxGeometry(
  width: number,
  height: number,
  depth: number,
  radius: number,
  smoothness = 4
) {
  const shape = new THREE.Shape();
  const eps = 0.00001;
  const r = radius - eps;
  const w = width - radius * 2;
  const h = height - radius * 2;

  shape.absarc(-w / 2, -h / 2, r, Math.PI, Math.PI * 1.5, false);
  shape.absarc(w / 2, -h / 2, r, Math.PI * 1.5, Math.PI * 2, false);
  shape.absarc(w / 2, h / 2, r, 0, Math.PI * 0.5, false);
  shape.absarc(-w / 2, h / 2, r, Math.PI * 0.5, Math.PI, false);

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: depth - radius * 2,
    bevelEnabled: true,
    bevelSegments: smoothness * 2,
    steps: 1,
    bevelSize: r,
    bevelThickness: radius,
    curveSegments: smoothness,
  });

  geometry.center();
  return geometry;
}

export function SreDroid3D({ currentPage }: SreDroid3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pageRef = useRef(currentPage);
  const pageAnimStartRef = useRef(0);
  const reactionRef = useRef<{ kind: ReactionKind; start: number }>({
    kind: 'none',
    start: 0,
  });
  const [reactionText, setReactionText] = useState<string | null>(null);
  const reactionTimerRef = useRef<number>(0);

  useEffect(() => {
    pageRef.current = currentPage;
    pageAnimStartRef.current = performance.now();
    setReactionText(null);
  }, [currentPage]);

  // Zero-lag global hover & click reaction listeners with instant default-state reset
  useEffect(() => {
    let activeTarget: Element | null = null;
    let isClickLocked = false;

    const triggerReaction = (kind: ReactionKind, line: string, lockMs = 0) => {
      reactionRef.current = { kind, start: performance.now() };
      setReactionText(line);
      window.clearTimeout(reactionTimerRef.current);

      if (lockMs > 0) {
        isClickLocked = true;
        reactionTimerRef.current = window.setTimeout(() => {
          isClickLocked = false;
          if (!activeTarget) {
            setReactionText(null);
          }
        }, lockMs);
      }
    };

    const onPointerOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Skip top navbar tabs so navigation stays quiet
      if (target.closest('header')) {
        if (activeTarget && !isClickLocked) {
          activeTarget = null;
          setReactionText(null);
        }
        return;
      }

      const interactive = target.closest(
        'button, a, .infra-surface, .infra-surface-active, article'
      );

      if (!interactive) {
        if (activeTarget !== null) {
          activeTarget = null;
          if (!isClickLocked) {
            setReactionText(null);
          }
        }
        return;
      }

      if (interactive === activeTarget || isClickLocked) return;
      activeTarget = interactive;

      const line = getContextualHoverLine(interactive);
      if (line) {
        triggerReaction('hover', line);
      } else {
        setReactionText(null);
      }
    };

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target || target.closest('header')) return;
      const interactive = target.closest('button, a');
      if (!interactive) return;

      const label = (
        interactive.textContent ||
        interactive.getAttribute('aria-label') ||
        ''
      ).toLowerCase();
      let line = 'Yes! Right on it ✓';
      if (label.includes('copy') || label.includes('email') || label.includes('mail')) {
        line = 'YES! Let’s connect!';
      } else if (label.includes('resume')) {
        line = 'Yes! Downloading Kritesh’s resume.';
      } else if (label.includes('linkedin') || label.includes('github')) {
        line = 'Awesome — opening profile!';
      } else if (
        label.includes('inspect') ||
        label.includes('explore') ||
        label.includes('details')
      ) {
        line = 'Yes! Pulling up the full view.';
      } else if (label.includes('back to top')) {
        line = 'Beam me back to overview!';
      }

      triggerReaction('click', line, 1800);
    };

    document.addEventListener('pointerover', onPointerOver, { passive: true });
    document.addEventListener('click', onClick);

    return () => {
      window.clearTimeout(reactionTimerRef.current);
      document.removeEventListener('pointerover', onPointerOver);
      document.removeEventListener('click', onClick);
    };
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0.35, 6.4);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;
    container.appendChild(renderer.domElement);

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const w = Math.max(1, rect.width);
      const h = Math.max(1, rect.height);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    window.addEventListener('resize', resize);

    // --- Studio Rim Lighting matching Obsidian + Emerald + Sky Cyan palette ---
    const ambient = new THREE.AmbientLight(0x94a3b8, 0.65);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xf8fafc, 1.9);
    keyLight.position.set(3.2, 5, 5.5);
    scene.add(keyLight);

    const emeraldRim = new THREE.PointLight(0x34d399, 6.5, 14);
    emeraldRim.position.set(-3.2, 2.2, 2.6);
    scene.add(emeraldRim);

    const cyanRim = new THREE.PointLight(0x38bdf8, 5.5, 14);
    cyanRim.position.set(3.4, -1.0, 2.6);
    scene.add(cyanRim);

    const underGlow = new THREE.PointLight(0x10b981, 3.0, 10);
    underGlow.position.set(0, -2.6, 1.2);
    scene.add(underGlow);

    // --- Materials ---
    const armorMat = new THREE.MeshStandardMaterial({
      color: 0x182234,
      metalness: 0.6,
      roughness: 0.26,
    });

    const darkJointMat = new THREE.MeshStandardMaterial({
      color: 0x0b1019,
      metalness: 0.72,
      roughness: 0.34,
    });

    const trimMat = new THREE.MeshStandardMaterial({
      color: 0x3b4a62,
      metalness: 0.82,
      roughness: 0.2,
    });

    const visorMat = new THREE.MeshStandardMaterial({
      color: 0x04070d,
      metalness: 0.92,
      roughness: 0.08,
    });

    const emeraldGlowMat = new THREE.MeshStandardMaterial({
      color: 0x34d399,
      emissive: 0x34d399,
      emissiveIntensity: 2.3,
      roughness: 0.14,
    });

    const cyanGlowMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 2.0,
      roughness: 0.14,
    });

    // --- Root Character Group ---
    const droid = new THREE.Group();
    scene.add(droid);

    // === HERO FULL DROID GROUP (Page 0 — original sleek rounded SRE droid) ===
    const heroGroup = new THREE.Group();
    droid.add(heroGroup);

    const heroHeadGroup = new THREE.Group();
    heroHeadGroup.position.set(0, 1.12, 0);
    heroGroup.add(heroHeadGroup);

    const heroHeadGeo = new THREE.SphereGeometry(0.76, 36, 36);
    heroHeadGeo.scale(1.16, 0.92, 0.96);
    heroHeadGroup.add(new THREE.Mesh(heroHeadGeo, armorMat));

    const heroVisorGeo = new THREE.SphereGeometry(0.66, 32, 32);
    heroVisorGeo.scale(1.14, 0.72, 0.56);
    const heroVisorMesh = new THREE.Mesh(heroVisorGeo, visorMat);
    heroVisorMesh.position.set(0, -0.02, 0.43);
    heroHeadGroup.add(heroVisorMesh);

    const heroEyeGeo = new THREE.CapsuleGeometry(0.085, 0.14, 8, 16);
    const heroLeftEye = new THREE.Mesh(heroEyeGeo, emeraldGlowMat);
    heroLeftEye.position.set(-0.24, 0.03, 0.78);
    heroLeftEye.rotation.z = 0.05;
    heroHeadGroup.add(heroLeftEye);

    const heroRightEye = new THREE.Mesh(heroEyeGeo, emeraldGlowMat);
    heroRightEye.position.set(0.24, 0.03, 0.78);
    heroRightEye.rotation.z = -0.05;
    heroHeadGroup.add(heroRightEye);

    const heroEarGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.14, 24);
    heroEarGeo.rotateZ(Math.PI / 2);
    const heroLeftEar = new THREE.Mesh(heroEarGeo, trimMat);
    heroLeftEar.position.set(-0.9, 0, 0);
    heroHeadGroup.add(heroLeftEar);

    const heroRightEar = new THREE.Mesh(heroEarGeo, trimMat);
    heroRightEar.position.set(0.9, 0, 0);
    heroHeadGroup.add(heroRightEar);

    const heroEarRingGeo = new THREE.TorusGeometry(0.14, 0.022, 12, 24);
    heroEarRingGeo.rotateY(Math.PI / 2);
    const heroLeftEarRing = new THREE.Mesh(heroEarRingGeo, cyanGlowMat);
    heroLeftEarRing.position.set(-0.98, 0, 0);
    heroHeadGroup.add(heroLeftEarRing);

    const heroRightEarRing = new THREE.Mesh(heroEarRingGeo, cyanGlowMat);
    heroRightEarRing.position.set(0.98, 0, 0);
    heroHeadGroup.add(heroRightEarRing);

    const heroAntennaStem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.035, 0.42, 12),
      trimMat
    );
    heroAntennaStem.position.set(0.28, 0.82, -0.05);
    heroAntennaStem.rotation.z = -0.22;
    heroHeadGroup.add(heroAntennaStem);

    const heroAntennaTip = new THREE.Mesh(new THREE.SphereGeometry(0.068, 16, 16), emeraldGlowMat);
    heroAntennaTip.position.set(0.33, 1.03, -0.05);
    heroHeadGroup.add(heroAntennaTip);

    // === MINI GUIDE CYBER-HEAD GROUP (Pages 1–5 — crisp beveled mini bot head) ===
    const miniHeadGroup = new THREE.Group();
    miniHeadGroup.position.set(0, 0.02, 0);
    miniHeadGroup.scale.setScalar(0.0001);
    miniHeadGroup.visible = false;
    droid.add(miniHeadGroup);

    const headChassisGeo = createRoundedBoxGeometry(1.52, 1.12, 1.16, 0.28, 4);
    miniHeadGroup.add(new THREE.Mesh(headChassisGeo, armorMat));

    const visorScreenGeo = createRoundedBoxGeometry(1.26, 0.74, 0.24, 0.16, 3);
    const visorMesh = new THREE.Mesh(visorScreenGeo, visorMat);
    visorMesh.position.set(0, -0.02, 0.5);
    miniHeadGroup.add(visorMesh);

    const visorFrameGeo = createRoundedBoxGeometry(1.33, 0.81, 0.16, 0.18, 3);
    const visorFrame = new THREE.Mesh(visorFrameGeo, trimMat);
    visorFrame.position.set(0, -0.02, 0.46);
    miniHeadGroup.add(visorFrame);

    const eyeGeo = new THREE.CapsuleGeometry(0.088, 0.15, 8, 16);
    const leftEye = new THREE.Mesh(eyeGeo, emeraldGlowMat);
    leftEye.position.set(-0.27, 0.03, 0.63);
    miniHeadGroup.add(leftEye);

    const rightEye = new THREE.Mesh(eyeGeo, emeraldGlowMat);
    rightEye.position.set(0.27, 0.03, 0.63);
    miniHeadGroup.add(rightEye);

    const mouthGeo = new THREE.CapsuleGeometry(0.022, 0.16, 6, 12);
    mouthGeo.rotateZ(Math.PI / 2);
    const mouthMesh = new THREE.Mesh(mouthGeo, cyanGlowMat);
    mouthMesh.position.set(0, -0.2, 0.63);
    miniHeadGroup.add(mouthMesh);

    const earGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.14, 24);
    earGeo.rotateZ(Math.PI / 2);
    const leftEar = new THREE.Mesh(earGeo, trimMat);
    leftEar.position.set(-0.82, 0, 0);
    miniHeadGroup.add(leftEar);

    const rightEar = new THREE.Mesh(earGeo, trimMat);
    rightEar.position.set(0.82, 0, 0);
    miniHeadGroup.add(rightEar);

    const earRingGeo = new THREE.TorusGeometry(0.13, 0.022, 12, 24);
    earRingGeo.rotateY(Math.PI / 2);
    const leftEarRing = new THREE.Mesh(earRingGeo, cyanGlowMat);
    leftEarRing.position.set(-0.9, 0, 0);
    miniHeadGroup.add(leftEarRing);

    const rightEarRing = new THREE.Mesh(earRingGeo, cyanGlowMat);
    rightEarRing.position.set(0.9, 0, 0);
    miniHeadGroup.add(rightEarRing);

    const stemGeo = new THREE.CylinderGeometry(0.024, 0.032, 0.34, 12);
    const leftAntennaStem = new THREE.Mesh(stemGeo, trimMat);
    leftAntennaStem.position.set(-0.34, 0.72, 0);
    leftAntennaStem.rotation.z = 0.24;
    miniHeadGroup.add(leftAntennaStem);

    const leftAntennaTip = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 16), cyanGlowMat);
    leftAntennaTip.position.set(-0.39, 0.89, 0);
    miniHeadGroup.add(leftAntennaTip);

    const rightAntennaStem = new THREE.Mesh(stemGeo, trimMat);
    rightAntennaStem.position.set(0.34, 0.72, 0);
    rightAntennaStem.rotation.z = -0.24;
    miniHeadGroup.add(rightAntennaStem);

    const rightAntennaTip = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 16), emeraldGlowMat);
    rightAntennaTip.position.set(0.39, 0.89, 0);
    miniHeadGroup.add(rightAntennaTip);

    // === HERO LOWER BODY (part of heroGroup) ===
    const bodyGroup = new THREE.Group();
    heroGroup.add(bodyGroup);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.26, 20), darkJointMat);
    neck.position.set(0, 0.42, 0);
    bodyGroup.add(neck);

    const torsoGeo = new THREE.CapsuleGeometry(0.62, 0.56, 16, 32);
    torsoGeo.scale(1.06, 1, 0.86);
    const torso = new THREE.Mesh(torsoGeo, armorMat);
    torso.position.set(0, -0.32, 0);
    bodyGroup.add(torso);

    const collarGeo = new THREE.TorusGeometry(0.46, 0.055, 14, 32);
    collarGeo.rotateX(Math.PI / 2);
    const collar = new THREE.Mesh(collarGeo, trimMat);
    collar.position.set(0, 0.25, 0);
    bodyGroup.add(collar);

    const coreRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.2, 0.032, 14, 32),
      emeraldGlowMat
    );
    coreRing.position.set(0, -0.2, 0.53);
    bodyGroup.add(coreRing);

    const coreCenter = new THREE.Mesh(new THREE.CircleGeometry(0.11, 24), cyanGlowMat);
    coreCenter.position.set(0, -0.2, 0.535);
    bodyGroup.add(coreCenter);

    const thrusterRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.34, 0.035, 12, 32),
      cyanGlowMat
    );
    thrusterRing.rotation.x = Math.PI / 2;
    thrusterRing.position.set(0, -1.14, 0);
    bodyGroup.add(thrusterRing);

    // Articulated floating arms
    const leftArmGroup = new THREE.Group();
    leftArmGroup.position.set(-0.88, 0.04, 0);
    bodyGroup.add(leftArmGroup);

    const shoulderGeo = new THREE.SphereGeometry(0.16, 18, 18);
    leftArmGroup.add(new THREE.Mesh(shoulderGeo, darkJointMat));

    const armGeo = new THREE.CapsuleGeometry(0.14, 0.52, 10, 20);
    const leftArmMesh = new THREE.Mesh(armGeo, armorMat);
    leftArmMesh.position.set(-0.08, -0.44, 0.04);
    leftArmMesh.rotation.z = -0.14;
    leftArmGroup.add(leftArmMesh);

    const rightArmGroup = new THREE.Group();
    rightArmGroup.position.set(0.88, 0.04, 0);
    bodyGroup.add(rightArmGroup);

    rightArmGroup.add(new THREE.Mesh(shoulderGeo, darkJointMat));
    const rightArmMesh = new THREE.Mesh(armGeo, armorMat);
    rightArmMesh.position.set(0.08, -0.44, 0.04);
    rightArmMesh.rotation.z = 0.14;
    rightArmGroup.add(rightArmMesh);

    // Orbiting holographic rings + 3 microservice nodes (Page 1 full mode)
    const orbitGroup = new THREE.Group();
    orbitGroup.position.set(0, -0.12, 0);
    orbitGroup.rotation.x = 0.36;
    orbitGroup.rotation.z = -0.22;
    bodyGroup.add(orbitGroup);

    const holoRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.58, 0.012, 10, 80),
      new THREE.MeshBasicMaterial({
        color: 0x34d399,
        transparent: true,
        opacity: 0.48,
      })
    );
    holoRing.rotation.x = Math.PI / 2;
    orbitGroup.add(holoRing);

    const holoRingInner = new THREE.Mesh(
      new THREE.TorusGeometry(1.36, 0.008, 10, 72),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.32,
      })
    );
    holoRingInner.rotation.x = Math.PI / 2;
    orbitGroup.add(holoRingInner);

    const satNodes: THREE.Mesh[] = [];
    const satGeos = [
      new THREE.OctahedronGeometry(0.11, 0),
      new THREE.BoxGeometry(0.14, 0.14, 0.14),
      new THREE.OctahedronGeometry(0.095, 0),
    ];
    satGeos.forEach((geo, idx) => {
      const mat = idx === 1 ? cyanGlowMat : emeraldGlowMat;
      const mesh = new THREE.Mesh(geo, mat);
      orbitGroup.add(mesh);
      satNodes.push(mesh);
    });

    // --- Interactive Pointer & Wave State ---
    const targetPointer = { x: 0, y: 0 };
    const smoothPointer = { x: 0, y: 0 };
    let waveEnergy = 0;

    const onMouseMove = (e: MouseEvent) => {
      targetPointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetPointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const onTriggerWave = () => {
      waveEnergy = 1;
      pageAnimStartRef.current = performance.now();
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    container.addEventListener('click', onTriggerWave);
    container.addEventListener('mouseenter', onTriggerWave);

    // --- 60fps Animation Loop with Per-Page Distinct Robot Personalities ---
    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();
      const page = pageRef.current;
      const guide = page > 0;
      const pageElapsed = (performance.now() - pageAnimStartRef.current) * 0.001;

      smoothPointer.x += (targetPointer.x - smoothPointer.x) * 0.075;
      smoothPointer.y += (targetPointer.y - smoothPointer.y) * 0.075;

      // Smooth morph between Original Full Hero Droid (Page 0) and Beveled Mini Cyber-Head (Pages 1–5)
      const targetHeroScale = guide ? 0.0001 : 1;
      const targetMiniScale = guide ? 1.38 : 0.0001;
      const targetCamZ = guide ? 4.35 : 6.4;
      const targetCamY = guide ? 0.08 : 0.35;

      const nextHeroScale = heroGroup.scale.x + (targetHeroScale - heroGroup.scale.x) * 0.14;
      heroGroup.scale.setScalar(nextHeroScale);
      heroGroup.visible = nextHeroScale > 0.02;

      const nextMiniScale = miniHeadGroup.scale.x + (targetMiniScale - miniHeadGroup.scale.x) * 0.14;
      miniHeadGroup.scale.setScalar(nextMiniScale);
      miniHeadGroup.visible = nextMiniScale > 0.02;

      camera.position.z += (targetCamZ - camera.position.z) * 0.12;
      camera.position.y += (targetCamY - camera.position.y) * 0.12;

      if (!prefersReduced) {
        // Per-page distinct robot entrance & idle animations
        let extraRotY = 0;
        let extraRotX = 0;
        let extraRotZ = 0;
        let extraPosY = 0;
        let glowBoost = 0;

        if (page === 1) {
          // Page 1 (Impact): Radar horizontal scan + alert pulse
          const scanDecay = Math.max(0, 1 - pageElapsed / 1.4);
          extraRotY = Math.sin(pageElapsed * 7.5) * 0.55 * scanDecay;
          glowBoost = scanDecay * 1.1;
        } else if (page === 2) {
          // Page 2 (Experience): Friendly double nod + curious head tilt
          const nodDecay = Math.max(0, 1 - pageElapsed / 1.3);
          extraRotX = Math.sin(pageElapsed * 10) * 0.28 * nodDecay;
          extraRotZ = 0.14 * Math.sin(t * 1.1);
        } else if (page === 3) {
          // Page 3 (Systems): Playful 360° spin flourish + hover hop
          const spinProgress = Math.min(1, pageElapsed / 0.85);
          const eased = 1 - Math.pow(1 - spinProgress, 3);
          extraRotY = (1 - eased) * Math.PI * 2;
          extraPosY = Math.sin(spinProgress * Math.PI) * 0.25;
        } else if (page === 4) {
          // Page 4 (Stack): Processing / rhythmic hover bounce + shimmering eyes
          extraPosY = Math.abs(Math.sin(t * 3.1)) * 0.1;
          extraRotZ = Math.sin(t * 2.2) * 0.08;
          glowBoost = (0.5 + 0.5 * Math.sin(t * 8)) * 0.85;
        } else if (page === 5) {
          // Page 5 (Contact): Joyful welcoming wiggle & happy bounce
          const wiggleDecay = Math.max(0.25, 1 - pageElapsed / 1.6);
          extraRotZ = Math.sin(t * 6.5) * 0.18 * wiggleDecay;
          extraPosY = Math.abs(Math.sin(t * 3.2)) * 0.14;
          glowBoost = 0.5;
        }

        // React live to global card hovers & button clicks!
        const rx = reactionRef.current;
        const rxAge = (performance.now() - rx.start) * 0.001;
        let headNodX = 0;

        if (rx.kind === 'click' && rxAge < 0.95) {
          const k = 1 - rxAge / 0.95;
          if (guide) {
            // Mini head guide: excited double-hop + joyful nod
            extraPosY += Math.abs(Math.sin(rxAge * 13)) * 0.3 * k;
            extraRotX += Math.sin(rxAge * 16) * 0.24 * k;
            extraRotZ += Math.sin(rxAge * 12) * 0.14 * k;
          } else {
            // Main hero droid: crisp happy "yes" head nod only
            headNodX = Math.sin(rxAge * 18) * 0.3 * k;
          }
          glowBoost += 1.5 * k;
        } else if (rx.kind === 'hover' && rxAge < 0.72) {
          const k = 1 - rxAge / 0.72;
          if (guide) {
            // Mini head guide: curious perk-up + tilt
            extraPosY += Math.sin((rxAge * Math.PI) / 0.72) * 0.15;
            extraRotX += Math.sin(rxAge * 15) * 0.14 * k;
            extraRotZ += Math.sin(rxAge * 9) * 0.1 * k;
          } else {
            // Main hero droid: ONLY the head nods a happy "yes" (body stays calm!)
            headNodX = Math.sin(rxAge * 17) * 0.26 * k;
          }
          glowBoost += 1.3 * k;
        }

        // Floating bob + pointer lean
        droid.position.y = Math.sin(t * 1.7) * (guide ? 0.08 : 0.16) + extraPosY;
        droid.rotation.y = smoothPointer.x * (guide ? 0.18 : 0.26) + extraRotY;
        droid.rotation.x = -smoothPointer.y * 0.09 + extraRotX;
        droid.rotation.z = extraRotZ;

        // Expressive head cursor tracking + Page 1 head-only "yes" nod
        heroHeadGroup.rotation.y = smoothPointer.x * 0.42;
        heroHeadGroup.rotation.x =
          -smoothPointer.y * 0.24 + Math.sin(t * 1.2) * 0.025 + headNodX;

        miniHeadGroup.rotation.y = smoothPointer.x * 0.52;
        miniHeadGroup.rotation.x = -smoothPointer.y * 0.3 + Math.sin(t * 1.2) * 0.025;

        // Periodic natural eye blink + excited widened/sparkling eyes on hover/click
        const blinkCycle = t % 3.6;
        const excitedEyes =
          (rx.kind === 'click' && rxAge < 0.85) || (rx.kind === 'hover' && rxAge < 0.68);
        const eyeScaleY =
          blinkCycle > 3.45 && blinkCycle < 3.57 ? 0.1 : excitedEyes ? 1.34 : 1;
        const eyeScaleX = excitedEyes ? 1.22 : 1;
        heroLeftEye.scale.y += (eyeScaleY - heroLeftEye.scale.y) * 0.45;
        heroRightEye.scale.y += (eyeScaleY - heroRightEye.scale.y) * 0.45;
        heroLeftEye.scale.x += (eyeScaleX - heroLeftEye.scale.x) * 0.35;
        heroRightEye.scale.x += (eyeScaleX - heroRightEye.scale.x) * 0.35;
        leftEye.scale.y += (eyeScaleY - leftEye.scale.y) * 0.45;
        rightEye.scale.y += (eyeScaleY - rightEye.scale.y) * 0.45;
        leftEye.scale.x += (eyeScaleX - leftEye.scale.x) * 0.35;
        rightEye.scale.x += (eyeScaleX - rightEye.scale.x) * 0.35;

        // Mouth subtly animates when speaking on page arrival or reacting
        const talking =
          (guide && pageElapsed < 1.8) ||
          (rx.kind === 'click' && rxAge < 1.2) ||
          (rx.kind === 'hover' && rxAge < 0.9);
        const targetMouthScale = talking ? 1 + Math.abs(Math.sin(t * 16)) * 0.5 : 1;
        mouthMesh.scale.x += (targetMouthScale - mouthMesh.scale.x) * 0.3;

        // Full-body animations on Page 0
        if (!guide) {
          leftArmGroup.rotation.x = Math.sin(t * 1.7 + 0.5) * 0.12;
          leftArmGroup.rotation.z = -0.05 + Math.sin(t * 1.3) * 0.04;

          if (waveEnergy > 0.01) {
            waveEnergy *= 0.975;
            rightArmGroup.rotation.z = 2.15 * waveEnergy + Math.sin(t * 14) * 0.28 * waveEnergy;
            rightArmGroup.rotation.x = -0.25 * waveEnergy;
          } else {
            rightArmGroup.rotation.x = Math.sin(t * 1.7 + 2.1) * 0.12;
            rightArmGroup.rotation.z = 0.05 - Math.sin(t * 1.3) * 0.04;
          }

          orbitGroup.rotation.y = t * 0.48;
          satNodes.forEach((sat, idx) => {
            const angle = t * (0.75 + idx * 0.12) + (idx * Math.PI * 2) / 3;
            const radius = idx === 1 ? 1.36 : 1.58;
            sat.position.set(
              Math.cos(angle) * radius,
              Math.sin(t * 2 + idx) * 0.08,
              Math.sin(angle) * radius
            );
            sat.rotation.x = t * 1.1;
            sat.rotation.y = t * 1.4;
          });
        }

        emeraldGlowMat.emissiveIntensity =
          2.0 + Math.sin(t * 3) * 0.35 + glowBoost + waveEnergy * 0.8;
      }

      renderer.render(scene, camera);
      if (!prefersReduced) {
        rafId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      container.removeEventListener('click', onTriggerWave);
      container.removeEventListener('mouseenter', onTriggerWave);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const isGuideMode = currentPage > 0;
  const speech = reactionText ?? GUIDE_SPEECH[currentPage];
  const showBubble = Boolean(isGuideMode && speech);

  return (
    <div
      style={{
        transition:
          'top 780ms cubic-bezier(0.22, 1, 0.36, 1), right 780ms cubic-bezier(0.22, 1, 0.36, 1), width 780ms cubic-bezier(0.22, 1, 0.36, 1), height 780ms cubic-bezier(0.22, 1, 0.36, 1), transform 780ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`pointer-events-none fixed z-[70] hidden lg:flex lg:items-center lg:justify-end ${
        isGuideMode
          ? 'top-14 right-14 h-[96px] w-auto translate-y-0'
          : 'top-1/2 right-12 h-[520px] w-[42vw] max-w-[540px] -translate-y-1/2 xl:right-16'
      }`}
    >
      {/* Speech Bubble with Pointer Tail directed at the Robot (works on BOTH Hero & Mini Guide!) */}
      {showBubble && speech && (
        <div
          key={`${currentPage}-${speech}`}
          className={`animate-fade-up pointer-events-none hidden items-center gap-2 rounded-xl border bg-[#0b0e15]/92 px-3.5 py-2 font-mono text-[11px] whitespace-nowrap text-slate-200 shadow-[0_10px_28px_rgba(0,0,0,0.55)] backdrop-blur-md xl:inline-flex ${
            isGuideMode ? 'relative mr-3' : 'absolute top-24 left-0 z-20'
          } ${reactionText ? 'border-emerald-400/70 text-emerald-200' : 'border-emerald-400/35'}`}
        >
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
          <span>{speech}</span>
          {/* Speech bubble tail pointing right at the robot */}
          <span
            aria-hidden="true"
            className={`absolute top-1/2 -right-[6px] h-2.5 w-2.5 -translate-y-1/2 rotate-45 border-t border-r bg-[#0b0e15] ${
              reactionText ? 'border-emerald-400/70' : 'border-emerald-400/35'
            }`}
          />
        </div>
      )}

      <div
        ref={containerRef}
        className={`pointer-events-auto relative cursor-pointer ${
          isGuideMode ? 'h-[96px] w-[96px] shrink-0' : 'h-full w-full'
        }`}
        aria-label="Interactive 3D SRE Cloud-Ops portfolio guide"
      />
    </div>
  );
}
