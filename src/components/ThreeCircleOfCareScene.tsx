import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import {
  Activity,
  ArrowRight,
  CalendarHeart,
  ChevronDown,
  ChevronUp,
  Heart,
  Maximize2,
  MessageSquareHeart,
  Minimize2,
  RotateCcw,
  Stethoscope,
  Users,
  Wind,
} from 'lucide-react';
import { Language, ScreenId, ThemeChoice } from '../types/app';
import { APP_THEMES, LOSS_MOOD_PALETTE } from '../config/theme';
import {
  createContactShadowTexture,
  createKangaWeaveTexture,
  createWarmStudioRenderer,
  detectSoftwareGl,
  disposeSceneResources,
  populateRoomEnvironment,
  prefersReducedMotion,
  scheduleAfterDraw,
} from '../utils/threeHelpers';
import { HomeCircleIllustration } from './Illustrations';

interface StationMeta {
  id: ScreenId;
  colorHex: number;
  titleEn: string;
  titleSw: string;
  descEn: string;
  descSw: string;
  ctaEn: string;
  ctaSw: string;
  angleRad: number;
  icon: React.ComponentType<{ className?: string }>;
}

const CARE_STATIONS: StationMeta[] = [
  {
    id: 'symptoms',
    colorHex: 0xa4513f,
    titleEn: 'Symptom check',
    titleSw: 'Ukaguzi wa dalili',
    descEn: 'Tap physical or emotional symptom tabs privately in your browser.',
    descSw: 'Chagua dalili za mwili au hisia kwa faragha kwenye kivinjari chako.',
    ctaEn: 'Check symptoms',
    ctaSw: 'Kagua dalili',
    angleRad: -Math.PI * 0.72,
    icon: Activity,
  },
  {
    id: 'companion',
    colorHex: 0x6b2d5c,
    titleEn: 'AI Companion',
    titleSw: 'Msaidizi wa AI',
    descEn: 'Warm, judgement-free support in English or Kiswahili.',
    descSw: 'Msaada wenye huruma bila hukumu kwa Kiingereza au Kiswahili.',
    ctaEn: 'Open companion',
    ctaSw: 'Fungua msaidizi',
    angleRad: -Math.PI * 0.43,
    icon: MessageSquareHeart,
  },
  {
    id: 'circles',
    colorHex: 0x6e907e,
    titleEn: 'Peer circles',
    titleSw: 'Miduara ya rika',
    descEn: 'Facilitated communities with strict privacy and content warnings.',
    descSw: 'Miduara inayosimamiwa yenye faragha na maonyo ya maudhui.',
    ctaEn: 'Visit circles',
    ctaSw: 'Tembelea miduara',
    angleRad: -Math.PI * 0.14,
    icon: Users,
  },
  {
    id: 'care',
    colorHex: 0xc27b55,
    titleEn: 'Find care',
    titleSw: 'Tafuta huduma',
    descEn: 'Browse clinics by County, Town, SHA and private insurers.',
    descSw: 'Tafuta vituo kwa Kaunti, Mji, SHA na bima binafsi.',
    ctaEn: 'Browse clinics',
    ctaSw: 'Tafuta vituo',
    angleRad: Math.PI * 0.14,
    icon: Stethoscope,
  },
  {
    id: 'tracker',
    colorHex: 0x875e8a,
    titleEn: 'Tracker & journal',
    titleSw: 'Kifuatiliaji na shajara',
    descEn: '30-day mood landscape and PIN-protected private journal.',
    descSw: 'Mandhari ya hisia ya siku 30 na shajara yenye PIN.',
    ctaEn: 'Open tracker',
    ctaSw: 'Fungua kifuatiliaji',
    angleRad: Math.PI * 0.43,
    icon: CalendarHeart,
  },
  {
    id: 'loss',
    colorHex: 0x9b92ac,
    titleEn: 'Loss support',
    titleSw: 'Msaada wa kupoteza',
    descEn: 'Quiet, skippable care and private remembrance notes.',
    descSw: 'Msaada tulivu unaoweza kurukwa na kumbukumbu za siri.',
    ctaEn: 'Open space',
    ctaSw: 'Fungua nafasi',
    angleRad: Math.PI * 0.72,
    icon: Heart,
  },
];

// Pre-allocated GC-free math helpers
const _vec3 = new THREE.Vector3();
const _targetCamPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();
const _dummyObj = new THREE.Object3D();
const _tmpColor = new THREE.Color();

interface ThreeCircleOfCareSceneProps {
  language: Language;
  theme: ThemeChoice;
  lossRecorded: boolean;
  displayName: string;
  onNavigate: (screen: ScreenId) => void;
}

