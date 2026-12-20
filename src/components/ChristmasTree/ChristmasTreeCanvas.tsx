import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const FOLIAGE = ['#123F32', '#155139', '#1D5C3A', '#2E7D4F', '#3E9B63'];
const ORNAMENT_COLORS = ['#C51F36', '#F5825E', '#F2C14E', '#1455A0', '#E56BA8', '#7ED0E8', '#F1F5FA'];
const STAR_GOLD = '#F2C14E';
const RED = '#C51F36';
const BLUE = '#287BDB';
const SNOW = '#F1F5FA';

interface BranchPoint {
  position: THREE.Vector3;
  direction: THREE.Vector3;
}

interface TreeScene {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  controls: OrbitControls;
  tree: THREE.Group;
  pulseSpheres: THREE.Mesh[];
  ambient: THREE.Points;
  clock: THREE.Clock;
  dispose: () => void;
}

function seeded(index: number): number {
  const value = Math.sin(index * 12.9898 + 78.233) * 43758.5453;
  return value - Math.floor(value);
}

function helixPoint(t: number, phase = 0): THREE.Vector3 {
  const y = 0.62 + t * 4.85;
  const radius = 2.42 - t * 2.22;
  const angle = t * Math.PI * 7.5 + phase;
  return new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
}

function createBranchCurve(height: number, radius: number, angle: number, droop: number): THREE.CatmullRomCurve3 {
  const direction = new THREE.Vector3(Math.cos(angle), 0, Math.sin(angle));
  const points = [
    new THREE.Vector3(0, height, 0),
    direction.clone().multiplyScalar(radius * 0.32).setY(height - droop * 0.08),
    direction.clone().multiplyScalar(radius * 0.7).setY(height - droop * 0.42),
    direction.clone().multiplyScalar(radius).setY(height - droop),
  ];
  return new THREE.CatmullRomCurve3(points);
}

function createNeedleMaterial(color: string): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uColor: { value: new THREE.Color(color) } },
    vertexShader: `
      uniform float uTime;
      varying float vHeight;
      void main() {
        vec3 transformed = position;
        transformed.x += sin(uTime * 0.8 + position.y * 18.0) * 0.008;
        transformed.z += cos(uTime * 0.7 + position.y * 14.0) * 0.006;
        vHeight = position.y;
        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(transformed, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      varying float vHeight;
      void main() {
        float highlight = smoothstep(-0.12, 0.18, vHeight) * 0.18;
        gl_FragColor = vec4(uColor + vec3(highlight * 0.45, highlight, highlight * 0.7), 1.0);
      }
    `,
  });
}

