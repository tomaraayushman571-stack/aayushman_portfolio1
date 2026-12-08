import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// Pre-allocated scratch helpers to guarantee zero GC allocations inside the render loop
const _dummy = new THREE.Object3D();
const _targetCamPos = new THREE.Vector3();
const _lookTarget = new THREE.Vector3();
const _targetGroupPos = new THREE.Vector3();

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

interface ThreeScrollCanvasProps {
  onReady?: () => void;
}

export default function ThreeScrollCanvas({ onReady }: ThreeScrollCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;

  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareWebGL();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      onReadyRef.current?.();
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x07080b, 1);

    const canvas = renderer.domElement;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    container.innerHTML = '';
    container.appendChild(canvas);

    // Scene & horizon-matched exponential fog
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x07080b);
    scene.fog = new THREE.FogExp2(0x07080b, 0.048);

    // Camera
    const camera = new THREE.PerspectiveCamera(
      42,
      window.innerWidth / window.innerHeight,
      0.1,
      120
    );
    camera.position.set(0, 0.25, 8.2);

    // Studio IBL reflections via RoomEnvironment on every device
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // 3-Point Studio Lighting (Warm key + Cool Hemisphere fill + Electric Cobalt rim)
    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x0b0e17, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.2);
    keyLight.position.set(6, 7, 6);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 25;
      const d = 5;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x3b82f6, 2.4);
    rimLight.position.set(-7, -3, -5);
    scene.add(rimLight);

    const accentPoint = new THREE.PointLight(0x60a5fa, 3.2, 14, 2);
    accentPoint.position.set(0, 0, 1.8);
    scene.add(accentPoint);

    // Shared PBR Materials with deliberate roughness separation (>= 0.25)
    const brushedTitaniumMat = new THREE.MeshPhysicalMaterial({
      color: 0xcbd5e1,
      metalness: 0.94,
      roughness: 0.18,
      anisotropy: 0.75,
      anisotropyRotation: Math.PI * 0.25,
      clearcoat: 0.35,
      clearcoatRoughness: 0.2,
    });

    const matteCharcoalMat = new THREE.MeshStandardMaterial({
      color: 0x161922,
      metalness: 0.32,
      roughness: 0.68,
    });

    const warmChampagneMat = new THREE.MeshPhysicalMaterial({
      color: 0xd6c3a3,
      metalness: 0.9,
      roughness: 0.22,
      clearcoat: 0.25,
    });

    const cobaltCoreMat = new THREE.MeshStandardMaterial({
      color: 0x1d4ed8,
      emissive: 0x2563eb,
      emissiveIntensity: 1.45,
      metalness: 0.4,
      roughness: 0.28,
    });

    const wireframeCageMat = new THREE.MeshBasicMaterial({
      color: 0x60a5fa,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });

    const geometriesToDispose: THREE.BufferGeometry[] = [];
    const materialsToDispose: THREE.Material[] = [
      brushedTitaniumMat,
      matteCharcoalMat,
      warmChampagneMat,
      cobaltCoreMat,
      wireframeCageMat,
    ];

    // =========================================================================
    // COMPOSITE 9-PART PROCEDURAL SCULPTURE: Orbital Neural Monolith
    // =========================================================================
    const sculptureRoot = new THREE.Group();
    scene.add(sculptureRoot);

    // Part 1: Inner Faceted Optical Core
    const coreGeo = new THREE.IcosahedronGeometry(0.68, 1);
    geometriesToDispose.push(coreGeo);
    const coreMesh = new THREE.Mesh(coreGeo, cobaltCoreMat);
    sculptureRoot.add(coreMesh);

    // Part 2: Outer Obsidian Faceted Shell with Wireframe Lattice
    const shellGeo = new THREE.OctahedronGeometry(1.06, 0);
    geometriesToDispose.push(shellGeo);
    const shellMesh = new THREE.Mesh(shellGeo, matteCharcoalMat);
    shellMesh.castShadow = !isSoftwareGl;
    shellMesh.receiveShadow = !isSoftwareGl;
    sculptureRoot.add(shellMesh);

    const cageGeo = new THREE.IcosahedronGeometry(1.22, 1);
    geometriesToDispose.push(cageGeo);
    const cageMesh = new THREE.Mesh(cageGeo, wireframeCageMat);
    sculptureRoot.add(cageMesh);

    // Part 3: Beveled Hexagonal Architectural Chassis (ExtrudeGeometry)
    const hexShape = new THREE.Shape();
    const hexRadius = 1.52;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const hx = Math.cos(a) * hexRadius;
      const hy = Math.sin(a) * hexRadius;
      if (i === 0) hexShape.moveTo(hx, hy);
      else hexShape.lineTo(hx, hy);
    }
    hexShape.closePath();

    const holePath = new THREE.Path();
    const innerRadius = 1.28;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const hx = Math.cos(a) * innerRadius;
      const hy = Math.sin(a) * innerRadius;
      if (i === 0) holePath.moveTo(hx, hy);
      else holePath.lineTo(hx, hy);
    }
    holePath.closePath();
    hexShape.holes.push(holePath);

    const hexChassisGeo = new THREE.ExtrudeGeometry(hexShape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.03,
      bevelSegments: 3,
    });
    hexChassisGeo.center();
    geometriesToDispose.push(hexChassisGeo);

    const hexChassisGroup = new THREE.Group();
    const hexChassisMesh = new THREE.Mesh(hexChassisGeo, matteCharcoalMat);
    hexChassisGroup.add(hexChassisMesh);
    sculptureRoot.add(hexChassisGroup);

    // Part 4: Equatorial Brushed Titanium Gyro Ring + 4 Machined Gimbal Brackets
    const innerRingGroup = new THREE.Group();
    const innerTorusGeo = new THREE.TorusGeometry(1.88, 0.048, 20, 96);
    geometriesToDispose.push(innerTorusGeo);
    const innerTorusMesh = new THREE.Mesh(innerTorusGeo, brushedTitaniumMat);
    innerRingGroup.add(innerTorusMesh);

    const bracketGeo = new THREE.BoxGeometry(0.18, 0.14, 0.22);
    geometriesToDispose.push(bracketGeo);
    for (let i = 0; i < 4; i++) {
      const angle = (i / 4) * Math.PI * 2;
      const bracket = new THREE.Mesh(bracketGeo, warmChampagneMat);
      bracket.position.set(Math.cos(angle) * 1.88, Math.sin(angle) * 1.88, 0);
      bracket.rotation.z = angle;
      innerRingGroup.add(bracket);
    }
    sculptureRoot.add(innerRingGroup);

    // Part 5: Outer Meridian Anodized Ring with Titanium Rim Strip
    const outerRingGroup = new THREE.Group();
    const outerTorusGeo = new THREE.TorusGeometry(2.38, 0.065, 18, 112);
    geometriesToDispose.push(outerTorusGeo);
    const outerTorusMesh = new THREE.Mesh(outerTorusGeo, matteCharcoalMat);
    outerRingGroup.add(outerTorusMesh);

    const outerTrimGeo = new THREE.TorusGeometry(2.45, 0.018, 12, 112);
    geometriesToDispose.push(outerTrimGeo);
    const outerTrimMesh = new THREE.Mesh(outerTrimGeo, brushedTitaniumMat);
    outerRingGroup.add(outerTrimMesh);
    outerRingGroup.rotation.x = Math.PI * 0.34;
    outerRingGroup.rotation.y = Math.PI * 0.18;
    sculptureRoot.add(outerRingGroup);

    // Part 6 & 7: Twin Architectural Conduit Arcs (TubeGeometry along CatmullRomCurve3)
    const conduitGroup = new THREE.Group();
    for (let side = -1; side <= 1; side += 2) {
      const curvePts: THREE.Vector3[] = [];
      for (let step = 0; step <= 12; step++) {
        const t = (step / 12) * Math.PI * 1.35 - Math.PI * 0.675;
        const r = 2.72;
        curvePts.push(
          new THREE.Vector3(
            Math.cos(t) * r * side,
            Math.sin(t) * r * 0.85,
            Math.sin(t * 2) * 0.55 * side
          )
        );
      }
      const curve = new THREE.CatmullRomCurve3(curvePts);
      const tubeGeo = new THREE.TubeGeometry(curve, 48, 0.022, 10, false);
      geometriesToDispose.push(tubeGeo);
      const tubeMesh = new THREE.Mesh(tubeGeo, warmChampagneMat);
      conduitGroup.add(tubeMesh);
    }
    sculptureRoot.add(conduitGroup);

    // Part 8: Orbiting Compute Satellites (InstancedMesh, 42 precision prisms)
    const SATELLITE_COUNT = 42;
    const satGeo = new THREE.OctahedronGeometry(0.085, 0);
    geometriesToDispose.push(satGeo);
    const satMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.82,
      roughness: 0.25,
    });
    materialsToDispose.push(satMat);

    const satellitesMesh = new THREE.InstancedMesh(satGeo, satMat, SATELLITE_COUNT);
    satellitesMesh.frustumCulled = false;

    const satData: Array<{
      radius: number;
      speed: number;
      phase: number;
      inclination: number;
      scale: number;
    }> = [];
    const palette = [
      new THREE.Color(0x60a5fa),
      new THREE.Color(0xcbd5e1),
      new THREE.Color(0xd6c3a3),
      new THREE.Color(0x3b82f6),
    ];

    for (let i = 0; i < SATELLITE_COUNT; i++) {
      const radius = 2.25 + (i % 5) * 0.34 + ((i * 17) % 10) * 0.04;
      const speed = 0.18 + (i % 7) * 0.045;
      const phase = (i / SATELLITE_COUNT) * Math.PI * 2;
      const inclination = ((i % 9) - 4) * 0.22;
      const scale = 0.72 + ((i * 13) % 10) * 0.065;
      satData.push({ radius, speed, phase, inclination, scale });

      satellitesMesh.setColorAt(i, palette[i % palette.length]);
    }
    if (satellitesMesh.instanceColor) {
      satellitesMesh.instanceColor.needsUpdate = true;
    }
    sculptureRoot.add(satellitesMesh);

    // Part 9: Deep Spatial Architectural Coordinate Field (InstancedMesh, 180 micro-nodes)
    const FIELD_COUNT = 180;
    const fieldGeo = new THREE.BoxGeometry(0.04, 0.04, 0.04);
    geometriesToDispose.push(fieldGeo);
    const fieldMat = new THREE.MeshBasicMaterial({
      color: 0x94a3b8,
      transparent: true,
      opacity: 0.45,
    });
    materialsToDispose.push(fieldMat);

    const fieldMesh = new THREE.InstancedMesh(fieldGeo, fieldMat, FIELD_COUNT);
    fieldMesh.frustumCulled = false;

    const tempColor = new THREE.Color();
    for (let i = 0; i < FIELD_COUNT; i++) {
      // Deterministic golden-angle spatial distribution for zero flickering
      const phi = Math.acos(1 - (2 * (i + 0.5)) / FIELD_COUNT);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const dist = 6.5 + (i % 11) * 1.35;

      _dummy.position.set(
        Math.sin(phi) * Math.cos(theta) * dist,
        Math.cos(phi) * dist * 0.75,
        Math.sin(phi) * Math.sin(theta) * dist - 4
      );
      const s = 0.65 + (i % 5) * 0.22;
      _dummy.scale.set(s, s, s);
      _dummy.rotation.set(i * 0.3, i * 0.5, 0);
      _dummy.updateMatrix();
      fieldMesh.setMatrixAt(i, _dummy.matrix);

      tempColor.setHex(i % 4 === 0 ? 0x3b82f6 : 0x64748b);
      fieldMesh.setColorAt(i, tempColor);
    }
    fieldMesh.instanceMatrix.needsUpdate = true;
    if (fieldMesh.instanceColor) {
      fieldMesh.instanceColor.needsUpdate = true;
    }
    scene.add(fieldMesh);

    // Pre-warm shaders once on hardware GPUs
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Reactive input refs (scroll & pointer) without causing React re-renders
    let targetScrollProgress = 0;
    let smoothScrollProgress = 0;
    let pointerX = 0;
    let pointerY = 0;
    let smoothPointerX = 0;
    let smoothPointerY = 0;
    let isContextLost = false;
    let disposed = false;
    let frameId = 0;

    const updateScrollTarget = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      targetScrollProgress = THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      pointerY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onResize = () => {
      if (disposed) return;
      const width = window.innerWidth;
      const height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      updateScrollTarget();
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      isContextLost = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
    };

    const onContextRestored = () => {
      isContextLost = false;
      if (!prefersReducedMotion && !disposed) {
        tick();
      }
    };

    window.addEventListener('scroll', updateScrollTarget, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    updateScrollTarget();

    // Pacing helper for software WebGL (never use plain setTimeout after render)
    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed || isContextLost) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 6);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 6);
    }

    const clock = new THREE.Clock();

    function updateScene(elapsed: number, delta: number) {
      const isMobile = window.innerWidth < 900;
      const dampLambda = 4.2;

      smoothScrollProgress = THREE.MathUtils.damp(
        smoothScrollProgress,
        targetScrollProgress,
        dampLambda,
        delta
      );
      smoothPointerX = THREE.MathUtils.damp(smoothPointerX, pointerX, 3.5, delta);
      smoothPointerY = THREE.MathUtils.damp(smoothPointerY, pointerY, 3.5, delta);

      const p = smoothScrollProgress;

      // Scroll-driven lateral choreography so the 3D sculpture frames editorial sections gracefully
      // Hero (0): right side | About (0.25): left side | Projects (0.52): dramatic center-right exploded | Skills (0.78): left | Contact (1.0): serene center
      const lateralDesktop =
        Math.cos(p * Math.PI * 2.5) * 2.35 * (1 - THREE.MathUtils.smoothstep(p, 0.85, 1.0));
      const targetX = isMobile ? 0 : lateralDesktop;
      const targetY = Math.sin(p * Math.PI * 2) * 0.45 - (isMobile ? 0.4 : 0);
      const targetZ = -0.6 - Math.sin(p * Math.PI) * 1.15;

      _targetGroupPos.set(targetX, targetY, targetZ);
      sculptureRoot.position.lerp(_targetGroupPos, 1 - Math.exp(-5 * delta));

      // Architectural exploded expansion peak during Projects showcase (p around 0.45 - 0.72)
      const explodeFactor = Math.sin(THREE.MathUtils.clamp((p - 0.25) / 0.55, 0, 1) * Math.PI);

      // Sculpture rotations combining time + scroll momentum + gentle pointer tilt
      sculptureRoot.rotation.y = elapsed * 0.16 + p * Math.PI * 2.6 + smoothPointerX * 0.35;
      sculptureRoot.rotation.x = Math.sin(elapsed * 0.22) * 0.12 + p * 0.65 - smoothPointerY * 0.22;

      // Sub-component counter-rotations & architectural separation
      coreMesh.rotation.y = -elapsed * 0.42 - p * 3.0;
      coreMesh.rotation.z = elapsed * 0.25;
      const coreScale = 1 + explodeFactor * 0.14;
      coreMesh.scale.setScalar(coreScale);

      shellMesh.rotation.x = elapsed * 0.22 + p * 1.8;
      shellMesh.rotation.y = elapsed * 0.18;
      shellMesh.scale.setScalar(1 + explodeFactor * 0.22);

      cageMesh.rotation.y = -elapsed * 0.14;
      cageMesh.scale.setScalar(1 + explodeFactor * 0.34);

      hexChassisGroup.rotation.z = elapsed * 0.18 + p * Math.PI;
      hexChassisGroup.rotation.x = Math.PI * 0.25 + explodeFactor * 0.55;
      hexChassisGroup.position.z = explodeFactor * 0.48;

      innerRingGroup.rotation.x = elapsed * 0.24 + p * 2.2;
      innerRingGroup.rotation.y = Math.sin(elapsed * 0.3) * 0.4;
      innerRingGroup.scale.setScalar(1 + explodeFactor * 0.18);

      outerRingGroup.rotation.y = -elapsed * 0.18 - p * 1.9;
      outerRingGroup.rotation.z = elapsed * 0.11;
      outerRingGroup.scale.setScalar(1 + explodeFactor * 0.28);

      conduitGroup.rotation.y = elapsed * 0.12 + p * 1.5;
      conduitGroup.scale.setScalar(1 + explodeFactor * 0.32);

      // Update InstancedMesh orbiting compute satellites
      for (let i = 0; i < SATELLITE_COUNT; i++) {
        const s = satData[i];
        const angle = s.phase + elapsed * s.speed + p * 3.8;
        const r = s.radius * (1 + explodeFactor * 0.38);

        _dummy.position.set(
          Math.cos(angle) * r,
          Math.sin(angle * 1.2 + s.phase) * r * Math.sin(s.inclination + 0.35),
          Math.sin(angle) * r * Math.cos(s.inclination)
        );
        _dummy.rotation.set(angle * 0.8, angle * 1.1, s.phase);
        _dummy.scale.setScalar(s.scale);
        _dummy.updateMatrix();
        satellitesMesh.setMatrixAt(i, _dummy.matrix);
      }
      satellitesMesh.instanceMatrix.needsUpdate = true;

      // Subtle spatial starfield drift tied to scroll
      fieldMesh.rotation.y = elapsed * 0.02 + p * 0.65;
      fieldMesh.rotation.x = p * 0.25;

      // Camera smooth orbital glide
      const camZ = isMobile ? 9.6 - p * 0.8 : 8.2 - Math.sin(p * Math.PI) * 0.85;
      _targetCamPos.set(
        smoothPointerX * 0.45,
        0.25 - p * 0.6 + smoothPointerY * 0.3,
        camZ
      );
      camera.position.lerp(_targetCamPos, 1 - Math.exp(-4 * delta));
      _lookTarget.set(0, -p * 0.25, -0.5);
      camera.lookAt(_lookTarget);
    }

    function tick() {
      if (disposed || isContextLost) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      updateScene(elapsed, delta);
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    // Initial render
    updateScene(0, 0.016);
    renderer.render(scene, camera);
    onReadyRef.current?.();

    if (!prefersReducedMotion) {
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('scroll', updateScrollTarget);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);

      geometriesToDispose.forEach((g) => g.dispose());
      materialsToDispose.forEach((m) => m.dispose());
      envTarget.dispose();
      renderer.dispose();
      container.innerHTML = '';
    };
  }, []);

  if (webglUnavailable) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none bg-[#07080B]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 72% 38%, rgba(59, 130, 246, 0.16), transparent 48%), radial-gradient(circle at 22% 78%, rgba(214, 195, 163, 0.09), transparent 44%)',
        }}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#07080B]"
    >
      <div ref={mountRef} className="w-full h-full" />
      {/* Subtle vertical vignette gradient so foreground typography always maintains WCAG AA contrast */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(7, 8, 11, 0.14) 0%, rgba(7, 8, 11, 0.68) 100%)',
        }}
      />
    </div>
  );
}
