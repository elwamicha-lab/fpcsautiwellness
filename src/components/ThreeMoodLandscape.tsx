import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RotateCcw } from 'lucide-react';
import { Language, ThemeChoice, TrackerEntry } from '../types/app';
import { APP_THEMES } from '../config/theme';
import {
  createContactShadowTexture,
  createWarmStudioRenderer,
  detectSoftwareGl,
  disposeSceneResources,
  populateRoomEnvironment,
  scheduleAfterDraw,
} from '../utils/threeHelpers';

interface ThreeMoodLandscapeProps {
  language: Language;
  theme: ThemeChoice;
  entries: TrackerEntry[];
}

const _camGoal = new THREE.Vector3();
const _lookGoal = new THREE.Vector3();

export const ThreeMoodLandscape: React.FC<ThreeMoodLandscapeProps> = ({
  language,
  theme,
  entries,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const recentEntries = entries.slice(-30);
  const [selectedDate, setSelectedDate] = useState<string | null>(
    recentEntries.length > 0 ? recentEntries[recentEntries.length - 1].date : null
  );
  const [webglFailed, setWebglFailed] = useState(false);

  const selectedDateRef = useRef<string | null>(selectedDate);
  const focusDateRef = useRef<string | null>(null);
  const resetCamRef = useRef(false);
  selectedDateRef.current = selectedDate;

  const isSw = language === 'sw';

  useEffect(() => {
    if (recentEntries.length > 0 && (!selectedDate || !recentEntries.some((e) => e.date === selectedDate))) {
      setSelectedDate(recentEntries[recentEntries.length - 1].date);
    }
  }, [entries.length]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container || recentEntries.length === 0) return;

    const isSoftwareGl = detectSoftwareGl();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = createWarmStudioRenderer(container, isSoftwareGl);
    } catch {
      setWebglFailed(true);
      return;
    }

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const palette = APP_THEMES[theme];
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#FBF6F1');
    scene.fog = new THREE.FogExp2('#FBF6F1', 0.038);

    const envTexture = populateRoomEnvironment(renderer, scene);

    const width = Math.max(container.clientWidth, 260);
    const height = Math.max(container.clientHeight, 220);
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 50);
    const defaultPos = new THREE.Vector3(0, 4.4, 7.6);
    const defaultTarget = new THREE.Vector3(0, 0.75, 0);
    camera.position.copy(defaultPos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(defaultTarget);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 3.5;
    controls.maxDistance = 12;
    controls.minPolarAngle = 0.3;
    controls.maxPolarAngle = Math.PI * 0.45;
    controls.update();

    let userDragging = false;
    const onControlStart = () => {
      userDragging = true;
      focusDateRef.current = null;
      resetCamRef.current = false;
    };
    const onControlEnd = () => {
      userDragging = false;
    };
    controls.addEventListener('start', onControlStart);
    controls.addEventListener('end', onControlEnd);

    const hemi = new THREE.HemisphereLight('#FFF8F0', '#7E6A75', 0.88);
    scene.add(hemi);

    const key = new THREE.DirectionalLight('#FFF0DF', 1.4);
    key.position.set(5, 8, 5);
    if (!isSoftwareGl) {
      key.castShadow = true;
      key.shadow.mapSize.set(1024, 1024);
      key.shadow.camera.left = -7;
      key.shadow.camera.right = 7;
      key.shadow.camera.top = 7;
      key.shadow.camera.bottom = -7;
      key.shadow.bias = -0.0005;
      key.shadow.normalBias = 0.02;
    }
    scene.add(key);

    const contactTex = createContactShadowTexture();

    // Grounded sanctuary slab
    const ground = new THREE.Mesh(
      new THREE.CylinderGeometry(6.8, 7.0, 0.12, 48),
      new THREE.MeshStandardMaterial({
        color: '#F4EAE4',
        roughness: 0.9,
        metalness: 0.02,
      })
    );
    ground.position.y = -0.06;
    ground.receiveShadow = !isSoftwareGl;
    scene.add(ground);

    // Curved ribbon path connecting the logged days
    const count = recentEntries.length;
    const curvePoints: THREE.Vector3[] = [];
    for (let i = 0; i < count; i++) {
      const t = count === 1 ? 0.5 : i / (count - 1);
      const x = (t - 0.5) * 8.4;
      const z = Math.sin(t * Math.PI * 1.4 - Math.PI * 0.35) * 1.45;
      curvePoints.push(new THREE.Vector3(x, 0.04, z));
    }

    if (curvePoints.length >= 2) {
      const pathCurve = new THREE.CatmullRomCurve3(curvePoints);
      const ribbon = new THREE.Mesh(
        new THREE.TubeGeometry(pathCurve, 64, 0.045, 10, false),
        new THREE.MeshStandardMaterial({
          color: palette.secondary,
          roughness: 0.55,
          metalness: 0.15,
        })
      );
      scene.add(ribbon);
    }

    interface PillarNode {
      entry: TrackerEntry;
      pos: THREE.Vector3;
      column: THREE.Mesh;
      pearl: THREE.Mesh;
      ring: THREE.Mesh;
    }

    const pillars: PillarNode[] = [];
    const clickableProxies: THREE.Object3D[] = [];
    const proxyGeo = new THREE.CylinderGeometry(0.32, 0.32, 2.4, 10);
    const proxyMat = new THREE.MeshBasicMaterial({ visible: false });

    recentEntries.forEach((entry, idx) => {
      const pt = curvePoints[idx];
      const group = new THREE.Group();
      group.position.set(pt.x, 0, pt.z);

      const shadow = new THREE.Mesh(
        new THREE.PlaneGeometry(0.55, 0.55),
        new THREE.MeshBasicMaterial({
          map: contactTex,
          transparent: true,
          depthWrite: false,
          opacity: 0.42,
        })
      );
      shadow.rotation.x = -Math.PI / 2;
      shadow.position.y = 0.02;
      group.add(shadow);

      // Height encodes Mood (1-5)
      const colHeight = 0.35 + (entry.mood / 5) * 1.55;
      const painRatio = entry.pain / 10;

      const colGeo = new THREE.CylinderGeometry(0.11, 0.14, colHeight, 20);
      const colMat = new THREE.MeshStandardMaterial({
        color: entry.mood >= 4 ? palette.secondary : entry.mood >= 3 ? '#C28B7D' : palette.primary,
        roughness: 0.48,
        metalness: 0.08,
      });
      const column = new THREE.Mesh(colGeo, colMat);
      column.position.y = colHeight / 2 + 0.02;
      column.castShadow = !isSoftwareGl;
      column.receiveShadow = !isSoftwareGl;
      group.add(column);

      // Base pain/bleeding ring
      const bleedingColor =
        entry.bleeding === 'heavy'
          ? '#B3261E'
          : entry.bleeding === 'moderate'
          ? '#A4513F'
          : entry.bleeding === 'light' || entry.bleeding === 'spotting'
          ? '#D6A49B'
          : '#8FA89A';
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.18 + painRatio * 0.06, 0.026, 10, 28),
        new THREE.MeshStandardMaterial({
          color: bleedingColor,
          roughness: 0.32,
          metalness: 0.55,
        })
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.06;
      group.add(ring);

      // Top energy mineral orb
      const pearl = new THREE.Mesh(
        new THREE.SphereGeometry(0.12 + (entry.energy / 5) * 0.04, 18, 18),
        new THREE.MeshPhysicalMaterial({
          color: '#FFF4E8',
          emissive: palette.primary,
          emissiveIntensity: 0.12,
          roughness: 0.18,
          metalness: 0.1,
          clearcoat: 0.9,
        })
      );
      pearl.position.y = colHeight + 0.18;
      group.add(pearl);

      const proxy = new THREE.Mesh(proxyGeo, proxyMat);
      proxy.position.y = 1.1;
      proxy.layers.set(1);
      proxy.userData.entryDate = entry.date;
      group.add(proxy);
      clickableProxies.push(proxy);

      scene.add(group);
      pillars.push({ entry, pos: pt, column, pearl, ring });
    });

    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;

    const handleDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };
    const handleUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 8) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableProxies, false);
      if (hits.length > 0) {
        const hitDate = hits[0].object.userData.entryDate as string;
        setSelectedDate(hitDate);
        focusDateRef.current = hitDate;
      }
    };

    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.addEventListener('pointerdown', handleDown);
    renderer.domElement.addEventListener('pointerup', handleUp);

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 260);
      const h = Math.max(container.clientHeight, 220);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    const resizeObs = new ResizeObserver(handleResize);
    resizeObs.observe(container);

    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.08);
      lastTime = now;

      if (resetCamRef.current && !userDragging) {
        camera.position.x = THREE.MathUtils.damp(camera.position.x, defaultPos.x, 4.5, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, defaultPos.y, 4.5, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, defaultPos.z, 4.5, dt);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, defaultTarget.x, 4.5, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, defaultTarget.y, 4.5, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, defaultTarget.z, 4.5, dt);
        if (camera.position.distanceTo(defaultPos) < 0.06) resetCamRef.current = false;
      } else if (focusDateRef.current && !userDragging) {
        const targetNode = pillars.find((p) => p.entry.date === focusDateRef.current);
        if (targetNode) {
          _camGoal.set(targetNode.pos.x * 0.85, 3.2, targetNode.pos.z + 4.4);
          _lookGoal.set(targetNode.pos.x, 0.9, targetNode.pos.z);
          camera.position.x = THREE.MathUtils.damp(camera.position.x, _camGoal.x, 4.2, dt);
          camera.position.y = THREE.MathUtils.damp(camera.position.y, _camGoal.y, 4.2, dt);
          camera.position.z = THREE.MathUtils.damp(camera.position.z, _camGoal.z, 4.2, dt);
          controls.target.x = THREE.MathUtils.damp(controls.target.x, _lookGoal.x, 4.5, dt);
          controls.target.y = THREE.MathUtils.damp(controls.target.y, _lookGoal.y, 4.5, dt);
          controls.target.z = THREE.MathUtils.damp(controls.target.z, _lookGoal.z, 4.5, dt);
          if (camera.position.distanceTo(_camGoal) < 0.08) focusDateRef.current = null;
        }
      }

      pillars.forEach((p) => {
        const isSel = selectedDateRef.current === p.entry.date;
        const pMat = p.pearl.material as THREE.MeshPhysicalMaterial;
        pMat.emissiveIntensity = THREE.MathUtils.damp(
          pMat.emissiveIntensity,
          isSel ? 0.65 : 0.12,
          6,
          dt
        );
        const targetScale = isSel ? 1.32 : 1.0;
        const nextScale = THREE.MathUtils.damp(p.pearl.scale.x, targetScale, 7, dt);
        p.pearl.scale.setScalar(nextScale);
      });

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        scheduleAfterDraw(renderer, tick, (id) => {
          frameId = id;
        });
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    if (!isSoftwareGl) renderer.compile(scene, camera);
    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObs.disconnect();
      controls.dispose();
      renderer.domElement.removeEventListener('pointerdown', handleDown);
      renderer.domElement.removeEventListener('pointerup', handleUp);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      envTexture.dispose();
      contactTex.dispose();
      disposeSceneResources(scene);
      renderer.dispose();
    };
  }, [entries, theme]);

  if (webglFailed) {
    return null;
  }

  const activeEntry =
    recentEntries.find((e) => e.date === selectedDate) ??
    recentEntries[recentEntries.length - 1];

  return (
    <div className="space-y-3">
      <div
        className="relative h-64 sm:h-72 rounded-2xl border overflow-hidden"
        style={{
          backgroundColor: '#FBF6F1',
          borderColor: 'var(--theme-border)',
        }}
      >
        <div ref={mountRef} className="w-full h-full" />

        <div className="absolute top-2.5 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
          <span
            className="pointer-events-auto text-xs font-semibold px-3 py-1 rounded-full border text-[#3A2A33]"
            style={{
              backgroundColor: 'rgba(253, 248, 244, 0.94)',
              borderColor: 'var(--theme-border)',
            }}
          >
            {isSw
              ? 'Buruta kuzungusha · Gusa nguzo ya siku kuona maelezo'
              : 'Drag to orbit · Tap any day pillar to inspect'}
          </span>
          <button
            type="button"
            onClick={() => {
              resetCamRef.current = true;
              focusDateRef.current = null;
            }}
            aria-label={isSw ? 'Weka kamera upya' : 'Reset 3D view'}
            className="pointer-events-auto min-w-[38px] min-h-[38px] rounded-full border flex items-center justify-center text-[#3A2A33]"
            style={{
              backgroundColor: 'rgba(253, 248, 244, 0.94)',
              borderColor: 'var(--theme-border)',
            }}
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {activeEntry && (
        <div
          className="rounded-2xl border bg-[#FBF6F1] p-4 flex flex-wrap items-center justify-between gap-3 text-sm"
          style={{ borderColor: 'var(--theme-border)' }}
        >
          <div>
            <p className="font-semibold text-base text-[#3A2A33] tabular-nums">
              {activeEntry.date}
            </p>
            <p className="text-[#5C4752]">
              {isSw ? 'Chagua nguzo nyingine kwenye mandhari ya 3D kuchunguza siku zote.' : 'Tap another pillar in the 3D trail to compare days.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-[#3A2A33] tabular-nums">
            <span>
              {isSw ? 'Hisia' : 'Mood'}: <strong>{activeEntry.mood}/5</strong>
            </span>
            <span>
              {isSw ? 'Maumivu' : 'Pain'}: <strong>{activeEntry.pain}/10</strong>
            </span>
            <span>
              {isSw ? 'Nguvu' : 'Energy'}: <strong>{activeEntry.energy}/5</strong>
            </span>
            <span>
              {isSw ? 'Usingizi' : 'Sleep'}: <strong>{activeEntry.sleepHours}h</strong>
            </span>
            <span>
              {isSw ? 'Damu' : 'Bleeding'}: <strong>{activeEntry.bleeding}</strong>
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