function addBranchWhorls(tree: THREE.Group): BranchPoint[] {
  const whorls = [
    { height: 4.72, radius: 0.46, droop: 0.16, branches: 8 },
    { height: 4.28, radius: 0.82, droop: 0.22, branches: 10 },
    { height: 3.82, radius: 1.18, droop: 0.28, branches: 12 },
    { height: 3.34, radius: 1.52, droop: 0.34, branches: 14 },
    { height: 2.86, radius: 1.86, droop: 0.4, branches: 14 },
    { height: 2.38, radius: 2.12, droop: 0.46, branches: 16 },
    { height: 1.9, radius: 2.35, droop: 0.52, branches: 16 },
    { height: 1.42, radius: 2.55, droop: 0.58, branches: 18 },
    { height: 0.98, radius: 2.68, droop: 0.64, branches: 18 },
  ];
  const needleEntries: BranchPoint[] = [];

  whorls.forEach((whorl, whorlIndex) => {
    const group = new THREE.Group();
    group.rotation.y = whorlIndex * 0.33;
    group.userData.windPhase = whorlIndex * 0.47;
    for (let branchIndex = 0; branchIndex < whorl.branches; branchIndex++) {
      const angle = (branchIndex / whorl.branches) * Math.PI * 2 + whorlIndex * 0.28;
      const curve = createBranchCurve(whorl.height, whorl.radius * (0.92 + seeded(whorlIndex * 31 + branchIndex) * 0.12), angle, whorl.droop);
      const material = new THREE.MeshStandardMaterial({
        color: FOLIAGE[(whorlIndex + branchIndex) % FOLIAGE.length],
        roughness: 0.9,
        metalness: 0.03,
      });
      const branch = new THREE.Mesh(new THREE.TubeGeometry(curve, 8, 0.045 + (9 - whorlIndex) * 0.004, 4, false), material);
      group.add(branch);

      for (let needleIndex = 1; needleIndex <= 8; needleIndex++) {
        const t = needleIndex / 9;
        const position = curve.getPoint(t);
        const tangent = curve.getTangent(t).normalize();
        const outward = new THREE.Vector3(Math.cos(angle), -0.16 - seeded(branchIndex + needleIndex * 13) * 0.2, Math.sin(angle)).normalize();
        needleEntries.push({ position, direction: tangent.multiplyScalar(0.35).add(outward).normalize() });
      }
      const tip = curve.getPoint(1);
      needleEntries.push({ position: tip, direction: new THREE.Vector3(Math.cos(angle), -0.35, Math.sin(angle)).normalize() });
    }
    tree.add(group);
  });

  const needleGeometry = new THREE.ConeGeometry(0.035, 0.25, 4);
  const needleGroups = FOLIAGE.slice(1, 4).map((color) => ({
    color,
    entries: needleEntries.filter((_, index) => index % 3 === FOLIAGE.indexOf(color) - 1),
  }));
  needleGroups.forEach(({ color, entries }) => {
    const mesh = new THREE.InstancedMesh(needleGeometry, createNeedleMaterial(color), entries.length);
    const matrix = new THREE.Matrix4();
    const quaternion = new THREE.Quaternion();
    const up = new THREE.Vector3(0, 1, 0);
    entries.forEach((entry, index) => {
      quaternion.setFromUnitVectors(up, entry.direction);
      matrix.compose(entry.position, quaternion, new THREE.Vector3(1, 1, 1));
      mesh.setMatrixAt(index, matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
    tree.add(mesh);
  });

  return needleEntries;
}

function addOrnaments(tree: THREE.Group): void {
  const geometry = new THREE.SphereGeometry(0.12, 16, 12);
  const capGeometry = new THREE.CylinderGeometry(0.035, 0.045, 0.08, 8);
  const placements = [
    [4.35, 0.38, 1], [4.04, 0.61, 2], [3.72, 0.93, 3], [3.41, 1.18, 4],
    [3.08, 1.42, 5], [2.77, 1.75, 6], [2.43, 2.02, 7], [2.1, 2.26, 8],
    [1.76, 2.44, 9], [1.42, 2.58, 10], [1.1, 2.64, 11], [3.92, 1.12, 12],
    [3.08, 1.93, 13], [2.28, 2.52, 14], [1.6, 2.87, 15], [2.64, 1.15, 16],
    [1.98, 1.6, 17], [1.28, 2.12, 18], [0.96, 2.44, 19], [2.9, 2.32, 20],
    [2.16, 0.86, 21], [1.5, 1.25, 22], [1.02, 1.72, 23], [0.72, 2.2, 24],
  ] as const;

  placements.forEach(([y, radius, index]) => {
    const angle = index * 2.17;
    const position = new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
    const material = new THREE.MeshPhysicalMaterial({
      color: ORNAMENT_COLORS[index % ORNAMENT_COLORS.length],
      metalness: index % 3 === 0 ? 0.65 : 0.15,
      roughness: 0.18,
      clearcoat: 0.9,
      emissive: index % 5 === 0 ? ORNAMENT_COLORS[index % ORNAMENT_COLORS.length] : '#000000',
      emissiveIntensity: index % 5 === 0 ? 0.18 : 0,
    });
    const ornament = new THREE.Mesh(geometry, material);
    ornament.position.copy(position);
    ornament.userData.orbitPhase = index * 0.4;
    tree.add(ornament);
    const cap = new THREE.Mesh(capGeometry, new THREE.MeshStandardMaterial({ color: STAR_GOLD, metalness: 0.7, roughness: 0.24 }));
    cap.position.set(position.x, position.y + 0.15, position.z);
    tree.add(cap);
  });
}

function addGarland(tree: THREE.Group): THREE.Mesh {
  const points = Array.from({ length: 80 }, (_, index) => helixPoint(index / 79));
  const curve = new THREE.CatmullRomCurve3(points);
  const garland = new THREE.Mesh(
    new THREE.TubeGeometry(curve, 160, 0.035, 6, false),
    new THREE.MeshStandardMaterial({ color: RED, emissive: RED, emissiveIntensity: 0.32, roughness: 0.38, metalness: 0.18 }),
  );
  tree.add(garland);

  const pulseGroup = new THREE.Group();
  for (let index = 0; index < 7; index++) {
    const pulse = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), new THREE.MeshBasicMaterial({ color: STAR_GOLD }));
    pulse.userData.progress = index / 7;
    pulseGroup.add(pulse);
  }
  tree.add(pulseGroup);
  tree.userData.pulseGroup = pulseGroup;
  return garland;
}

function addStar(tree: THREE.Group): void {
  const shape = new THREE.Shape();
  for (let index = 0; index < 10; index++) {
    const radius = index % 2 === 0 ? 0.38 : 0.16;
    const angle = index * Math.PI / 5 - Math.PI / 2;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (index === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  const star = new THREE.Mesh(
    new THREE.ExtrudeGeometry(shape, { depth: 0.1, bevelEnabled: true, bevelSegments: 2, bevelSize: 0.025, bevelThickness: 0.025 }),
    new THREE.MeshStandardMaterial({ color: STAR_GOLD, emissive: '#D9A32C', emissiveIntensity: 0.55, metalness: 0.82, roughness: 0.18 }),
  );
  star.position.y = 5.43;
  star.rotation.z = 0.08;
  tree.add(star);
  tree.userData.star = star;
}

function addGiftsAndGround(scene: THREE.Scene, tree: THREE.Group): void {
  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(3.2, 64),
    new THREE.MeshStandardMaterial({ color: SNOW, roughness: 0.72, metalness: 0.12, transparent: true, opacity: 0.88 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.scale.set(1, 0.55, 1);
  ground.position.y = 0.04;
  scene.add(ground);

  const giftData = [
    { x: -2.18, z: 0.1, y: 0.32, scale: [0.8, 0.64, 0.75], color: '#5B3E8F', ribbon: STAR_GOLD },
    { x: -1.35, z: 0.62, y: 0.28, scale: [0.65, 0.56, 0.62], color: '#1D5C3A', ribbon: RED },
    { x: 1.48, z: 0.52, y: 0.34, scale: [0.86, 0.68, 0.7], color: '#8B1428', ribbon: SNOW },
    { x: 2.08, z: -0.05, y: 0.3, scale: [0.68, 0.6, 0.65], color: '#1455A0', ribbon: STAR_GOLD },
  ];
  giftData.forEach((gift) => {
    const group = new THREE.Group();
    group.position.set(gift.x, gift.y, gift.z);
    group.rotation.y = gift.x * 0.2;
    const box = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: gift.color, roughness: 0.48 }));
    box.scale.set(gift.scale[0], gift.scale[1], gift.scale[2]);
    group.add(box);
    const ribbonMaterial = new THREE.MeshStandardMaterial({ color: gift.ribbon, metalness: 0.45, roughness: 0.24 });
    const vertical = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.7, 0.78), ribbonMaterial);
    const horizontal = new THREE.Mesh(new THREE.BoxGeometry(0.94, 0.12, 0.78), ribbonMaterial);
    group.add(vertical, horizontal);
    const bow = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.055, 6, 12), ribbonMaterial);
    bow.position.y = 0.47;
    bow.rotation.x = Math.PI / 2;
    group.add(bow);
    tree.add(group);
  });
}

