import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

function easeOutCubic(t) {
  return 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3);
}

function setGroupReveal(group, amount) {
  const clamped = Math.max(0.001, Math.min(1, amount));
  group.visible = amount > 0.01;
  group.scale.set(1, easeOutCubic(clamped), 1);
}

const SERVICE_CAMERA_TARGETS = {
  building: { pos: [12.5, 8.2, 13.8], look: [0.8, 3.0, 0] },
  industrial: { pos: [13.5, 7.2, 12.2], look: [0.6, 2.0, 0] },
  residential: { pos: [12.2, 8.6, 13.5], look: [0.8, 2.8, 0] },
  machine: { pos: [9.8, 6.4, 10.4], look: [0.4, 1.8, 0] },
};

export default function ConstructionScene3D({
  activeService = 'building',
  stageProgress = 1.0,
  autoPlay = true,
  orbitEnabled = false,
  scrollProgress = 0,
}) {
  const containerRef = useRef(null);
  const stateRef = useRef({
    activeService,
    stageProgress,
    autoPlay,
    orbitEnabled,
    scrollProgress,
  });

  useEffect(() => {
    stateRef.current = {
      activeService,
      stageProgress,
      autoPlay,
      orbitEnabled,
      scrollProgress,
    };
  }, [activeService, stageProgress, autoPlay, orbitEnabled, scrollProgress]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x06110b);
    scene.fog = new THREE.FogExp2(0x06110b, 0.018);

    const camera = new THREE.PerspectiveCamera(
      38,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      140
    );
    camera.position.set(12.5, 8.2, 13.8);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // OrbitControls (enabled only when user toggles 3D Orbit; zoom disabled so scroll works)
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.maxPolarAngle = Math.PI * 0.47;
    controls.minPolarAngle = Math.PI * 0.14;
    controls.enabled = false;

    // =========================================================
    // PROCEDURAL GOLDEN-HOUR / TWILIGHT HDRI ENVIRONMENT
    // =========================================================
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    const skyDome = new THREE.Mesh(
      new THREE.SphereGeometry(40, 24, 16),
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        uniforms: {
          topColor: { value: new THREE.Color(0x040c07) },
          midColor: { value: new THREE.Color(0x0c2918) },
          horizonColor: { value: new THREE.Color(0xd97706) },
        },
        vertexShader: `
          varying vec3 vWorldPos;
          void main() {
            vec4 wp = modelMatrix * vec4(position, 1.0);
            vWorldPos = wp.xyz;
            gl_Position = projectionMatrix * viewMatrix * wp;
          }
        `,
        fragmentShader: `
          uniform vec3 topColor;
          uniform vec3 midColor;
          uniform vec3 horizonColor;
          varying vec3 vWorldPos;
          void main() {
            float h = normalize(vWorldPos).y;
            vec3 col = mix(horizonColor, midColor, smoothstep(-0.05, 0.28, h));
            col = mix(col, topColor, smoothstep(0.25, 0.85, h));
            gl_FragColor = vec4(col, 1.0);
          }
        `,
      })
    );
    envScene.add(skyDome);

    const sunGlow = new THREE.Mesh(
      new THREE.SphereGeometry(3.5, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0xffd180 })
    );
    sunGlow.position.set(18, 7, -14);
    envScene.add(sunGlow);

    const envRT = pmrem.fromScene(envScene, 0.04);
    scene.environment = envRT.texture;
    pmrem.dispose();

    // =========================================================
    // CINEMATIC LIGHTING
    // =========================================================
    const hemiLight = new THREE.HemisphereLight(0x34d399, 0x06110b, 0.65);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffcf87, 2.35);
    keyLight.position.set(16, 22, 12);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 55;
    const sc = 12;
    keyLight.shadow.camera.left = -sc;
    keyLight.shadow.camera.right = sc;
    keyLight.shadow.camera.top = sc;
    keyLight.shadow.camera.bottom = -sc;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const emeraldRim = new THREE.DirectionalLight(0x00c848, 1.25);
    emeraldRim.position.set(-14, 9, -12);
    scene.add(emeraldRim);

    const amberFill = new THREE.PointLight(0xf59e0b, 2.4, 24);
    amberFill.position.set(4, 3.5, 5);
    scene.add(amberFill);

    // =========================================================
    // PBR ARCHITECTURAL MATERIALS
    // =========================================================
    const wetAsphaltMat = new THREE.MeshPhysicalMaterial({
      color: 0x08120c,
      roughness: 0.2,
      metalness: 0.35,
      clearcoat: 0.7,
      clearcoatRoughness: 0.16,
    });
    const concreteMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.65,
      metalness: 0.15,
    });
    const lightConcreteMat = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      roughness: 0.58,
      metalness: 0.18,
    });
    const steelMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.28,
      metalness: 0.88,
    });
    const rebarMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.32,
      metalness: 0.85,
    });
    const emeraldGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x059669,
      metalness: 0.9,
      roughness: 0.1,
      transmission: 0.45,
      ior: 1.5,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      transparent: true,
      opacity: 0.72,
    });
    const warmLedMat = new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      emissive: 0xf59e0b,
      emissiveIntensity: 1.45,
      roughness: 0.2,
    });
    const emeraldLedMat = new THREE.MeshStandardMaterial({
      color: 0x6ee7b7,
      emissive: 0x00c848,
      emissiveIntensity: 1.25,
      roughness: 0.2,
    });
    const craneAmberMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      roughness: 0.32,
      metalness: 0.55,
      emissive: 0xb45309,
      emissiveIntensity: 0.2,
    });
    const solarPanelMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      metalness: 0.85,
      roughness: 0.12,
      clearcoat: 1.0,
    });
    const foliageMat = new THREE.MeshStandardMaterial({
      color: 0x009e38,
      roughness: 0.72,
      metalness: 0.05,
    });

    // Root Pivot
    const worldPivot = new THREE.Group();
    scene.add(worldPivot);

    // Wet-Asphalt Ground Plane
    const ground = new THREE.Mesh(new THREE.CircleGeometry(42, 48), wetAsphaltMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    worldPivot.add(ground);

    // Subtle Architectural Site Ring
    const siteRing = new THREE.Mesh(
      new THREE.RingGeometry(5.6, 5.72, 64),
      emeraldLedMat
    );
    siteRing.rotation.x = -Math.PI / 2;
    siteRing.position.y = 0.015;
    worldPivot.add(siteRing);

    // Surrounding City Skyline Silhouettes
    const skylineGroup = new THREE.Group();
    const skylineMat = new THREE.MeshStandardMaterial({
      color: 0x09160f,
      roughness: 0.85,
      metalness: 0.2,
    });
    for (let i = 0; i < 26; i++) {
      const angle = (i / 26) * Math.PI * 2;
      const dist = 20 + (i % 3) * 4.2;
      const h = 4.5 + ((i * 7) % 11);
      const w = 1.6 + (i % 3) * 0.7;
      const tower = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), skylineMat);
      tower.position.set(Math.cos(angle) * dist, h / 2, Math.sin(angle) * dist);
      skylineGroup.add(tower);

      if (i % 2 === 0) {
        const crown = new THREE.Mesh(
          new THREE.BoxGeometry(w + 0.04, 0.08, w + 0.04),
          i % 4 === 0 ? warmLedMat : emeraldLedMat
        );
        crown.position.set(tower.position.x, h - 0.15, tower.position.z);
        skylineGroup.add(crown);
      }
    }
    worldPivot.add(skylineGroup);

    // Helper: Landscaped Podium Trees
    function addPodiumTrees(parent, coords) {
      const treeGrp = new THREE.Group();
      coords.forEach(([tx, ty, tz]) => {
        const trunk = new THREE.Mesh(
          new THREE.CylinderGeometry(0.06, 0.08, 0.45, 6),
          concreteMat
        );
        trunk.position.set(tx, ty + 0.22, tz);
        treeGrp.add(trunk);

        const canopy = new THREE.Mesh(new THREE.DodecahedronGeometry(0.32, 1), foliageMat);
        canopy.position.set(tx, ty + 0.56, tz);
        canopy.castShadow = true;
        treeGrp.add(canopy);
      });
      parent.add(treeGrp);
      return treeGrp;
    }

    // =========================================================
    // WELDING SPARK PARTICLES (Phase 2)
    // =========================================================
    const sparkCount = 90;
    const sparkGeo = new THREE.BufferGeometry();
    const sparkPos = new Float32Array(sparkCount * 3);
    const sparkVel = [];
    for (let i = 0; i < sparkCount; i++) {
      sparkPos[i * 3] = 0;
      sparkPos[i * 3 + 1] = -10;
      sparkPos[i * 3 + 2] = 0;
      sparkVel.push({
        vx: (Math.random() - 0.5) * 3.5,
        vy: Math.random() * 2.8 + 0.5,
        vz: (Math.random() - 0.5) * 3.5,
        life: Math.random(),
      });
    }
    sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
    const sparkMat = new THREE.PointsMaterial({
      color: 0xfbbf24,
      size: 0.14,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const sparkPoints = new THREE.Points(sparkGeo, sparkMat);
    worldPivot.add(sparkPoints);

    // =========================================================
    // 1. BUILDING CONSTRUCTION (Corporate Glass Skyscraper + Lattice Crane)
    // =========================================================
    const buildingGroup = new THREE.Group();
    worldPivot.add(buildingGroup);

    // Phase 1: Deep Foundation + Rebar Cages
    const bFoundation = new THREE.Group();
    const bPlinth = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.45, 5.0), concreteMat);
    bPlinth.position.y = 0.225;
    bPlinth.receiveShadow = true;
    bPlinth.castShadow = true;
    bFoundation.add(bPlinth);

    for (let rx = -2.2; rx <= 2.2; rx += 2.2) {
      for (let rz = -1.7; rz <= 1.7; rz += 3.4) {
        const rebar = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.55, 0.34), rebarMat);
        rebar.position.set(rx, 0.52, rz);
        bFoundation.add(rebar);
      }
    }
    buildingGroup.add(bFoundation);

    // Phase 2 & 3: 7-Story Steel Skeleton + Emerald Glass + Warm LED Strips
    const bFloors = [];
    const bFloorCount = 7;
    const bFloorH = 0.88;
    for (let i = 0; i < bFloorCount; i++) {
      const fGrp = new THREE.Group();
      const y0 = 0.45 + i * bFloorH;

      const cols = [
        [-2.2, -1.7],
        [0, -1.7],
        [2.2, -1.7],
        [-2.2, 1.7],
        [0, 1.7],
        [2.2, 1.7],
      ];
      cols.forEach(([cx, cz]) => {
        const col = new THREE.Mesh(new THREE.BoxGeometry(0.22, bFloorH, 0.22), steelMat);
        col.position.set(cx, y0 + bFloorH / 2, cz);
        col.castShadow = true;
        fGrp.add(col);
      });

      const slab = new THREE.Mesh(new THREE.BoxGeometry(5.1, 0.12, 4.1), lightConcreteMat);
      slab.position.set(0, y0 + bFloorH - 0.06, 0);
      slab.castShadow = true;
      slab.receiveShadow = true;
      fGrp.add(slab);

      const glass = new THREE.Mesh(
        new THREE.BoxGeometry(4.78, bFloorH - 0.14, 3.78),
        emeraldGlassMat
      );
      glass.position.set(0, y0 + (bFloorH - 0.12) / 2, 0);
      fGrp.add(glass);

      const ledStrip = new THREE.Mesh(
        new THREE.BoxGeometry(4.4, 0.07, 3.4),
        warmLedMat
      );
      ledStrip.position.set(0, y0 + bFloorH - 0.16, 0);
      fGrp.add(ledStrip);

      buildingGroup.add(fGrp);
      bFloors.push({ group: fGrp, glass, ledStrip, yTop: y0 + bFloorH });
    }

    // Phase 4: Lattice Tower Crane & Landscaped Podium Trees
    const bTopGroup = new THREE.Group();
    const bTrees = addPodiumTrees(bTopGroup, [
      [-3.5, 0, 2.6],
      [-2.8, 0, 3.1],
      [3.5, 0, 2.5],
      [3.2, 0, -2.8],
    ]);

    const crown = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.55, 2.6), steelMat);
    crown.position.set(-0.4, 0.45 + bFloorCount * bFloorH + 0.28, 0);
    bTopGroup.add(crown);

    const craneMastPivot = new THREE.Group();
    craneMastPivot.position.set(1.5, 0.45 + bFloorCount * bFloorH, -0.5);
    // Lattice mast segments
    for (let m = 0; m < 4; m++) {
      const seg = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.68, 0.32), craneAmberMat);
      seg.position.y = 0.34 + m * 0.7;
      craneMastPivot.add(seg);
    }
    const jibGrp = new THREE.Group();
    jibGrp.position.y = 2.85;
    const jibBeam = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.18, 0.24), craneAmberMat);
    jibBeam.position.x = 1.1;
    jibGrp.add(jibBeam);
    const counterJib = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.44, 0.44), steelMat);
    counterJib.position.x = -1.1;
    jibGrp.add(counterJib);
    const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.35, 8), rebarMat);
    cable.position.set(2.6, -0.68, 0);
    jibGrp.add(cable);
    const liftedBeam = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.16, 0.18), steelMat);
    liftedBeam.position.set(2.6, -1.36, 0);
    jibGrp.add(liftedBeam);
    craneMastPivot.add(jibGrp);
    bTopGroup.add(craneMastPivot);
    buildingGroup.add(bTopGroup);

    // =========================================================
    // 2. INDUSTRIAL CONSTRUCTION (PEB Hub + Gantry Crane + Solar Roof)
    // =========================================================
    const industrialGroup = new THREE.Group();
    worldPivot.add(industrialGroup);

    const iSlab = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.38, 5.4), concreteMat);
    iSlab.position.y = 0.19;
    iSlab.receiveShadow = true;
    industrialGroup.add(iSlab);

    const iFrameGrp = new THREE.Group();
    for (let x = -3.2; x <= 3.2; x += 1.6) {
      [-2.2, 2.2].forEach((z) => {
        const col = new THREE.Mesh(new THREE.BoxGeometry(0.22, 3.1, 0.22), steelMat);
        col.position.set(x, 1.93, z);
        col.castShadow = true;
        iFrameGrp.add(col);
      });
      const rL = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.15, 2.45), steelMat);
      rL.position.set(x, 3.72, -1.1);
      rL.rotation.x = 0.26;
      iFrameGrp.add(rL);
      const rR = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.15, 2.45), steelMat);
      rR.position.set(x, 3.72, 1.1);
      rR.rotation.x = -0.26;
      iFrameGrp.add(rR);
    }
    // Overhead Gantry Crane Bridge
    const gantryBridge = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.24, 4.1), craneAmberMat);
    gantryBridge.position.set(0, 2.65, 0);
    iFrameGrp.add(gantryBridge);
    industrialGroup.add(iFrameGrp);

    const iEnvelopeGrp = new THREE.Group();
    const roofL = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.1, 2.55), steelMat);
    roofL.position.set(0, 3.82, -1.12);
    roofL.rotation.x = 0.26;
    iEnvelopeGrp.add(roofL);

    const roofR = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.1, 2.55), steelMat);
    roofR.position.set(0, 3.82, 1.12);
    roofR.rotation.x = -0.26;
    iEnvelopeGrp.add(roofR);

    // Solar Panels on Roof
    for (let sx = -2.4; sx <= 2.4; sx += 1.2) {
      const panel = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.05, 1.6), solarPanelMat);
      panel.position.set(sx, 3.92, 1.05);
      panel.rotation.x = -0.26;
      iEnvelopeGrp.add(panel);
    }

    // Loading Bays + Silos
    [-1.0, 1.0].forEach((zPos, idx) => {
      const silo = new THREE.Mesh(
        new THREE.CylinderGeometry(0.68, 0.68, 3.9 + idx * 0.45, 22),
        lightConcreteMat
      );
      silo.position.set(4.35, 1.95 + idx * 0.22, zPos);
      silo.castShadow = true;
      iEnvelopeGrp.add(silo);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.72, 0.5, 22), emeraldLedMat);
      cap.position.set(4.35, 4.15 + idx * 0.45, zPos);
      iEnvelopeGrp.add(cap);
    });
    industrialGroup.add(iEnvelopeGrp);

    // =========================================================
    // 3. RESIDENTIAL CONSTRUCTION (Biophilic Twin Towers + Infinity Deck)
    // =========================================================
    const residentialGroup = new THREE.Group();
    worldPivot.add(residentialGroup);

    const rPodium = new THREE.Mesh(new THREE.BoxGeometry(7.0, 0.55, 5.2), concreteMat);
    rPodium.position.y = 0.275;
    rPodium.receiveShadow = true;
    residentialGroup.add(rPodium);

    const rFloors = [];
    for (let i = 0; i < 6; i++) {
      const rf = new THREE.Group();
      const y = 0.55 + i * 0.86;
      const core = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.76, 3.2), lightConcreteMat);
      core.position.set(0, y + 0.38, 0);
      core.castShadow = true;
      rf.add(core);

      const balconySlab = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.1, 3.85), concreteMat);
      balconySlab.position.set(0, y + 0.05, 0);
      rf.add(balconySlab);

      const glassRail = new THREE.Mesh(new THREE.BoxGeometry(5.34, 0.28, 3.8), emeraldGlassMat);
      glassRail.position.set(0, y + 0.22, 0);
      rf.add(glassRail);

      const warmGlow = new THREE.Mesh(new THREE.BoxGeometry(4.84, 0.36, 3.24), warmLedMat);
      warmGlow.position.set(0, y + 0.42, 0);
      rf.add(warmGlow);

      residentialGroup.add(rf);
      rFloors.push({ group: rf, glassRail, warmGlow });
    }

    const rTopGrp = new THREE.Group();
    const infinityDeck = new THREE.Mesh(
      new THREE.BoxGeometry(3.8, 0.2, 2.5),
      emeraldGlassMat
    );
    infinityDeck.position.set(0, 0.55 + 6 * 0.86 + 0.1, 0);
    rTopGrp.add(infinityDeck);
    addPodiumTrees(rTopGrp, [
      [-2.9, 0.55, 2.0],
      [2.9, 0.55, 2.0],
      [-2.9, 0.55, -2.0],
      [2.9, 0.55, -2.0],
    ]);
    residentialGroup.add(rTopGrp);

    // =========================================================
    // 4. MACHINE FOUNDATION (Cutaway Vibration-Isolated Inertia Block)
    // =========================================================
    const machineGroup = new THREE.Group();
    worldPivot.add(machineGroup);

    const mPit = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.72, 5.2), concreteMat);
    mPit.position.y = 0.36;
    mPit.receiveShadow = true;
    machineGroup.add(mPit);

    const mInertiaGrp = new THREE.Group();
    const inertiaBlock = new THREE.Mesh(new THREE.BoxGeometry(4.8, 1.55, 3.5), lightConcreteMat);
    inertiaBlock.position.y = 1.5;
    inertiaBlock.castShadow = true;
    mInertiaGrp.add(inertiaBlock);

    // Elastomer Vibration Isolation Pads
    [
      [-1.85, -1.25],
      [0, -1.25],
      [1.85, -1.25],
      [-1.85, 1.25],
      [0, 1.25],
      [1.85, 1.25],
    ].forEach(([px, pz]) => {
      const pad = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.28, 0.56), emeraldLedMat);
      pad.position.set(px, 0.86, pz);
      mInertiaGrp.add(pad);
    });
    machineGroup.add(mInertiaGrp);

    const mAnchorGrp = new THREE.Group();
    const soleplate = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.16, 2.7), steelMat);
    soleplate.position.y = 2.36;
    mAnchorGrp.add(soleplate);
    for (let bx = -1.6; bx <= 1.6; bx += 0.8) {
      [-1.1, 1.1].forEach((bz) => {
        const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.52, 10), craneAmberMat);
        bolt.position.set(bx, 2.5, bz);
        mAnchorGrp.add(bolt);
      });
    }
    machineGroup.add(mAnchorGrp);

    const mMachineGrp = new THREE.Group();
    const turbineBody = new THREE.Mesh(new THREE.BoxGeometry(3.1, 1.5, 2.05), steelMat);
    turbineBody.position.y = 3.18;
    turbineBody.castShadow = true;
    mMachineGrp.add(turbineBody);
    const turbineStripe = new THREE.Mesh(new THREE.BoxGeometry(3.14, 0.18, 2.09), emeraldLedMat);
    turbineStripe.position.y = 3.65;
    mMachineGrp.add(turbineStripe);
    const flywheel = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.36, 24), craneAmberMat);
    flywheel.rotation.x = Math.PI / 2;
    flywheel.position.set(1.0, 3.2, 1.16);
    mMachineGrp.add(flywheel);
    machineGroup.add(mMachineGrp);

    // =========================================================
    // ANIMATION LOOP (60 FPS)
    // =========================================================
    let pointerX = 0;
    let pointerY = 0;
    let currentProgress = 0.22;
    let autoTimer = 0.25;
    let rafId = 0;

    const camLookTarget = new THREE.Vector3(0.8, 3.0, 0);
    const serviceGroups = {
      building: buildingGroup,
      industrial: industrialGroup,
      residential: residentialGroup,
      machine: machineGroup,
    };
    const serviceWeights = { building: 1, industrial: 0, residential: 0, machine: 0 };

    const onPointerMove = (e) => {
      pointerX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      pointerY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const {
        activeService: targetService,
        stageProgress: targetStage,
        autoPlay: isAuto,
        orbitEnabled: isOrbit,
        scrollProgress: scrollP,
      } = stateRef.current;

      controls.enabled = isOrbit;
      container.style.pointerEvents = isOrbit ? 'auto' : 'none';

      let desiredProgress = targetStage;
      if (isAuto) {
        autoTimer = (autoTimer + dt * 0.12) % 1.25;
        desiredProgress = Math.min(1, Math.max(0.2, autoTimer));
      }
      currentProgress += (desiredProgress - currentProgress) * Math.min(1, dt * 4);

      // Smooth morph between services
      Object.keys(serviceGroups).forEach((key) => {
        const targetW = key === targetService ? 1 : 0;
        serviceWeights[key] += (targetW - serviceWeights[key]) * Math.min(1, dt * 6);
        const w = serviceWeights[key];
        const grp = serviceGroups[key];
        grp.visible = w > 0.02;
        const s = 0.84 + 0.16 * w;
        grp.scale.set(s, s, s);
        grp.position.y = (1 - w) * -1.2;
      });

      // Active welding sparks during structural skeleton phase (0.28 - 0.62)
      const isWelding = currentProgress > 0.25 && currentProgress < 0.65;
      sparkPoints.visible = isWelding;
      if (isWelding) {
        const arr = sparkGeo.attributes.position.array;
        const weldY = 0.8 + ((currentProgress - 0.25) / 0.4) * 4.5;
        for (let i = 0; i < sparkCount; i++) {
          const v = sparkVel[i];
          v.life += dt * 1.9;
          if (v.life >= 1) {
            v.life = 0;
            arr[i * 3] = (Math.random() - 0.5) * 3.8;
            arr[i * 3 + 1] = weldY;
            arr[i * 3 + 2] = (Math.random() - 0.5) * 3.0;
          } else {
            arr[i * 3] += v.vx * dt;
            arr[i * 3 + 1] += (v.vy - v.life * 4.2) * dt;
            arr[i * 3 + 2] += v.vz * dt;
          }
        }
        sparkGeo.attributes.position.needsUpdate = true;
      }

      // 1. Building animation
      if (buildingGroup.visible) {
        bFloors.forEach((f, idx) => {
          const fStart = 0.2 + idx * 0.075;
          setGroupReveal(f.group, (currentProgress - fStart) / 0.14);
          const elevP = Math.max(0, Math.min(1, (currentProgress - 0.54) / 0.24));
          f.glass.visible = elevP > 0.05;
          f.glass.scale.y = Math.max(0.01, elevP);
          f.ledStrip.visible = elevP > 0.35;
        });
        setGroupReveal(bTopGroup, (currentProgress - 0.78) / 0.18);
        jibGrp.rotation.y += dt * 0.38;
      }

      // 2. Industrial animation
      if (industrialGroup.visible) {
        setGroupReveal(iFrameGrp, (currentProgress - 0.18) / 0.36);
        setGroupReveal(iEnvelopeGrp, (currentProgress - 0.52) / 0.36);
        gantryBridge.position.x = Math.sin(clock.elapsedTime * 0.8) * 2.1;
      }

      // 3. Residential animation
      if (residentialGroup.visible) {
        rFloors.forEach((f, idx) => {
          const fStart = 0.2 + idx * 0.09;
          setGroupReveal(f.group, (currentProgress - fStart) / 0.15);
          const elevP = Math.max(0, Math.min(1, (currentProgress - 0.55) / 0.25));
          f.glassRail.visible = elevP > 0.12;
          f.warmGlow.visible = elevP > 0.25;
        });
        setGroupReveal(rTopGrp, (currentProgress - 0.8) / 0.18);
      }

      // 4. Machine Foundation animation
      if (machineGroup.visible) {
        setGroupReveal(mInertiaGrp, (currentProgress - 0.16) / 0.34);
        setGroupReveal(mAnchorGrp, (currentProgress - 0.48) / 0.25);
        setGroupReveal(mMachineGrp, (currentProgress - 0.72) / 0.25);
        flywheel.rotation.y += dt * 2.0;
      }

      // Responsive Camera Framing & Orbit
      const isDesktop = container.clientWidth >= 1024;
      const targetPivotX = isDesktop ? 2.5 : 0;
      worldPivot.position.x += (targetPivotX - worldPivot.position.x) * Math.min(1, dt * 4);

      if (isOrbit) {
        controls.target.set(targetPivotX, 2.4, 0);
        controls.update();
      } else {
        const camCfg = SERVICE_CAMERA_TARGETS[targetService] || SERVICE_CAMERA_TARGETS.building;
        const desiredCamX = camCfg.pos[0] + pointerX * 0.9;
        const desiredCamY = camCfg.pos[1] - pointerY * 0.65 + scrollP * 1.4;
        const desiredCamZ = camCfg.pos[2];
        camera.position.x += (desiredCamX - camera.position.x) * Math.min(1, dt * 2.8);
        camera.position.y += (desiredCamY - camera.position.y) * Math.min(1, dt * 2.8);
        camera.position.z += (desiredCamZ - camera.position.z) * Math.min(1, dt * 2.8);

        camLookTarget.x += ((isDesktop ? camCfg.look[0] : 0) - camLookTarget.x) * Math.min(1, dt * 3);
        camLookTarget.y += (camCfg.look[1] - camLookTarget.y) * Math.min(1, dt * 3);
        camera.lookAt(camLookTarget);

        worldPivot.rotation.y += (-0.32 + scrollP * 0.45 - worldPivot.rotation.y) * Math.min(1, dt * 2.5);
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      controls.dispose();
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 h-full w-full overflow-hidden"
    />
  );
}
