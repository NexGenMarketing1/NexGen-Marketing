import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export function FullPage3DBackground() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = (() => {
      const probe = document.createElement('canvas').getContext('webgl2');
      if (!probe) return true;
      const ext = probe.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
      const gpu = String(probe.getParameter(param));
      probe.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    const width = window.innerWidth || 1440;
    const height = window.innerHeight || 900;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x040817);
    scene.fog = new THREE.FogExp2(0x040817, 0.048);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 12);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    // 3-Point Cool/Warm Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0x7dd3fc, 0x040817, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xf8fafc, 1.8);
    keyLight.position.set(6, 7, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 2.4);
    rimLight.position.set(-7, -3, -5);
    scene.add(rimLight);

    const geometriesToDispose: THREE.BufferGeometry[] = [];
    const materialsToDispose: THREE.Material[] = [];

    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // 1. Hero Focal 3D Orbital Core (positioned in upper-right backdrop)
    const coreGroup = new THREE.Group();
    coreGroup.position.set(3.8, 0.9, -2.5);
    worldGroup.add(coreGroup);

    const coreGeo = new THREE.IcosahedronGeometry(1.45, 1);
    geometriesToDispose.push(coreGeo);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b1636,
      metalness: 0.9,
      roughness: 0.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.14,
    });
    materialsToDispose.push(coreMat);
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreGroup.add(coreMesh);

    const cageGeo = new THREE.IcosahedronGeometry(1.72, 1);
    geometriesToDispose.push(cageGeo);
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.2,
    });
    materialsToDispose.push(cageMat);
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    coreGroup.add(cageMesh);

    const ringGeo1 = new THREE.TorusGeometry(2.65, 0.036, 18, 96);
    geometriesToDispose.push(ringGeo1);
    const ringMat1 = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.45,
      metalness: 0.85,
      roughness: 0.16,
    });
    materialsToDispose.push(ringMat1);
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.set(Math.PI * 0.36, Math.PI * 0.18, 0);
    coreGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(3.25, 0.022, 16, 96);
    geometriesToDispose.push(ringGeo2);
    const ringMat2 = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      metalness: 0.88,
      roughness: 0.25,
    });
    materialsToDispose.push(ringMat2);
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.set(-Math.PI * 0.28, Math.PI * 0.3, 0.2);
    coreGroup.add(ring2);

    // 2. Ambient Floating 3D Geometric Polyhedra across the full viewport depth
    const crystalCount = 26;
    const crystalGeo = new THREE.OctahedronGeometry(0.28, 0);
    geometriesToDispose.push(crystalGeo);
    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: 0x1e3a8a,
      emissive: 0x0284c7,
      emissiveIntensity: 0.28,
      metalness: 0.82,
      roughness: 0.22,
      clearcoat: 0.9,
    });
    materialsToDispose.push(crystalMat);

    const crystalInstanced = new THREE.InstancedMesh(crystalGeo, crystalMat, crystalCount);
    const crystalBasePos: { x: number; y: number; z: number; speed: number; scale: number; phase: number }[] = [];
    const dummy = new THREE.Object3D();

    for (let i = 0; i < crystalCount; i++) {
      const x = ((i % 7) - 3) * 3.1 + Math.sin(i * 1.9) * 1.4;
      const y = (Math.floor(i / 7) - 1.5) * 3.6 + Math.cos(i * 2.3) * 1.2;
      const z = -2.5 - (i % 5) * 1.8;
      const scale = 0.55 + (i % 4) * 0.35;
      crystalBasePos.push({ x, y, z, speed: 0.35 + (i % 5) * 0.12, scale, phase: i * 0.9 });

      dummy.position.set(x, y, z);
      dummy.rotation.set(i * 0.5, i * 0.8, 0);
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      crystalInstanced.setMatrixAt(i, dummy.matrix);
    }
    crystalInstanced.instanceMatrix.needsUpdate = true;
    crystalInstanced.computeBoundingSphere();
    crystalInstanced.frustumCulled = false;
    worldGroup.add(crystalInstanced);

    // 3. Instanced Deep-Field Orbital Particles
    const particleCount = 140;
    const particleGeo = new THREE.SphereGeometry(0.036, 8, 8);
    geometriesToDispose.push(particleGeo);
    const particleMat = new THREE.MeshBasicMaterial({
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.65,
    });
    materialsToDispose.push(particleMat);

    const particleInstanced = new THREE.InstancedMesh(particleGeo, particleMat, particleCount);
    const particleMeta: { radius: number; angle: number; y: number; speed: number }[] = [];

    for (let i = 0; i < particleCount; i++) {
      const radius = 3.5 + (i % 14) * 0.95;
      const angle = (i / particleCount) * Math.PI * 2 * 3;
      const y = ((i % 21) - 10) * 0.85;
      const speed = 0.05 + (i % 6) * 0.015;
      particleMeta.push({ radius, angle, y, speed });

      dummy.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius - 3);
      dummy.scale.setScalar(0.6 + (i % 3) * 0.35);
      dummy.updateMatrix();
      particleInstanced.setMatrixAt(i, dummy.matrix);
    }
    particleInstanced.instanceMatrix.needsUpdate = true;
    particleInstanced.computeBoundingSphere();
    particleInstanced.frustumCulled = false;
    worldGroup.add(particleInstanced);

    // 4. Subtle Perspective Floor Grid in 3D Depth
    const gridHelper = new THREE.GridHelper(36, 36, 0x0ea5e9, 0x0f172a);
    gridHelper.position.set(0, -5.2, -4);
    if (Array.isArray(gridHelper.material)) {
      gridHelper.material.forEach((m) => {
        m.transparent = true;
        m.opacity = 0.25;
        materialsToDispose.push(m);
      });
    } else {
      gridHelper.material.transparent = true;
      gridHelper.material.opacity = 0.25;
      materialsToDispose.push(gridHelper.material);
    }
    geometriesToDispose.push(gridHelper.geometry);
    worldGroup.add(gridHelper);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let targetPointerX = 0;
    let targetPointerY = 0;
    let scrollFactor = 0;

    const handlePointerMove = (e: PointerEvent) => {
      targetPointerX = (e.clientX / (window.innerWidth || 1) - 0.5) * 2;
      targetPointerY = (e.clientY / (window.innerHeight || 1) - 0.5) * 2;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollFactor = window.scrollY / maxScroll;
    };

    const handleResize = () => {
      const w = window.innerWidth || 1440;
      const h = window.innerHeight || 900;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    handleScroll();

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        coreMesh.rotation.y += delta * 0.28;
        coreMesh.rotation.x += delta * 0.12;
        cageMesh.rotation.y -= delta * 0.18;
        ring1.rotation.z += delta * 0.22;
        ring2.rotation.z -= delta * 0.15;

        // Smooth camera parallax from pointer + scroll depth
        camera.position.x = THREE.MathUtils.damp(camera.position.x, targetPointerX * 0.9, 3.2, delta);
        camera.position.y = THREE.MathUtils.damp(
          camera.position.y,
          -targetPointerY * 0.6 - scrollFactor * 2.2,
          3.2,
          delta
        );
        camera.lookAt(0, -scrollFactor * 1.4, -2);

        coreGroup.position.y = THREE.MathUtils.damp(
          coreGroup.position.y,
          0.9 - scrollFactor * 3.8,
          3.5,
          delta
        );

        for (let i = 0; i < crystalCount; i++) {
          const item = crystalBasePos[i];
          dummy.position.set(
            item.x,
            item.y + Math.sin(elapsed * item.speed + item.phase) * 0.35,
            item.z
          );
          dummy.rotation.set(
            elapsed * 0.25 * item.speed + item.phase,
            elapsed * 0.32 * item.speed,
            0
          );
          dummy.scale.setScalar(item.scale);
          dummy.updateMatrix();
          crystalInstanced.setMatrixAt(i, dummy.matrix);
        }
        crystalInstanced.instanceMatrix.needsUpdate = true;

        for (let i = 0; i < particleCount; i++) {
          const p = particleMeta[i];
          const a = p.angle + elapsed * p.speed;
          dummy.position.set(Math.cos(a) * p.radius, p.y, Math.sin(a) * p.radius - 3);
          dummy.rotation.set(0, 0, 0);
          dummy.scale.setScalar(0.6 + (i % 3) * 0.3);
          dummy.updateMatrix();
          particleInstanced.setMatrixAt(i, dummy.matrix);
        }
        particleInstanced.instanceMatrix.needsUpdate = true;
      }

      renderer.render(scene, camera);

      if (!prefersReducedMotion) {
        if (isSoftwareGl) afterDraw(tick);
        else frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);

      geometriesToDispose.forEach((g) => g.dispose());
      materialsToDispose.forEach((m) => m.dispose());
      envTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    />
  );
}