function addParticles(scene: THREE.Scene): { ambient: THREE.Points; inner: THREE.Points } {
  const innerPositions = new Float32Array(720 * 3);
  const ambientPositions = new Float32Array(160 * 3);
  for (let index = 0; index < 720; index++) {
    const t = seeded(index * 2.3);
    const y = 0.62 + t * 4.75;
    const radius = (2.48 - t * 2.2) * Math.sqrt(seeded(index * 3.7));
    const angle = seeded(index * 5.1) * Math.PI * 2;
    innerPositions[index * 3] = Math.cos(angle) * radius;
    innerPositions[index * 3 + 1] = y;
    innerPositions[index * 3 + 2] = Math.sin(angle) * radius;
  }
  for (let index = 0; index < 160; index++) {
    ambientPositions[index * 3] = (seeded(index * 4.2) - 0.5) * 8;
    ambientPositions[index * 3 + 1] = seeded(index * 5.5) * 6;
    ambientPositions[index * 3 + 2] = (seeded(index * 7.1) - 0.5) * 5;
  }
  const innerGeometry = new THREE.BufferGeometry();
  innerGeometry.setAttribute('position', new THREE.BufferAttribute(innerPositions, 3));
  const ambientGeometry = new THREE.BufferGeometry();
  ambientGeometry.setAttribute('position', new THREE.BufferAttribute(ambientPositions, 3));
  const inner = new THREE.Points(innerGeometry, new THREE.PointsMaterial({ color: '#3E9B63', size: 0.025, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending }));
  const ambient = new THREE.Points(ambientGeometry, new THREE.PointsMaterial({ color: '#A9D5FF', size: 0.035, transparent: true, opacity: 0.65, blending: THREE.AdditiveBlending }));
  scene.add(inner, ambient);
  return { ambient, inner };
}

