// v5.1 — three.js hero: glass "A", glowing orbit ribbons, bloom. Bundled locally
// because the site CSP only allows 'self' scripts. Falls back to the CSS orbit
// visual if WebGL is unavailable or the user prefers reduced motion (static frame).
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

function aShape(): THREE.ExtrudeGeometry {
  // Angular "A": left leg, right leg, crossbar — built as one extruded outline.
  const s = new THREE.Shape();
  const w = 1.9; // half width at base
  const h = 2.7; // height
  const topW = 0.34; // half width at apex
  const legW = 0.5; // leg thickness along X
  // outer outline clockwise
  s.moveTo(-w, -h);
  s.lineTo(-topW, h);
  s.lineTo(topW, h);
  s.lineTo(w, -h);
  s.lineTo(w - legW, -h);
  s.lineTo(w - legW - 0.12, -h + 0.55);
  s.lineTo(-(w - legW) + 0.12, -h + 0.55);
  s.lineTo(-(w - legW), -h);
  s.closePath();
  // crossbar hole (the triangle window under the apex)
  const hole = new THREE.Path();
  const yTop = -0.05;
  const yBot = -0.75;
  const t = (yy: number) => {
    // half-width of the triangle at height yy (linear from apex to base)
    return topW + (1 - (yy + h) / (2 * h)) * (w - topW);
  };
  hole.moveTo(-t(yBot) + 0.55, yBot);
  hole.lineTo(t(yBot) - 0.55, yBot);
  hole.lineTo(t(yTop) - 0.55, yTop);
  hole.lineTo(-t(yTop) + 0.55, yTop);
  hole.closePath();
  s.holes.push(hole);

  const g = new THREE.ExtrudeGeometry(s, {
    depth: 0.42,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.05,
    bevelSegments: 3,
    curveSegments: 4,
  });
  g.center();
  return g;
}

function ribbon(points: THREE.Vector3[], radius: number, opacity: number): THREE.Mesh {
  const curve = new THREE.CatmullRomCurve3(points, true, 'catmullrom', 0.5);
  const geo = new THREE.TubeGeometry(curve, 420, radius, 6, true);
  const mat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  return new THREE.Mesh(geo, mat);
}

function ellipsePts(rx: number, ry: number, tilt: number, n: number, yShift = 0): THREE.Vector3[] {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a) * rx, Math.sin(a) * ry + yShift, 0));
  }
  return pts.map((p) => p.applyAxisAngle(new THREE.Vector3(0, 0, 1), tilt));
}

export function initHero3d(el: HTMLElement): void {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    el.classList.add('canvas-failed');
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.setClearColor(0x000000, 0);
  el.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(0, 0, 9.2);

  // environment for glass reflections
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const world = new THREE.Group();
  world.rotation.set(-0.12, -0.35, -0.08);
  scene.add(world);

  // glass A
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 0.0,
    roughness: 0.12,
    transmission: 0.9,
    thickness: 1.4,
    ior: 1.45,
    clearcoat: 1,
    clearcoatRoughness: 0.06,
    envMapIntensity: 1.4,
    transparent: true,
    opacity: 0.92,
  });
  const letter = new THREE.Mesh(aShape(), glass);
  letter.scale.setScalar(1.02);
  world.add(letter);
  // keep a dark plate behind the glass so transmission has something to refract
  const plate = new THREE.Mesh(
    new THREE.CircleGeometry(4.6, 48),
    new THREE.MeshBasicMaterial({ color: 0x050507 })
  );
  plate.position.z = -2.2;
  world.add(plate);

  // rim light to make edges pop like the mock
  const rim = new THREE.DirectionalLight(0xffffff, 2.6);
  rim.position.set(3, 4, 5);
  scene.add(rim);
  const back = new THREE.DirectionalLight(0xbfd4ff, 1.2);
  back.position.set(-4, -2, -3);
  scene.add(back);
  scene.add(new THREE.AmbientLight(0xffffff, 0.35));

  // orbit ribbons — thin bright core + wider faint halo
  const ringDefs: [number, number, number, number][] = [
    [3.6, 1.5, 0.42, 0.9],
    [4.4, 2.0, -0.3, 0.55],
    [2.9, 1.1, 0.15, 0.35],
  ];
  const rings: THREE.Mesh[] = [];
  for (const [rx, ry, tilt, op] of ringDefs) {
    const core = ribbon(ellipsePts(rx, ry, tilt, 90), 0.012, op);
    const halo = ribbon(ellipsePts(rx, ry, tilt, 90), 0.05, op * 0.16);
    world.add(core, halo);
    rings.push(core, halo);
  }

  // floating glass spheres on the orbits
  const spheres: THREE.Mesh[] = [];
  const sphereMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.05,
    metalness: 0.1,
    transmission: 0.6,
    thickness: 0.6,
    envMapIntensity: 1.6,
    transparent: true,
    opacity: 0.95,
  });
  const sphereSpecs: [number, number, number, number][] = [
    [0.22, 3.6, 1.5, 0.42],
    [0.13, 4.4, 2.0, -0.3],
    [0.09, 2.9, 1.1, 0.15],
  ];
  for (const [r, rx, ry, tilt] of sphereSpecs) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 32), sphereMat);
    m.userData = { rx, ry, tilt, phase: Math.random() * Math.PI * 2 };
    world.add(m);
    spheres.push(m);
  }

  // post: bloom for the glow
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.45, 0.7, 0.55);
  composer.addPass(bloom);

  const resize = (): void => {
    const w = el.clientWidth || 1;
    const h = el.clientHeight || 1;
    renderer.setSize(w, h, false);
    composer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(el);

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clock = new THREE.Clock();
  let visible = true;
  let raf = 0;

  const place = (t: number): void => {
    for (const s of spheres) {
      const { rx, ry, tilt, phase } = s.userData as { rx: number; ry: number; tilt: number; phase: number };
      const a = t * 0.12 + phase;
      const v = new THREE.Vector3(Math.cos(a) * rx, Math.sin(a) * ry, 0);
      v.applyAxisAngle(new THREE.Vector3(0, 0, 1), tilt);
      s.position.copy(v);
      s.position.y += Math.sin(t * 0.6 + phase) * 0.12;
    }
  };

  const frame = (): void => {
    raf = 0;
    const t = clock.getElapsedTime();
    world.rotation.y = -0.35 + Math.sin(t * 0.12) * 0.12;
    world.rotation.x = -0.12 + Math.cos(t * 0.1) * 0.05;
    place(t);
    composer.render();
    if (visible && !document.hidden) raf = requestAnimationFrame(frame);
  };

  if (reduce) {
    world.rotation.set(-0.12, -0.28, -0.08);
    place(0);
    composer.render();
  } else {
    raf = requestAnimationFrame(frame);
  }

  // pause when offscreen / tab hidden
  const io = new IntersectionObserver(
    (entries) => {
      visible = entries[0].isIntersecting;
      if (visible && !raf && !reduce) raf = requestAnimationFrame(frame);
    },
    { threshold: 0.01 }
  );
  io.observe(el);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && visible && !raf && !reduce) raf = requestAnimationFrame(frame);
  });

  window.addEventListener('pagehide', () => {
    if (raf) cancelAnimationFrame(raf);
    ro.disconnect();
    renderer.dispose();
  });
}
