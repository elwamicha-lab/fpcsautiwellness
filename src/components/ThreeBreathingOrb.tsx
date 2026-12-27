import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { Language } from '../types/app';
import { LOSS_MOOD_PALETTE } from '../config/theme';
import {
  createContactShadowTexture,
  createWarmStudioRenderer,
  detectSoftwareGl,
  disposeSceneResources,
  populateRoomEnvironment,
  prefersReducedMotion,
  scheduleAfterDraw,
} from '../utils/threeHelpers';
import { BreathingCircle } from './Illustrations';

interface ThreeBreathingOrbProps {
  language: Language;
  muted?: boolean;
}

const _moteVec = new THREE.Vector3();
const _moteDummy = new THREE.Object3D();

export const ThreeBreathingOrb: React.FC<ThreeBreathingOrbProps> = ({
  language,
  muted = false,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [pace, setPace] = useState<'gentle' | 'deep'>('gentle');
  const [phase, setPhase] = useState<'in' | 'hold' | 'out'>('in');
  const [webglFailed, setWebglFailed] = useState(false);

  const activeRef = useRef(active);
  const paceRef = useRef(pace);
  activeRef.current = active;
  paceRef.current = pace;

  const isSw = language === 'sw';

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const reduceMotion = prefersReducedMotion();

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

    const bgHex = muted ? '#F5F2F8' : '#FDF8F4';
    const primaryHex = muted ? LOSS_MOOD_PALETTE.primary : '#6B2D5C';
    const secondaryHex = muted ? LOSS_MOOD_PALETTE.sage : '#8FA89A';
    const accentHex = muted ? LOSS_MOOD_PALETTE.lavenderGrey : '#A4513F';

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(bgHex);
    scene.fog = new THREE.FogExp2(bgHex, 0.05);

    const envTexture = populateRoomEnvironment(renderer, scene);

    const width = Math.max(container.clientWidth, 160);
    const height = Math.max(container.clientHeight, 160);
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 30);
    camera.position.set(0, 1.85, 3.85);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 0.72, 0);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minPolarAngle = 0.55;
    controls.maxPolarAngle = Math.PI * 0.46;
    controls.update();

    const hemi = new THREE.HemisphereLight('#FFF9F2', '#7E6B76', 0.9);
    scene.add(hemi);

    const key = new THREE.DirectionalLight('#FFEEDB', 1.4);
    key.position.set(3, 5, 4);
    scene.add(key);

    const rim = new THREE.DirectionalLight('#D9CCE4', 0.6);
    rim.position.set(-4, 3, -3);
    scene.add(rim);

    const contactTex = createContactShadowTexture();
    const shadowDisc = new THREE.Mesh(
      new THREE.PlaneGeometry(2.2, 2.2),
      new THREE.MeshBasicMaterial({
        map: contactTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.4,
      })
    );
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.y = 0.02;
    scene.add(shadowDisc);

    // Sculpted ceramic dish pedestal grounded at y=0
    const dishPts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.75, 0),
      new THREE.Vector2(0.95, 0.15),
      new THREE.Vector2(0.82, 0.18),
      new THREE.Vector2(0, 0.08),
    ];
    const dish = new THREE.Mesh(
      new THREE.LatheGeometry(dishPts, 40),
      new THREE.MeshStandardMaterial({
        color: muted ? '#DCD5E6' : '#EED6CF',
        roughness: 0.72,
        metalness: 0.04,
      })
    );
    scene.add(dish);

    // Multi-ring breathing gimbal sculpture + inner pearl
    const orbGroup = new THREE.Group();
    orbGroup.position.set(0, 0.85, 0);

    const pearl = new THREE.Mesh(
      new THREE.SphereGeometry(0.36, 32, 32),
      new THREE.MeshPhysicalMaterial({
        color: muted ? '#ECE6F2' : '#FFF3E9',
        emissive: primaryHex,
        emissiveIntensity: 0.2,
        roughness: 0.15,
        metalness: 0.05,
        clearcoat: 1.0,
      })
    );
    orbGroup.add(pearl);

    const ringMat1 = new THREE.MeshStandardMaterial({
      color: primaryHex,
      roughness: 0.28,
      metalness: 0.65,
    });
    const ringMat2 = new THREE.MeshStandardMaterial({
      color: secondaryHex,
      roughness: 0.36,
      metalness: 0.45,
    });
    const ringMat3 = new THREE.MeshStandardMaterial({
      color: accentHex,
      roughness: 0.3,
      metalness: 0.58,
    });

    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.032, 16, 60), ringMat1);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.024, 16, 60), ringMat2);
    const ring3 = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.018, 16, 60), ringMat3);
    ring1.rotation.x = Math.PI * 0.35;
    ring2.rotation.y = Math.PI * 0.4;
    ring3.rotation.x = -Math.PI * 0.28;
    orbGroup.add(ring1, ring2, ring3);

    scene.add(orbGroup);

    // 18 floating gentle motes around the breathing rings
    const moteCount = 18;
    const motes = new THREE.InstancedMesh(
      new THREE.SphereGeometry(0.026, 8, 8),
      new THREE.MeshStandardMaterial({
        color: '#FFF6EB',
        emissive: secondaryHex,
        emissiveIntensity: 0.4,
        roughness: 0.3,
      }),
      moteCount
    );
    motes.frustumCulled = false;
    scene.add(motes);

    let downX = 0;
    let downY = 0;
    const handleDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };
    const handleUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downX, e.clientY - downY) < 6) {
        setActive((prev) => !prev);
      }
    };
    renderer.domElement.style.cursor = 'pointer';
    renderer.domElement.addEventListener('pointerdown', handleDown);
    renderer.domElement.addEventListener('pointerup', handleUp);

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 160);
      const h = Math.max(container.clientHeight, 160);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    const resizeObs = new ResizeObserver(handleResize);
    resizeObs.observe(container);

    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let elapsed = 0;
    let reportedPhase: 'in' | 'hold' | 'out' = 'in';

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.08);
      lastTime = now;
      if (!reduceMotion) elapsed += dt;

      const cycleDuration = paceRef.current === 'deep' ? 14 : 10.5;
      let breath = 0.2;

      if (activeRef.current) {
        const cycle = (elapsed % cycleDuration) / cycleDuration;
        let nextPhase: 'in' | 'hold' | 'out' = 'in';
        if (cycle < 0.36) {
          nextPhase = 'in';
          breath = THREE.MathUtils.smoothstep(cycle / 0.36, 0, 1);
        } else if (cycle < 0.6) {
          nextPhase = 'hold';
          breath = 1.0;
        } else {
          nextPhase = 'out';
          breath = 1.0 - THREE.MathUtils.smoothstep((cycle - 0.6) / 0.4, 0, 1);
        }
        if (nextPhase !== reportedPhase) {
          reportedPhase = nextPhase;
          setPhase(nextPhase);
        }
      } else {
        breath = 0.22 + Math.sin(elapsed * 0.8) * 0.05;
      }

      const targetScale = 0.84 + breath * 0.42;
      pearl.scale.setScalar(THREE.MathUtils.damp(pearl.scale.x, targetScale, 5, dt));
      orbGroup.position.y = 0.78 + breath * 0.16;

      const ringScale = 0.92 + breath * 0.26;
      ring1.scale.setScalar(THREE.MathUtils.damp(ring1.scale.x, ringScale, 4.5, dt));
      ring2.scale.setScalar(THREE.MathUtils.damp(ring2.scale.x, ringScale, 4.2, dt));
      ring3.scale.setScalar(THREE.MathUtils.damp(ring3.scale.x, ringScale, 3.8, dt));

      if (!reduceMotion) {
        const spin = activeRef.current ? 0.52 : 0.2;
        ring1.rotation.y += dt * spin;
        ring2.rotation.z -= dt * spin * 0.85;
        ring3.rotation.y += dt * spin * 0.65;
      }

      for (let i = 0; i < moteCount; i++) {
        const a = (i / moteCount) * Math.PI * 2 + elapsed * 0.3;
        const rad = 0.65 + breath * 0.52 + (i % 3) * 0.12;
        const py = 0.55 + Math.sin(elapsed * 0.9 + i) * 0.28 + breath * 0.2;
        _moteVec.set(Math.cos(a) * rad, py, Math.sin(a) * rad);
        _moteDummy.position.copy(_moteVec);
        _moteDummy.scale.setScalar(activeRef.current ? 1.0 : 0.65);
        _moteDummy.updateMatrix();
        motes.setMatrixAt(i, _moteDummy.matrix);
      }
      motes.instanceMatrix.needsUpdate = true;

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
  }, [muted]);

  if (webglFailed) {
    return <BreathingCircle language={language} muted={muted} />;
  }

  const phaseText = !active
    ? isSw
      ? 'Pumzi ya utulivu (Bofya tufe au kitufe kuanza)'
      : 'Calm breath (Tap the 3D sculpture or button below)'
    : phase === 'in'
    ? isSw
      ? 'Vuta pumzi polepole...'
      : 'Breathe in slowly...'
    : phase === 'hold'
    ? isSw
      ? 'Tulia kidogo...'
      : 'Hold softly...'
    : isSw
    ? 'Toa pumzi polepole...'
    : 'Breathe out slowly...';

  return (
    <div
      className="rounded-3xl border p-5 flex flex-col sm:flex-row items-center justify-between gap-5"
      style={{
        backgroundColor: muted ? '#F5F2F8' : 'var(--theme-surface-elevated)',
        borderColor: muted ? LOSS_MOOD_PALETTE.border : 'var(--theme-border)',
        boxShadow: 'var(--theme-shadow)',
      }}
    >
      <div className="space-y-3 min-w-0 flex-1">
        <div>
          <p className="text-lg font-semibold text-[#3A2A33] font-display">
            {isSw ? 'Mduara wa Utulivu (3D)' : 'Circle of Care 3D breathing'}
          </p>
          <p className="text-base text-[#5C4752] leading-relaxed">{phaseText}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setActive((v) => !v)}
            className="min-h-[44px] px-5 py-2 rounded-full text-sm font-semibold border"
            style={{
              backgroundColor: active
                ? muted
                  ? LOSS_MOOD_PALETTE.primary
                  : 'var(--theme-primary)'
                : '#FBF6F1',
              borderColor: muted ? LOSS_MOOD_PALETTE.primary : 'var(--theme-primary)',
              color: active ? '#FBF6F1' : muted ? LOSS_MOOD_PALETTE.primary : 'var(--theme-primary)',
            }}
          >
            {active
              ? isSw
                ? 'Simamisha'
                : 'Pause breathing'
              : isSw
              ? 'Anza kupumua'
              : 'Begin breathing'}
          </button>

          <button
            type="button"
            onClick={() => setPace((p) => (p === 'gentle' ? 'deep' : 'gentle'))}
            className="min-h-[44px] px-4 py-2 rounded-full text-sm font-semibold border bg-[#FBF6F1] text-[#3A2A33]"
            style={{ borderColor: muted ? LOSS_MOOD_PALETTE.border : 'var(--theme-border)' }}
          >
            {pace === 'gentle'
              ? isSw
                ? 'Mwendo: Wa kawaida (10s)'
                : 'Pace: Steady (10s)'
              : isSw
              ? 'Mwendo: Mrefu (14s)'
              : 'Pace: Deep (14s)'}
          </button>
        </div>
      </div>

      <div
        ref={mountRef}
        className="w-full sm:w-52 h-44 rounded-2xl overflow-hidden shrink-0 border"
        style={{
          borderColor: muted ? LOSS_MOOD_PALETTE.border : 'var(--theme-border)',
          backgroundColor: muted ? '#F5F2F8' : '#FDF8F4',
        }}
        aria-label={isSw ? 'Tufe la 3D la kupumua' : 'Interactive 3D breathing sculpture'}
      />
    </div>
  );
};