export const ThreeCircleOfCareScene: React.FC<ThreeCircleOfCareSceneProps> = ({
  language,
  theme,
  lossRecorded,
  displayName,
  onNavigate,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [selectedId, setSelectedId] = useState<ScreenId>('symptoms');
  const [hoveredId, setHoveredId] = useState<ScreenId | null>(null);
  const [breathingOn, setBreathingOn] = useState<boolean>(false);
  const [breathPhase, setBreathPhase] = useState<'in' | 'hold' | 'out'>('in');
  const [dockCollapsed, setDockCollapsed] = useState<boolean>(false);
  const [expandedView, setExpandedView] = useState<boolean>(false);
  const [webglFailed, setWebglFailed] = useState<boolean>(false);

  const breathingRef = useRef(breathingOn);
  const selectedIdRef = useRef<ScreenId>(selectedId);
  const hoveredIdRef = useRef<ScreenId | null>(hoveredId);
  const resetCamFlagRef = useRef(false);
  const focusStationRef = useRef<ScreenId | null>(null);
  const onNavigateRef = useRef(onNavigate);

  breathingRef.current = breathingOn;
  selectedIdRef.current = selectedId;
  hoveredIdRef.current = hoveredId;
  onNavigateRef.current = onNavigate;

  const isSw = language === 'sw';
  const activeStation =
    CARE_STATIONS.find((s) => s.id === (hoveredId ?? selectedId)) ?? CARE_STATIONS[0];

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
    const onContextRestored = () => {
      setWebglFailed(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const palette = APP_THEMES[theme];
    const bgColorHex = lossRecorded ? '#F5F2F8' : palette.bg;
    const primaryHex = lossRecorded ? LOSS_MOOD_PALETTE.primary : palette.primary;
    const accentHex = lossRecorded ? LOSS_MOOD_PALETTE.sage : palette.accent;
    const sageHex = lossRecorded ? LOSS_MOOD_PALETTE.sage : palette.secondary;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(bgColorHex);
    scene.fog = new THREE.FogExp2(bgColorHex, 0.036);

    const envTexture = populateRoomEnvironment(renderer, scene);

    const width = Math.max(container.clientWidth, 280);
    const height = Math.max(container.clientHeight, 240);
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
    const defaultCamPos = new THREE.Vector3(0, 4.6, 8.2);
    const defaultLookTarget = new THREE.Vector3(0, 0.55, 0);
    camera.position.copy(defaultCamPos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(defaultLookTarget);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 4.6;
    controls.maxDistance = 12.5;
    controls.minPolarAngle = 0.35;
    controls.maxPolarAngle = Math.PI * 0.45;
    controls.update();

    let userInteracting = false;
    const onControlsStart = () => {
      userInteracting = true;
      focusStationRef.current = null;
      resetCamFlagRef.current = false;
    };
    const onControlsEnd = () => {
      userInteracting = false;
    };
    controls.addEventListener('start', onControlsStart);
    controls.addEventListener('end', onControlsEnd);

    // Three-point warm & cool studio lighting
    const hemiLight = new THREE.HemisphereLight('#FFF8F1', '#7A6370', 0.85);
    hemiLight.position.set(0, 12, 0);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#FFF1E0', 1.45);
    keyLight.position.set(5.5, 9, 6);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 25;
      keyLight.shadow.camera.left = -7;
      keyLight.shadow.camera.right = 7;
      keyLight.shadow.camera.top = 7;
      keyLight.shadow.camera.bottom = -7;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#E5D5EE', 0.65);
    rimLight.position.set(-6, 5, -6);
    scene.add(rimLight);

    const contactShadowTex = createContactShadowTexture();
    const kangaTex = createKangaWeaveTexture(
      renderer,
      primaryHex,
      accentHex,
      sageHex,
      lossRecorded ? '#ECE8F1' : palette.surface
    );

    // Ground courtyard & stepped circular sanctuary plinth (grounded at y=0)
    const groundGroup = new THREE.Group();
    const outerFloor = new THREE.Mesh(
      new THREE.CircleGeometry(18, 64),
      new THREE.MeshStandardMaterial({
        color: bgColorHex,
        roughness: 0.95,
        metalness: 0.0,
      })
    );
    outerFloor.rotation.x = -Math.PI / 2;
    outerFloor.position.y = -0.04;
    outerFloor.receiveShadow = !isSoftwareGl;
    groundGroup.add(outerFloor);

    const terraceDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(4.85, 5.05, 0.14, 64),
      new THREE.MeshStandardMaterial({
        color: sageHex,
        roughness: 0.78,
        metalness: 0.04,
      })
    );
    terraceDisc.position.y = -0.03;
    terraceDisc.receiveShadow = !isSoftwareGl;
    groundGroup.add(terraceDisc);

    const kangaTopMat = new THREE.MeshStandardMaterial({
      map: kangaTex,
      roughness: 0.68,
      metalness: 0.03,
    });
    const kangaPlatform = new THREE.Mesh(
      new THREE.CylinderGeometry(4.35, 4.45, 0.08, 64),
      kangaTopMat
    );
    kangaPlatform.position.y = 0.04;
    kangaPlatform.receiveShadow = !isSoftwareGl;
    groundGroup.add(kangaPlatform);

    // Woven ring framing the Circle of Care path
    const pathRing = new THREE.Mesh(
      new THREE.TorusGeometry(3.2, 0.045, 16, 80),
      new THREE.MeshStandardMaterial({
        color: accentHex,
        roughness: 0.32,
        metalness: 0.55,
      })
    );
    pathRing.rotation.x = Math.PI / 2;
    pathRing.position.y = 0.095;
    groundGroup.add(pathRing);
    scene.add(groundGroup);

    // Central Sculpted Sanctuary Bowl & Layered Breathing Lotus (12+ parts)
    const centerGroup = new THREE.Group();
    centerGroup.position.set(0, 0.08, 0);

    const centerShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(2.6, 2.6),
      new THREE.MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.48,
      })
    );
    centerShadow.rotation.x = -Math.PI / 2;
    centerShadow.position.y = 0.02;
    centerGroup.add(centerShadow);

    const bowlPoints = [
      new THREE.Vector2(0.0, 0.02),
      new THREE.Vector2(0.68, 0.02),
      new THREE.Vector2(1.05, 0.24),
      new THREE.Vector2(1.16, 0.46),
      new THREE.Vector2(1.06, 0.5),
      new THREE.Vector2(0.86, 0.32),
      new THREE.Vector2(0.0, 0.16),
    ];
    const outerBowl = new THREE.Mesh(
      new THREE.LatheGeometry(bowlPoints, 48),
      new THREE.MeshStandardMaterial({
        color: lossRecorded ? '#B8AFC4' : '#D59684',
        roughness: 0.72,
        metalness: 0.05,
      })
    );
    outerBowl.castShadow = !isSoftwareGl;
    outerBowl.receiveShadow = !isSoftwareGl;
    centerGroup.add(outerBowl);

    const innerRimRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.11, 0.045, 16, 64),
      new THREE.MeshStandardMaterial({
        color: primaryHex,
        roughness: 0.22,
        metalness: 0.65,
      })
    );
    innerRimRing.rotation.x = Math.PI / 2;
    innerRimRing.position.y = 0.47;
    centerGroup.add(innerRimRing);

    // Sculpted Extruded Lotus Petals (8 outer + 6 inner)
    const petalShape = new THREE.Shape();
    petalShape.moveTo(0, 0);
    petalShape.quadraticCurveTo(0.24, 0.32, 0.14, 0.76);
    petalShape.quadraticCurveTo(0, 0.96, 0, 1.02);
    petalShape.quadraticCurveTo(0, 0.96, -0.14, 0.76);
    petalShape.quadraticCurveTo(-0.24, 0.32, 0, 0);

    const petalGeo = new THREE.ExtrudeGeometry(petalShape, {
      depth: 0.045,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 3,
    });
    petalGeo.translate(0, 0, -0.02);

    const outerPetalMat = new THREE.MeshPhysicalMaterial({
      color: lossRecorded ? '#CFC8DA' : '#F6E3DE',
      roughness: 0.44,
      metalness: 0.05,
      clearcoat: 0.35,
    });
    const innerPetalMat = new THREE.MeshPhysicalMaterial({
      color: primaryHex,
      roughness: 0.3,
      metalness: 0.15,
      clearcoat: 0.6,
    });

    const outerPetals: THREE.Group[] = [];
    const innerPetals: THREE.Group[] = [];

    for (let i = 0; i < 8; i++) {
      const pivot = new THREE.Group();
      const angle = (i / 8) * Math.PI * 2;
      pivot.position.set(Math.cos(angle) * 0.42, 0.25, Math.sin(angle) * 0.42);
      pivot.rotation.y = -angle + Math.PI / 2;
      const mesh = new THREE.Mesh(petalGeo, outerPetalMat);
      mesh.rotation.x = 0.72;
      mesh.castShadow = !isSoftwareGl;
      pivot.add(mesh);
      centerGroup.add(pivot);
      outerPetals.push(pivot);
    }

    for (let i = 0; i < 6; i++) {
      const pivot = new THREE.Group();
      const angle = (i / 6) * Math.PI * 2 + 0.26;
      pivot.position.set(Math.cos(angle) * 0.24, 0.32, Math.sin(angle) * 0.24);
      pivot.rotation.y = -angle + Math.PI / 2;
      const mesh = new THREE.Mesh(petalGeo, innerPetalMat);
      mesh.scale.set(0.76, 0.76, 0.85);
      mesh.rotation.x = 0.42;
      mesh.castShadow = !isSoftwareGl;
      pivot.add(mesh);
      centerGroup.add(pivot);
      innerPetals.push(pivot);
    }

    const corePearl = new THREE.Mesh(
      new THREE.SphereGeometry(0.32, 32, 32),
      new THREE.MeshPhysicalMaterial({
        color: lossRecorded ? '#E6DFEE' : '#FFF4E8',
        emissive: primaryHex,
        emissiveIntensity: 0.22,
        roughness: 0.14,
        metalness: 0.08,
        clearcoat: 1.0,
      })
    );
    corePearl.position.y = 0.62;
    corePearl.castShadow = !isSoftwareGl;
    centerGroup.add(corePearl);

    const centralHalo = new THREE.Mesh(
      new THREE.TorusGeometry(0.56, 0.022, 14, 48),
      new THREE.MeshStandardMaterial({
        color: accentHex,
        metalness: 0.82,
        roughness: 0.22,
      })
    );
    centralHalo.position.y = 0.62;
    centralHalo.rotation.x = Math.PI * 0.32;
    centerGroup.add(centralHalo);

    scene.add(centerGroup);

    // 6 Interactive Orbiting Care Station Lanterns
    interface StationNode {
      meta: StationMeta;
      group: THREE.Group;
      orb: THREE.Mesh;
      halo: THREE.Mesh;
      collider: THREE.Mesh;
      basePos: THREE.Vector3;
      liftOffset: number;
    }

    const stationNodes: StationNode[] = [];
    const clickableMeshes: THREE.Object3D[] = [];

    const pedestalPts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.34, 0),
      new THREE.Vector2(0.31, 0.09),
      new THREE.Vector2(0.18, 0.22),
      new THREE.Vector2(0.24, 0.36),
      new THREE.Vector2(0.0, 0.36),
    ];
    const sharedPedestalGeo = new THREE.LatheGeometry(pedestalPts, 28);
    const sharedPedestalMat = new THREE.MeshStandardMaterial({
      color: '#E9D6CE',
      roughness: 0.74,
      metalness: 0.05,
    });
    const sharedColliderGeo = new THREE.CylinderGeometry(0.62, 0.62, 1.5, 14);
    const sharedColliderMat = new THREE.MeshBasicMaterial({ visible: false });

    CARE_STATIONS.forEach((meta) => {
      const r = 3.2;
      const x = Math.sin(meta.angleRad) * r;
      const z = Math.cos(meta.angleRad) * r;

      const group = new THREE.Group();
      group.position.set(x, 0.08, z);

      const shadowDisc = new THREE.Mesh(
        new THREE.PlaneGeometry(0.95, 0.95),
        new THREE.MeshBasicMaterial({
          map: contactShadowTex,
          transparent: true,
          depthWrite: false,
          opacity: 0.44,
        })
      );
      shadowDisc.rotation.x = -Math.PI / 2;
      shadowDisc.position.y = 0.02;
      group.add(shadowDisc);

      const pedestal = new THREE.Mesh(sharedPedestalGeo, sharedPedestalMat);
      pedestal.position.y = 0.02;
      pedestal.castShadow = !isSoftwareGl;
      pedestal.receiveShadow = !isSoftwareGl;
      group.add(pedestal);

      const collar = new THREE.Mesh(
        new THREE.TorusGeometry(0.23, 0.025, 12, 32),
        new THREE.MeshStandardMaterial({
          color: '#B58958',
          metalness: 0.85,
          roughness: 0.25,
        })
      );
      collar.rotation.x = Math.PI / 2;
      collar.position.y = 0.39;
      group.add(collar);

      const orbColor = lossRecorded && meta.id !== 'loss' ? 0x8fa89a : meta.colorHex;
      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.3, 28, 28),
        new THREE.MeshPhysicalMaterial({
          color: orbColor,
          emissive: orbColor,
          emissiveIntensity: 0.14,
          roughness: 0.16,
          metalness: 0.08,
          clearcoat: 1.0,
          transmission: isSoftwareGl ? 0 : 0.35,
          thickness: 0.8,
        })
      );
      orb.position.y = 0.78;
      orb.castShadow = !isSoftwareGl;
      group.add(orb);

      const halo = new THREE.Mesh(
        new THREE.TorusGeometry(0.43, 0.022, 12, 40),
        new THREE.MeshStandardMaterial({
          color: orbColor,
          metalness: 0.75,
          roughness: 0.24,
        })
      );
      halo.position.y = 0.78;
      halo.rotation.x = Math.PI * 0.36;
      group.add(halo);

      const collider = new THREE.Mesh(sharedColliderGeo, sharedColliderMat);
      collider.position.y = 0.72;
      collider.layers.set(1);
      collider.userData.stationId = meta.id;
      group.add(collider);
      clickableMeshes.push(collider);

      scene.add(group);
      stationNodes.push({
        meta,
        group,
        orb,
        halo,
        collider,
        basePos: new THREE.Vector3(x, 0.08, z),
        liftOffset: 0,
      });
    });

    // Instanced Botanical Rim Leaves (24 grounded botanical accents)
    const leafShape = new THREE.Shape();
    leafShape.moveTo(0, 0);
    leafShape.quadraticCurveTo(0.16, 0.14, 0, 0.38);
    leafShape.quadraticCurveTo(-0.16, 0.14, 0, 0);
    const leafGeo = new THREE.ExtrudeGeometry(leafShape, {
      depth: 0.015,
      bevelEnabled: false,
    });
    const leafMat = new THREE.MeshStandardMaterial({
      color: '#FFFFFF',
      roughness: 0.62,
      metalness: 0.04,
    });
    const leafCount = 24;
    const leafInstanced = new THREE.InstancedMesh(leafGeo, leafMat, leafCount);
    leafInstanced.receiveShadow = !isSoftwareGl;
    for (let i = 0; i < leafCount; i++) {
      const a = (i / leafCount) * Math.PI * 2;
      const rad = 4.45 + (i % 2) * 0.16;
      _dummyObj.position.set(Math.cos(a) * rad, 0.06, Math.sin(a) * rad);
      _dummyObj.rotation.set(-Math.PI * 0.32, -a + Math.PI / 2, 0);
      const s = 0.85 + (i % 3) * 0.15;
      _dummyObj.scale.set(s, s, s);
      _dummyObj.updateMatrix();
      leafInstanced.setMatrixAt(i, _dummyObj.matrix);
      _tmpColor.set(sageHex).offsetHSL((i % 3) * 0.012 - 0.012, 0, (i % 2) * 0.04 - 0.02);
      leafInstanced.setColorAt(i, _tmpColor);
    }
    leafInstanced.instanceMatrix.needsUpdate = true;
    if (leafInstanced.instanceColor) leafInstanced.instanceColor.needsUpdate = true;
    leafInstanced.computeBoundingSphere();
    scene.add(leafInstanced);

    // Instanced Breath Pollen Motes (28 soft warm spheres)
    const moteCount = 28;
    const moteGeo = new THREE.SphereGeometry(0.036, 10, 10);
    const moteMat = new THREE.MeshStandardMaterial({
      color: '#FFF3E0',
      emissive: accentHex,
      emissiveIntensity: 0.45,
      roughness: 0.3,
      transparent: true,
      opacity: 0.85,
    });
    const moteInstanced = new THREE.InstancedMesh(moteGeo, moteMat, moteCount);
    moteInstanced.frustumCulled = false;
    scene.add(moteInstanced);

    // Raycasting setup (hover + click/tap separated from drag)
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    const pointerNdc = new THREE.Vector2();
    let downX = 0;
    let downY = 0;
    let lastHoverCheck = 0;

    const updateNdc = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const handlePointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const now = performance.now();
      if (now - lastHoverCheck < 50) return;
      lastHoverCheck = now;
      updateNdc(e.clientX, e.clientY);
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        const hitId = hits[0].object.userData.stationId as ScreenId;
        renderer.domElement.style.cursor = 'pointer';
        if (hoveredIdRef.current !== hitId) {
          setHoveredId(hitId);
        }
      } else {
        renderer.domElement.style.cursor = 'grab';
        if (hoveredIdRef.current !== null) {
          setHoveredId(null);
        }
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - downX, e.clientY - downY);
      if (dist > 8) return; // Was an orbit drag, not a tap
      updateNdc(e.clientX, e.clientY);
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        const hitId = hits[0].object.userData.stationId as ScreenId;
        if (selectedIdRef.current === hitId) {
          onNavigateRef.current(hitId);
        } else {
          setSelectedId(hitId);
          focusStationRef.current = hitId;
        }
      }
    };

    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);

    // ResizeObserver for crisp responsive sizing
    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 280);
      const h = Math.max(container.clientHeight, 220);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    const resizeObs = new ResizeObserver(handleResize);
    resizeObs.observe(container);

    // Animation loop paced properly for both GPU and Software WebGL
    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let elapsed = 0;
    let lastReportedPhase: 'in' | 'hold' | 'out' = 'in';

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.08);
      lastTime = now;
      if (!reduceMotion) {
        elapsed += dt;
      }

      // Smoothly update camera preset focus or reset if requested
      if (resetCamFlagRef.current && !userInteracting) {
        camera.position.x = THREE.MathUtils.damp(camera.position.x, defaultCamPos.x, 4.5, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, defaultCamPos.y, 4.5, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, defaultCamPos.z, 4.5, dt);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, defaultLookTarget.x, 5, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, defaultLookTarget.y, 5, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, defaultLookTarget.z, 5, dt);
        if (camera.position.distanceTo(defaultCamPos) < 0.05) {
          resetCamFlagRef.current = false;
        }
      } else if (focusStationRef.current && !userInteracting) {
        const node = stationNodes.find((n) => n.meta.id === focusStationRef.current);
        if (node) {
          _targetCamPos.set(
            node.basePos.x * 1.9,
            3.35,
            node.basePos.z * 1.9 + (Math.abs(node.basePos.z) < 0.5 ? 2.4 : 0)
          );
          _targetLook.set(node.basePos.x * 0.55, 0.72, node.basePos.z * 0.55);
          camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetCamPos.x, 4.2, dt);
          camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetCamPos.y, 4.2, dt);
          camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetCamPos.z, 4.2, dt);
          controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetLook.x, 4.5, dt);
          controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetLook.y, 4.5, dt);
          controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetLook.z, 4.5, dt);
          if (camera.position.distanceTo(_targetCamPos) < 0.08) {
            focusStationRef.current = null;
          }
        }
      }

      // Lotus breathing cycle (4s in -> 3.5s hold -> 4.5s out = 12s)
      let breathAmount = 0.25;
      if (breathingRef.current) {
        const cycle = (elapsed % 12) / 12;
        let nextPhase: 'in' | 'hold' | 'out' = 'in';
        if (cycle < 0.33) {
          nextPhase = 'in';
          breathAmount = THREE.MathUtils.smoothstep(cycle / 0.33, 0, 1);
        } else if (cycle < 0.62) {
          nextPhase = 'hold';
          breathAmount = 1.0;
        } else {
          nextPhase = 'out';
          breathAmount = 1.0 - THREE.MathUtils.smoothstep((cycle - 0.62) / 0.38, 0, 1);
        }
        if (nextPhase !== lastReportedPhase) {
          lastReportedPhase = nextPhase;
          setBreathPhase(nextPhase);
        }
      } else {
        breathAmount = 0.2 + Math.sin(elapsed * 0.9) * 0.06;
      }

      // Animate central lotus petals + pearl
      const pearlScale = 0.9 + breathAmount * 0.32;
      corePearl.scale.setScalar(
        THREE.MathUtils.damp(corePearl.scale.x, pearlScale, 5, dt)
      );
      corePearl.position.y = 0.56 + breathAmount * 0.24;
      centralHalo.position.y = corePearl.position.y;
      centralHalo.rotation.z += dt * (breathingRef.current ? 0.55 : 0.22);

      outerPetals.forEach((p, idx) => {
        const targetOpen = 0.56 + breathAmount * 0.48;
        const mesh = p.children[0] as THREE.Mesh;
        mesh.rotation.x = THREE.MathUtils.damp(mesh.rotation.x, targetOpen, 4, dt);
        p.rotation.y += Math.sin(elapsed * 0.4 + idx) * 0.0002;
      });
      innerPetals.forEach((p) => {
        const targetOpen = 0.28 + breathAmount * 0.38;
        const mesh = p.children[0] as THREE.Mesh;
        mesh.rotation.x = THREE.MathUtils.damp(mesh.rotation.x, targetOpen, 4, dt);
      });

      // Animate 6 Care Station lanterns with damped hover/selection lift
      stationNodes.forEach((node, idx) => {
        const isSelected = selectedIdRef.current === node.meta.id;
        const isHovered = hoveredIdRef.current === node.meta.id;
        const targetLift = isSelected ? 0.22 : isHovered ? 0.14 : 0;
        node.liftOffset = THREE.MathUtils.damp(node.liftOffset, targetLift, 6, dt);

        const bob = reduceMotion ? 0 : Math.sin(elapsed * 1.4 + idx * 1.1) * 0.04;
        node.orb.position.y = 0.78 + node.liftOffset + bob;
        node.halo.position.y = node.orb.position.y;
        node.halo.rotation.z += dt * (isSelected || isHovered ? 1.15 : 0.35);

        const targetScale = isSelected ? 1.18 : isHovered ? 1.12 : 1.0;
        const nextScale = THREE.MathUtils.damp(node.orb.scale.x, targetScale, 7, dt);
        node.orb.scale.setScalar(nextScale);

        const mat = node.orb.material as THREE.MeshPhysicalMaterial;
        mat.emissiveIntensity = THREE.MathUtils.damp(
          mat.emissiveIntensity,
          isSelected ? 0.42 : isHovered ? 0.32 : 0.12,
          6,
          dt
        );
      });

      // Animate Instanced breath motes
      for (let i = 0; i < moteCount; i++) {
        const speed = breathingRef.current ? 0.36 : 0.15;
        const t = (elapsed * speed + i / moteCount) % 1;
        const ang = (i / moteCount) * Math.PI * 2 + elapsed * 0.22;
        const rad = (breathingRef.current ? 0.8 + breathAmount * 1.6 : 1.55) + (i % 4) * 0.42;
        _vec3.set(Math.cos(ang) * rad, 0.25 + t * 2.4, Math.sin(ang) * rad);
        _dummyObj.position.copy(_vec3);
        const s = (1 - Math.abs(t - 0.5) * 1.8) * (breathingRef.current ? 1.15 : 0.72);
        _dummyObj.scale.setScalar(Math.max(0.05, s));
        _dummyObj.updateMatrix();
        moteInstanced.setMatrixAt(i, _dummyObj.matrix);
      }
      moteInstanced.instanceMatrix.needsUpdate = true;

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

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }
    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObs.disconnect();
      controls.removeEventListener('start', onControlsStart);
      controls.removeEventListener('end', onControlsEnd);
      controls.dispose();
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      envTexture.dispose();
      contactShadowTex.dispose();
      kangaTex.dispose();
      disposeSceneResources(scene);
      renderer.dispose();
    };
  }, [theme, lossRecorded]);

  if (webglFailed) {
    return (
      <div
        className="rounded-3xl border p-6 flex flex-col sm:flex-row items-center justify-between gap-4"
        style={{
          backgroundColor: 'var(--theme-surface)',
          borderColor: 'var(--theme-border)',
          boxShadow: 'var(--theme-shadow)',
        }}
      >
        <div className="space-y-2">
          <h2 className="text-xl font-semibold" style={{ color: 'var(--theme-primary)' }}>
            {isSw ? `Karibu, ${displayName}` : `Your Circle of Care, ${displayName}`}
          </h2>
          <p className="text-base text-[#5C4752]">
            {isSw
              ? 'Chagua huduma unayohitaji leo kwa kubofya kadi zilizo hapa chini.'
              : 'Choose any care station below to move at your own pace.'}
          </p>
        </div>
        <HomeCircleIllustration className="w-44 h-28 shrink-0" />
      </div>
    );
  }

  const ActiveIcon = activeStation.icon;

  return (
    <section
      className={`relative rounded-3xl border overflow-hidden select-none ${
        expandedView
          ? 'fixed inset-3 sm:inset-6 z-40 h-auto'
          : 'h-[430px] sm:h-[490px] lg:h-[520px]'
      }`}
      style={{
        backgroundColor: lossRecorded ? '#F5F2F8' : 'var(--theme-surface)',
        borderColor: lossRecorded ? LOSS_MOOD_PALETTE.border : 'var(--theme-border)',
        boxShadow: 'var(--theme-shadow)',
      }}
      aria-label={isSw ? 'Eneo la 3D la Mduara wa Huduma' : 'Interactive 3D Circle of Care sanctuary'}
    >
      {/* WebGL Canvas Container */}
      <div ref={mountRef} className="w-full h-full" />

      {/* Minimal Top-Left Sanctuary Label (Unobstructive) */}
      <div
        className="absolute top-3.5 left-3.5 right-3.5 pointer-events-none flex items-start justify-between gap-2 z-10"
      >
        <div
          className="pointer-events-auto rounded-2xl border px-4 py-2.5 max-w-md"
          style={{
            backgroundColor: 'rgba(253, 248, 244, 0.92)',
            borderColor: 'var(--theme-border)',
          }}
        >
          <p className="text-xs font-semibold text-[#5C4752]">
            {isSw ? 'Buruta kuzungusha · Gusa taa kuchagua' : 'Drag to orbit 360° · Tap any orb to explore'}
          </p>
          <h2
            className="text-base sm:text-lg font-semibold leading-snug"
            style={{ color: lossRecorded ? LOSS_MOOD_PALETTE.primary : 'var(--theme-primary)' }}
          >
            {isSw ? 'Mduara wa Huduma (3D)' : 'Interactive 3D Circle of Care'}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setExpandedView((v) => !v)}
          aria-label={
            expandedView
              ? isSw
                ? 'Punguza ukubwa wa 3D'
                : 'Exit full-screen 3D view'
              : isSw
              ? 'Panua mwonekano wa 3D'
              : 'Expand 3D view'
          }
          className="pointer-events-auto min-w-[44px] min-h-[44px] rounded-full border flex items-center justify-center text-[#3A2A33]"
          style={{
            backgroundColor: 'rgba(253, 248, 244, 0.94)',
            borderColor: 'var(--theme-border)',
          }}
        >
          {expandedView ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </button>
      </div>

      {/* Collapsible Bottom Control Dock (Zero Viewport Center Occlusion) */}
      <div
        className="absolute bottom-3 left-1/2 -translate-x-1/2 w-[min(900px,95%)] z-20 flex flex-col items-center"
        style={{
          transform: dockCollapsed ? 'translate(-50%, calc(100% - 42px))' : 'translate(-50%, 0)',
          transition: 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <button
          type="button"
          onClick={() => setDockCollapsed((c) => !c)}
          className="min-h-[38px] px-4 py-1 rounded-t-2xl border border-b-0 text-xs font-semibold flex items-center gap-1.5 text-[#3A2A33]"
          style={{
            backgroundColor: 'rgba(253, 248, 244, 0.95)',
            borderColor: 'var(--theme-border)',
          }}
        >
          {dockCollapsed ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          <span>
            {dockCollapsed
              ? isSw
                ? 'Onyesha vidhibiti'
                : 'Show controls'
              : isSw
              ? 'Ficha vidhibiti'
              : 'Hide controls'}
          </span>
        </button>

        <div
          className="w-full rounded-3xl border p-3 sm:p-4 space-y-3"
          style={{
            backgroundColor: 'rgba(253, 248, 244, 0.96)',
            borderColor: 'var(--theme-border)',
            boxShadow: '0 10px 28px rgba(58, 42, 51, 0.14)',
          }}
        >
          {/* Selected 3D Station Action Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex items-start gap-2.5 min-w-0">
              <span
                className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                style={{
                  backgroundColor: 'var(--theme-surface)',
                  color: 'var(--theme-primary)',
                }}
              >
                <ActiveIcon className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <p className="text-base font-semibold text-[#3A2A33] leading-tight">
                  {isSw ? activeStation.titleSw : activeStation.titleEn}
                  {breathingOn && (
                    <span className="ml-2 text-sm font-normal text-[#5C4752]">
                      ·{' '}
                      {breathPhase === 'in'
                        ? isSw
                          ? 'Vuta pumzi'
                          : 'Breathe in'
                        : breathPhase === 'hold'
                        ? isSw
                          ? 'Tulia'
                          : 'Pause and hold'
                        : isSw
                        ? 'Toa pumzi'
                        : 'Breathe out'}
                    </span>
                  )}
                </p>
                <p className="text-sm text-[#5C4752] truncate">
                  {isSw ? activeStation.descSw : activeStation.descEn}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setBreathingOn((b) => !b)}
                className="min-h-[42px] px-3.5 py-1.5 rounded-full border text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap"
                style={{
                  backgroundColor: breathingOn ? 'var(--theme-secondary-tint)' : '#FBF6F1',
                  borderColor: breathingOn ? 'var(--theme-secondary)' : 'var(--theme-border)',
                  color: '#3A2A33',
                }}
              >
                <Wind className="w-4 h-4" />
                <span>
                  {breathingOn
                    ? isSw
                      ? 'Simamisha pumzi'
                      : 'Pause breath'
                    : isSw
                    ? 'Pumzi ya 3D'
                    : '3D Breath'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  resetCamFlagRef.current = true;
                  focusStationRef.current = null;
                }}
                aria-label={isSw ? 'Weka kamera upya' : 'Reset camera view'}
                className="min-w-[42px] min-h-[42px] rounded-full border bg-[#FBF6F1] flex items-center justify-center text-[#3A2A33]"
                style={{ borderColor: 'var(--theme-border)' }}
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate(activeStation.id)}
                className="min-h-[42px] px-4 py-1.5 rounded-full text-[#FBF6F1] text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap"
                style={{ backgroundColor: 'var(--theme-primary)' }}
              >
                <span>{isSw ? activeStation.ctaSw : activeStation.ctaEn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Interactive 6-Station Selector Strip */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {CARE_STATIONS.map((st) => {
              const selected = selectedId === st.id;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(st.id);
                    focusStationRef.current = st.id;
                  }}
                  className="min-h-[38px] px-3 py-1 rounded-full border text-xs font-semibold whitespace-nowrap shrink-0"
                  style={{
                    backgroundColor: selected ? 'var(--theme-primary)' : '#FBF6F1',
                    borderColor: selected ? 'var(--theme-primary)' : 'var(--theme-border)',
                    color: selected ? '#FBF6F1' : '#3A2A33',
                  }}
                >
                  {isSw ? st.titleSw : st.titleEn}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