function buildTreeScene(container: HTMLDivElement): TreeScene {
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2('#05070D', 0.045);
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 30);
  camera.position.set(6.5, 3.65, 7.8);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.65));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  container.appendChild(renderer.domElement);
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.setAttribute('aria-hidden', 'true');

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enablePan = false;
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.34;
  controls.minDistance = 6.4;
  controls.maxDistance = 10.5;
  controls.minPolarAngle = Math.PI * 0.32;
  controls.maxPolarAngle = Math.PI * 0.62;
  controls.target.set(0, 2.6, 0);

  scene.add(new THREE.HemisphereLight('#A9D5FF', '#05070D', 1.55));
  const blueLight = new THREE.PointLight(BLUE, 4.2, 10, 2);
  blueLight.position.set(-4, 4.5, 3);
  scene.add(blueLight);
  const redLight = new THREE.PointLight(RED, 2.5, 8, 2);
  redLight.position.set(4, 1.6, -2);
  scene.add(redLight);
  const starLight = new THREE.PointLight(STAR_GOLD, 3.5, 4, 2);
  starLight.position.set(0, 5.4, 0.7);
  scene.add(starLight);

  const tree = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.22, 1.05, 10), new THREE.MeshStandardMaterial({ color: '#4A2F1D', roughness: 0.9 }));
  trunk.position.y = 0.54;
  tree.add(trunk);
  addBranchWhorls(tree);
  addGarland(tree);
  addOrnaments(tree);
  addStar(tree);
  addGiftsAndGround(scene, tree);
  scene.add(tree);
  const { ambient, inner } = addParticles(scene);
  const pulseSpheres = (tree.userData.pulseGroup as THREE.Group).children as THREE.Mesh[];
  const clock = new THREE.Clock();

  const resize = () => {
    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  };
  resize();
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);

  const animate = () => {
    const elapsed = clock.getElapsedTime();
    controls.update();
    tree.rotation.y = Math.sin(elapsed * 0.18) * 0.035;
    tree.children.forEach((child) => {
      if (child instanceof THREE.Group && child.userData.windPhase !== undefined) {
        child.rotation.z = Math.sin(elapsed * 0.8 + child.userData.windPhase) * 0.008;
      }
      if (child instanceof THREE.InstancedMesh && child.material instanceof THREE.ShaderMaterial && child.material.uniforms.uTime) {
        child.material.uniforms.uTime.value = elapsed;
      }
    });
    pulseSpheres.forEach((pulse, index) => {
      const progress = (elapsed * 0.085 + index / pulseSpheres.length) % 1;
      pulse.position.copy(helixPoint(progress));
    });
    ambient.rotation.y = elapsed * 0.012;
    inner.rotation.y = -elapsed * 0.018;
    renderer.render(scene, camera);
  };
  renderer.setAnimationLoop(animate);

  return {
    scene,
    camera,
    renderer,
    controls,
    tree,
    pulseSpheres,
    ambient,
    clock,
    dispose: () => {
      resizeObserver.disconnect();
      renderer.setAnimationLoop(null);
      controls.dispose();
      scene.traverse((object) => {
        const mesh = object as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        if (Array.isArray(mesh.material)) mesh.material.forEach((material) => material.dispose());
        else if (mesh.material) mesh.material.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}

export function ChristmasTreeCanvas({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const treeScene = buildTreeScene(container);
    return treeScene.dispose;
  }, []);

  return <div ref={containerRef} className={className} role="img" aria-label="شجرة عيد الميلاد ثلاثية الأبعاد" />;
}
