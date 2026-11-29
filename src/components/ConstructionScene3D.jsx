import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function easeOutCubic(t) {
  return 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3);
}

function setGroupScaleReveal(group, amount) {
  const clamped = Math.max(0.001, Math.min(1, amount));
  group.visible = amount > 0.01;
  group.scale.set(1, easeOutCubic(clamped), 1);
}

export default function ConstructionScene3D({
  activeService = 'building',
  stageProgress = 1.0,
  autoPlay = true,
  scrollProgress = 0,
}) {
  const containerRef = useRef(null);
  const stateRef = useRef({
    activeService,
    stageProgress,
    autoPlay,
    scrollProgress,
  });

  useEffect(() => {
    stateRef.current = { activeService, stageProgress, autoPlay, scrollProgress };
  }, [activeService, stageProgress, autoPlay, scrollProgress]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xf8fafc, 0.022);

    const camera = new THREE.PerspectiveCamera(
      40,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      100
    );
    camera.position.set(11.5, 8.5, 13.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    // Architectural Lighting
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xcbd5e1, 1.15);
    hemiLight.position.set(0, 20, 0);
    scene.add(hemiLight);

    const dirLight = new THREE.DirectionalLight(0xfffbeb, 1.45);
    dirLight.position.set(12, 20, 10);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    dirLight.shadow.camera.near = 2;
    dirLight.shadow.camera.far = 45;
    const d = 10;
    dirLight.shadow.camera.left = -d;
    dirLight.shadow.camera.right = d;
    dirLight.shadow.camera.top = d;
    dirLight.shadow.camera.bottom = -d;
    scene.add(dirLight);

    const rimLight = new THREE.DirectionalLight(0x009e38, 0.45);
    rimLight.position.set(-10, 8, -10);
    scene.add(rimLight);

    // Shared Materials
    const concreteMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.75,
      metalness: 0.08,
    });
    const darkConcreteMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.8,
      metalness: 0.12,
    });
    const steelMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.4,
      metalness: 0.72,
    });
    const brandGreenMat = new THREE.MeshStandardMaterial({
      color: 0x009e38,
      roughness: 0.35,
      metalness: 0.25,
    });
    const forestGreenMat = new THREE.MeshStandardMaterial({
      color: 0x083d19,
      roughness: 0.55,
      metalness: 0.2,
    });
    const amberMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      roughness: 0.3,
      metalness: 0.4,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.18,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x10b981,
      roughness: 0.12,
      metalness: 0.1,
      transmission: 0.45,
      transparent: true,
      opacity: 0.58,
    });
    const warmWindowMat = new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.45,
      roughness: 0.2,
      transparent: true,
      opacity: 0.85,
    });
    const cutSoilMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      roughness: 0.9,
      metalness: 0.05,
    });

    // Root Pivot
    const worldPivot = new THREE.Group();
    scene.add(worldPivot);

    // Architectural Blueprint Ground Grid
    const gridHelper = new THREE.GridHelper(28, 28, 0x009e38, 0xcbd5e1);
    gridHelper.position.y = -0.02;
    gridHelper.material.transparent = true;
    gridHelper.material.opacity = 0.42;
    worldPivot.add(gridHelper);

    const groundPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(28, 28),
      new THREE.ShadowMaterial({ opacity: 0.12 })
    );
    groundPlane.rotation.x = -Math.PI / 2;
    groundPlane.receiveShadow = true;
    worldPivot.add(groundPlane);

    // =========================================================
    // 1. BUILDING CONSTRUCTION (High-Rise Commercial + Crane)
    // =========================================================
    const buildingGroup = new THREE.Group();
    worldPivot.add(buildingGroup);

    const bFoundation = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.45, 4.6), darkConcreteMat);
    bFoundation.position.y = 0.225;
    bFoundation.castShadow = true;
    bFoundation.receiveShadow = true;
    buildingGroup.add(bFoundation);

    const bFloors = [];
    const floorCount = 6;
    const floorHeight = 0.95;
    for (let i = 0; i < floorCount; i++) {
      const floorGroup = new THREE.Group();
      const baseY = 0.45 + i * floorHeight;

      // 6 RCC Columns
      const colPositions = [
        [-2.2, -1.7],
        [0, -1.7],
        [2.2, -1.7],
        [-2.2, 1.7],
        [0, 1.7],
        [2.2, 1.7],
      ];
      colPositions.forEach(([cx, cz]) => {
        const col = new THREE.Mesh(
          new THREE.BoxGeometry(0.26, floorHeight, 0.26),
          concreteMat
        );
        col.position.set(cx, baseY + floorHeight / 2, cz);
        col.castShadow = true;
        floorGroup.add(col);
      });

      // Floor Slab
      const slab = new THREE.Mesh(new THREE.BoxGeometry(5.0, 0.14, 4.0), concreteMat);
      slab.position.set(0, baseY + floorHeight - 0.07, 0);
      slab.castShadow = true;
      slab.receiveShadow = true;
      floorGroup.add(slab);

      // Glass Curtain Wall (Elevation stage)
      const curtain = new THREE.Mesh(
        new THREE.BoxGeometry(4.65, floorHeight - 0.16, 3.65),
        glassMat
      );
      curtain.position.set(0, baseY + (floorHeight - 0.14) / 2, 0);
      floorGroup.add(curtain);

      // Green Mullion Band
      const band = new THREE.Mesh(new THREE.BoxGeometry(5.04, 0.06, 4.04), brandGreenMat);
      band.position.set(0, baseY + floorHeight - 0.03, 0);
      floorGroup.add(band);

      buildingGroup.add(floorGroup);
      bFloors.push({ group: floorGroup, curtain, band });
    }

    // Rooftop Penthouse & Tower Crane
    const bRoofGroup = new THREE.Group();
    const penthouse = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.65, 2.2), forestGreenMat);
    penthouse.position.set(-0.6, 0.45 + floorCount * floorHeight + 0.32, 0);
    penthouse.castShadow = true;
    bRoofGroup.add(penthouse);

    // Tower Crane
    const cranePivot = new THREE.Group();
    cranePivot.position.set(1.5, 0.45 + floorCount * floorHeight, -0.6);
    const mast = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.8, 0.28), amberMat);
    mast.position.y = 1.4;
    cranePivot.add(mast);

    const jibGroup = new THREE.Group();
    jibGroup.position.y = 2.65;
    const jib = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.18, 0.22), amberMat);
    jib.position.x = 1.1;
    jibGroup.add(jib);

    const counterWeight = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.42, 0.42), steelMat);
    counterWeight.position.x = -1.0;
    jibGroup.add(counterWeight);

    const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.3, 8), steelMat);
    cable.position.set(2.5, -0.65, 0);
    jibGroup.add(cable);

    const hookBlock = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.24), brandGreenMat);
    hookBlock.position.set(2.5, -1.3, 0);
    jibGroup.add(hookBlock);

    cranePivot.add(jibGroup);
    bRoofGroup.add(cranePivot);
    buildingGroup.add(bRoofGroup);

    // =========================================================
    // 2. INDUSTRIAL CONSTRUCTION (PEB Steel Truss + Silos)
    // =========================================================
    const industrialGroup = new THREE.Group();
    worldPivot.add(industrialGroup);

    const iSlab = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.35, 5.2), darkConcreteMat);
    iSlab.position.y = 0.175;
    iSlab.receiveShadow = true;
    industrialGroup.add(iSlab);

    const iFrameGroup = new THREE.Group();
    for (let x = -3.0; x <= 3.0; x += 1.5) {
      [-2.1, 2.1].forEach((z) => {
        const col = new THREE.Mesh(new THREE.BoxGeometry(0.22, 3.0, 0.22), steelMat);
        col.position.set(x, 1.85, z);
        col.castShadow = true;
        iFrameGroup.add(col);
      });
      // Pitched Roof Truss
      const leftRafter = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 2.35), steelMat);
      leftRafter.position.set(x, 3.65, -1.05);
      leftRafter.rotation.x = 0.3;
      iFrameGroup.add(leftRafter);

      const rightRafter = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 2.35), steelMat);
      rightRafter.position.set(x, 3.65, 1.05);
      rightRafter.rotation.x = -0.3;
      iFrameGroup.add(rightRafter);
    }
    // Crane Girder Rails
    [-1.85, 1.85].forEach((z) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.18, 0.16), amberMat);
      rail.position.set(0, 2.6, z);
      iFrameGroup.add(rail);
    });
    industrialGroup.add(iFrameGroup);

    const iCladdingGroup = new THREE.Group();
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(6.2, 2.9, 0.12), concreteMat);
    backWall.position.set(0, 1.8, -2.15);
    iCladdingGroup.add(backWall);

    const leftRoof = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.1, 2.4), forestGreenMat);
    leftRoof.position.set(0, 3.74, -1.08);
    leftRoof.rotation.x = 0.3;
    iCladdingGroup.add(leftRoof);

    const rightRoof = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.1, 2.4), forestGreenMat);
    rightRoof.position.set(0, 3.74, 1.08);
    rightRoof.rotation.x = -0.3;
    iCladdingGroup.add(rightRoof);

    // Industrial Silos
    [-0.9, 0.9].forEach((zPos, idx) => {
      const silo = new THREE.Mesh(
        new THREE.CylinderGeometry(0.68, 0.68, 3.8 + idx * 0.5, 20),
        concreteMat
      );
      silo.position.set(4.1, 1.9 + idx * 0.25, zPos);
      silo.castShadow = true;
      iCladdingGroup.add(silo);

      const siloCap = new THREE.Mesh(
        new THREE.ConeGeometry(0.72, 0.55, 20),
        brandGreenMat
      );
      siloCap.position.set(4.1, 4.05 + idx * 0.5, zPos);
      iCladdingGroup.add(siloCap);
    });
    industrialGroup.add(iCladdingGroup);

    // =========================================================
    // 3. RESIDENTIAL CONSTRUCTION (Twin Wings + Balconies)
    // =========================================================
    const residentialGroup = new THREE.Group();
    worldPivot.add(residentialGroup);

    const rPodium = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.5, 4.8), forestGreenMat);
    rPodium.position.y = 0.25;
    rPodium.receiveShadow = true;
    residentialGroup.add(rPodium);

    const rFloors = [];
    for (let i = 0; i < 5; i++) {
      const rFloor = new THREE.Group();
      const y = 0.5 + i * 0.92;

      const mainBlock = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.82, 3.2), concreteMat);
      mainBlock.position.set(0, y + 0.41, 0);
      mainBlock.castShadow = true;
      rFloor.add(mainBlock);

      // Cantilevered Balconies
      const balcony = new THREE.Mesh(new THREE.BoxGeometry(5.1, 0.12, 3.7), darkConcreteMat);
      balcony.position.set(0, y + 0.06, 0);
      rFloor.add(balcony);

      const glassRail = new THREE.Mesh(new THREE.BoxGeometry(5.05, 0.28, 3.65), glassMat);
      glassRail.position.set(0, y + 0.24, 0);
      rFloor.add(glassRail);

      // Warm Interior Windows
      const winBand = new THREE.Mesh(new THREE.BoxGeometry(4.64, 0.42, 3.24), warmWindowMat);
      winBand.position.set(0, y + 0.48, 0);
      rFloor.add(winBand);

      residentialGroup.add(rFloor);
      rFloors.push({ group: rFloor, winBand, glassRail });
    }

    const rRoof = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.25, 2.6), brandGreenMat);
    rRoof.position.y = 0.5 + 5 * 0.92 + 0.125;
    residentialGroup.add(rRoof);

    // =========================================================
    // 4. MACHINE FOUNDATION (Cutaway Vibration-Damped Block)
    // =========================================================
    const machineGroup = new THREE.Group();
    worldPivot.add(machineGroup);

    // Cutaway Sub-soil / PCC Bed
    const mPit = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.7, 5.0), cutSoilMat);
    mPit.position.y = 0.35;
    mPit.receiveShadow = true;
    machineGroup.add(mPit);

    // Deep Reinforced Inertia Block
    const mBlockGroup = new THREE.Group();
    const inertiaBlock = new THREE.Mesh(new THREE.BoxGeometry(4.6, 1.5, 3.4), darkConcreteMat);
    inertiaBlock.position.y = 1.45;
    inertiaBlock.castShadow = true;
    mBlockGroup.add(inertiaBlock);

    // Vibration-Isolation Elastomer Pads
    const padCoords = [
      [-1.8, -1.2],
      [0, -1.2],
      [1.8, -1.2],
      [-1.8, 1.2],
      [0, 1.2],
      [1.8, 1.2],
    ];
    padCoords.forEach(([px, pz]) => {
      const pad = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.26, 0.55), brandGreenMat);
      pad.position.set(px, 0.83, pz);
      mBlockGroup.add(pad);
    });
    machineGroup.add(mBlockGroup);

    // Anchor Bolts & Soleplates
    const mAnchorsGroup = new THREE.Group();
    const soleplate = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.16, 2.6), steelMat);
    soleplate.position.y = 2.28;
    mAnchorsGroup.add(soleplate);

    for (let bx = -1.6; bx <= 1.6; bx += 0.8) {
      [-1.05, 1.05].forEach((bz) => {
        const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.48, 10), amberMat);
        bolt.position.set(bx, 2.42, bz);
        mAnchorsGroup.add(bolt);
      });
    }
    machineGroup.add(mAnchorsGroup);

    // Heavy Industrial Machinery Mount on Top
    const mMachineBody = new THREE.Group();
    const housing = new THREE.Mesh(new THREE.BoxGeometry(3.0, 1.45, 2.0), steelMat);
    housing.position.y = 3.08;
    housing.castShadow = true;
    mMachineBody.add(housing);

    const accentTrim = new THREE.Mesh(new THREE.BoxGeometry(3.06, 0.22, 2.06), brandGreenMat);
    accentTrim.position.y = 3.55;
    mMachineBody.add(accentTrim);

    const flywheel = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 0.35, 24), amberMat);
    flywheel.rotation.x = Math.PI / 2;
    flywheel.position.set(0.95, 3.1, 1.12);
    mMachineBody.add(flywheel);

    machineGroup.add(mMachineBody);

    // =========================================================
    // ANIMATION & INTERACTION LOOP (60 FPS)
    // =========================================================
    let pointerX = 0;
    let pointerY = 0;
    let currentProgress = 0.2;
    let autoTimer = 0;
    let rafId = 0;

    const serviceGroups = {
      building: buildingGroup,
      industrial: industrialGroup,
      residential: residentialGroup,
      machine: machineGroup,
    };

    const serviceWeights = {
      building: 1,
      industrial: 0,
      residential: 0,
      machine: 0,
    };

    const handlePointerMove = (e) => {
      pointerX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      pointerY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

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
      const { activeService: targetService, stageProgress: targetStage, autoPlay: isAuto, scrollProgress: scrollP } =
        stateRef.current;

      // Self-constructing cycle when autoPlay is enabled
      let desiredProgress = targetStage;
      if (isAuto) {
        autoTimer = (autoTimer + dt * 0.14) % 1.25;
        desiredProgress = Math.min(1, Math.max(0.22, autoTimer));
      }
      currentProgress += (desiredProgress - currentProgress) * Math.min(1, dt * 4.2);

      // Smooth morph between the 4 services
      Object.keys(serviceGroups).forEach((key) => {
        const targetW = key === targetService ? 1 : 0;
        serviceWeights[key] += (targetW - serviceWeights[key]) * Math.min(1, dt * 6);
        const w = serviceWeights[key];
        const grp = serviceGroups[key];
        grp.visible = w > 0.02;
        const s = 0.82 + 0.18 * w;
        grp.scale.set(s, s, s);
        grp.position.y = (1 - w) * -1.4;
      });

      // Floor-by-floor self-construction for Building
      if (buildingGroup.visible) {
        bFloors.forEach((f, idx) => {
          const floorStart = 0.22 + idx * 0.085;
          const localP = Math.max(0, Math.min(1, (currentProgress - floorStart) / 0.14));
          setGroupScaleReveal(f.group, localP);
          const elevP = Math.max(0, Math.min(1, (currentProgress - 0.58) / 0.24));
          f.curtain.visible = elevP > 0.05;
          f.curtain.scale.y = Math.max(0.01, elevP);
          f.band.visible = elevP > 0.2;
        });
        const roofP = Math.max(0, Math.min(1, (currentProgress - 0.8) / 0.18));
        setGroupScaleReveal(bRoofGroup, roofP);
        jibGroup.rotation.y += dt * 0.35;
      }

      // Industrial stage reveal
      if (industrialGroup.visible) {
        setGroupScaleReveal(iFrameGroup, Math.min(1, (currentProgress - 0.18) / 0.38));
        setGroupScaleReveal(iCladdingGroup, Math.min(1, Math.max(0, (currentProgress - 0.52) / 0.38)));
      }

      // Residential floor-by-floor reveal
      if (residentialGroup.visible) {
        rFloors.forEach((f, idx) => {
          const floorStart = 0.2 + idx * 0.1;
          const localP = Math.max(0, Math.min(1, (currentProgress - floorStart) / 0.16));
          setGroupScaleReveal(f.group, localP);
          const elevP = Math.max(0, Math.min(1, (currentProgress - 0.55) / 0.25));
          f.winBand.visible = elevP > 0.1;
          f.glassRail.visible = elevP > 0.2;
        });
        setGroupScaleReveal(rRoof, Math.min(1, Math.max(0, (currentProgress - 0.82) / 0.16)));
      }

      // Machine Foundation cutaway reveal
      if (machineGroup.visible) {
        setGroupScaleReveal(mBlockGroup, Math.min(1, (currentProgress - 0.15) / 0.35));
        setGroupScaleReveal(mAnchorsGroup, Math.min(1, Math.max(0, (currentProgress - 0.48) / 0.25)));
        setGroupScaleReveal(mMachineBody, Math.min(1, Math.max(0, (currentProgress - 0.72) / 0.25)));
        flywheel.rotation.y += dt * 1.8;
      }

      // Responsive camera framing (shift model right on wide desktop)
      const isDesktop = container.clientWidth >= 1024;
      const targetPivotX = isDesktop ? 2.6 : 0;
      worldPivot.position.x += (targetPivotX - worldPivot.position.x) * Math.min(1, dt * 4);

      const targetRotY = -0.42 + pointerX * 0.18 + scrollP * 0.55;
      const targetCamY = 7.6 - pointerY * 0.85 + scrollP * 1.5;
      worldPivot.rotation.y += (targetRotY - worldPivot.rotation.y) * Math.min(1, dt * 3);
      camera.position.y += (targetCamY - camera.position.y) * Math.min(1, dt * 3);
      camera.lookAt(isDesktop ? 1.2 : 0, 2.3, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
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
      className="pointer-events-none fixed inset-0 z-0 h-full w-full overflow-hidden"
    />
  );
}
