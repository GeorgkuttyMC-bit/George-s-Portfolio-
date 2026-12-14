import React, { useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import {
  Play,
  Pause,
  Glasses,
  Maximize2,
  Minimize2,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  ArrowDownRight,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import {
  createEarthTextures,
  createMarsTextures,
  createGasGiantTextures,
  createPlanetaryRingTexture,
  createMoonTexture,
  createFlareTexture,
  createSunPhotosphereMaterial,
  createSunCoronaMaterial,
  createAtmosphereMaterial,
  createNebulaBackdropMaterial,
} from "../utils/solarTextures";

interface PlanetSpec {
  id: string;
  name: string;
  worldType: string;
  years: string;
  roleEn: string;
  roleDe: string;
  accentHex: string;
  orbitRadius: number;
  eccentricity: number;
  inclination: number; // radians
  orbitSpeed: number; // rad/s
  spinSpeed: number; // rad/s
  axialTilt: number; // radians
  radius: number;
  initialAngle: number;
}

const PLANET_SPECS: PlanetSpec[] = [
  {
    id: "hubbell",
    name: "Hubbell",
    worldType: "Terra Prime",
    years: "3+ yrs",
    roleEn: "Senior Analyst 1 (Graphic Designer)",
    roleDe: "Senior Grafikdesigner",
    accentHex: "#3b82f6",
    orbitRadius: 4.3,
    eccentricity: 0.05,
    inclination: 0.08,
    orbitSpeed: 0.24,
    spinSpeed: 0.62,
    axialTilt: 0.41, // Earth-like 23.5°
    radius: 0.72,
    initialAngle: 0.4,
  },
  {
    id: "sprinklr",
    name: "Sprinklr",
    worldType: "Ares Mars",
    years: "7 mos",
    roleEn: "Infographic Designer",
    roleDe: "Infografik- & Präsentationsdesigner",
    accentHex: "#f97316",
    orbitRadius: 6.1,
    eccentricity: 0.08,
    inclination: -0.11,
    orbitSpeed: 0.175,
    spinSpeed: 0.56,
    axialTilt: 0.44, // Mars-like 25.2°
    radius: 0.56,
    initialAngle: 2.05,
  },
  {
    id: "provise",
    name: "Provise",
    worldType: "Nebula Giant",
    years: "2.5 yrs",
    roleEn: "Senior Graphic Designer",
    roleDe: "Senior Grafikdesigner",
    accentHex: "#a855f7",
    orbitRadius: 8.6,
    eccentricity: 0.06,
    inclination: 0.12,
    orbitSpeed: 0.125,
    spinSpeed: 0.44,
    axialTilt: 0.38,
    radius: 0.84,
    initialAngle: 3.75,
  },
  {
    id: "williams-lea",
    name: "Williams Lea",
    worldType: "Cryo Ring World",
    years: "4+ yrs",
    roleEn: "Senior Documentation Specialist",
    roleDe: "Senior Dokumentenspezialist",
    accentHex: "#ec4899",
    orbitRadius: 11.1,
    eccentricity: 0.05,
    inclination: -0.09,
    orbitSpeed: 0.09,
    spinSpeed: 0.48,
    axialTilt: 0.34,
    radius: 0.68,
    initialAngle: 5.25,
  },
];

// Reusable math temporaries (zero GC in render loop)
const _vec3 = new THREE.Vector3();
const _targetCamPos = new THREE.Vector3();
const _targetLookAt = new THREE.Vector3();
const _planetWorldPos = new THREE.Vector3();
const _projVec = new THREE.Vector3();
const _raycaster = new THREE.Raycaster();
const _pointer = new THREE.Vector2();
const _dummy = new THREE.Object3D();

const DEFAULT_CAM_POS = new THREE.Vector3(0, 7.6, 15.8);
const DEFAULT_LOOK_AT = new THREE.Vector3(0, -0.35, 0);

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement("canvas");
    const gl = probeCanvas.getContext("webgl2") || probeCanvas.getContext("webgl");
    if (!gl) return true;
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || "");
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export default function ExperienceSolarVR() {
  const { t, language } = useLanguage();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasMountRef = useRef<HTMLDivElement>(null);
  const sunLabelRef = useRef<HTMLDivElement>(null);
  const planetLabelRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const [selectedPlanetId, setSelectedPlanetId] = useState<string | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isVRStereo, setIsVRStereo] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [dockExpanded, setDockExpanded] = useState(true);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  // Refs synced to animation loop without tearing down WebGL
  const selectedIdRef = useRef<string | null>(null);
  const isPausedRef = useRef(false);
  const isVRStereoRef = useRef(false);
  const userInteractingRef = useRef(false);
  const resetCameraTriggerRef = useRef(false);
  const isInViewRef = useRef(true);

  useEffect(() => {
    selectedIdRef.current = selectedPlanetId;
    if (selectedPlanetId) {
      userInteractingRef.current = false;
    }
  }, [selectedPlanetId]);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    isVRStereoRef.current = isVRStereo;
  }, [isVRStereo]);

  // Escape key exits fullscreen or deselects planet
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (isFullscreen) setIsFullscreen(false);
        else if (selectedIdRef.current) setSelectedPlanetId(null);
      } else if (e.key === "h" || e.key === "H") {
        if (
          document.activeElement?.tagName !== "INPUT" &&
          document.activeElement?.tagName !== "TEXTAREA"
        ) {
          setDockExpanded((prev) => !prev);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isFullscreen]);

  // Prevent body scroll while in immersive fullscreen mode
  useEffect(() => {
    if (!isFullscreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isFullscreen]);

  const handleResetView = useCallback(() => {
    setSelectedPlanetId(null);
    userInteractingRef.current = false;
    resetCameraTriggerRef.current = true;
  }, []);

  const handleJumpToExperience = useCallback(() => {
    if (isFullscreen) {
      setIsFullscreen(false);
    }
    window.setTimeout(() => {
      const el = document.getElementById("experience");
      el?.scrollIntoView({ behavior: "smooth" });
    }, 80);
  }, [isFullscreen]);

  useEffect(() => {
    const mount = canvasMountRef.current;
    if (!mount) return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: "high-performance",
        alpha: false,
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x04060e, 1);

    const initialW = Math.max(mount.clientWidth, 320);
    const initialH = Math.max(mount.clientHeight, 320);
    renderer.setSize(initialW, initialH, false);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    mount.appendChild(renderer.domElement);

    // Track disposable resources
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };
    const trackTex = <T extends THREE.Texture>(tex: T): T => {
      textures.push(tex);
      return tex;
    };

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x04060e);
    scene.fog = new THREE.FogExp2(0x04060e, 0.0095);

    // Mandatory RoomEnvironment PMREM for PBR specular richness
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.45;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(44, initialW / initialH, 0.1, 220);
    camera.position.copy(DEFAULT_CAM_POS);

    const stereoCamera = new THREE.StereoCamera();
    stereoCamera.eyeSep = 0.22;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.055;
    controls.enablePan = false;
    controls.minDistance = 4.2;
    controls.maxDistance = 28;
    controls.minPolarAngle = 0.25;
    controls.maxPolarAngle = Math.PI - 0.25;
    controls.target.copy(DEFAULT_LOOK_AT);
    controls.update();

    const onControlStart = () => {
      userInteractingRef.current = true;
      resetCameraTriggerRef.current = false;
    };
    controls.addEventListener("start", onControlStart);

    // =========================================================================
    // LIGHTING RIG (Warm solar core + subtle directional + cool cosmic rim)
    // =========================================================================
    const sunPointLight = new THREE.PointLight(0xffcf88, 65, 90, 1.55);
    sunPointLight.position.set(0, 0, 0);
    scene.add(sunPointLight);

    const keyDirLight = new THREE.DirectionalLight(0xffe0b2, 0.9);
    keyDirLight.position.set(8, 12, 10);
    scene.add(keyDirLight);

    const hemiLight = new THREE.HemisphereLight(0x4f7cff, 0x0b0f26, 0.48);
    scene.add(hemiLight);

    // =========================================================================
    // DEEP SPACE COSMIC NEBULA BACKDROP & MULTI-TEMPERATURE STARFIELD
    // =========================================================================
    const nebulaMat = trackMat(createNebulaBackdropMaterial());
    const nebulaSphere = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(95, 32, 24)),
      nebulaMat
    );
    scene.add(nebulaSphere);

    // Multi-color 3D Starfield
    const starCount = 1650;
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    const paletteStars = [
      new THREE.Color(0xffffff),
      new THREE.Color(0xcbdcff),
      new THREE.Color(0x93c5fd),
      new THREE.Color(0xfde68a),
      new THREE.Color(0xfdba74),
      new THREE.Color(0xe9d5ff),
    ];

    for (let i = 0; i < starCount; i++) {
      const r = 28 + Math.random() * 58;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.cos(phi);
      starPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

      const c = paletteStars[i % paletteStars.length];
      const brightness = 0.55 + Math.random() * 0.45;
      starColors[i * 3] = c.r * brightness;
      starColors[i * 3 + 1] = c.g * brightness;
      starColors[i * 3 + 2] = c.b * brightness;
    }

    const starGeo = trackGeo(new THREE.BufferGeometry());
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    starGeo.setAttribute("color", new THREE.BufferAttribute(starColors, 3));
    const starMat = trackMat(
      new THREE.PointsMaterial({
        size: 0.24,
        vertexColors: true,
        transparent: true,
        opacity: 0.92,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    // =========================================================================
    // CENTRAL STAR — THE SUN ("10+ YEARS EXPERIENCE") — Composite 6-Part Group
    // =========================================================================
    const sunGroup = new THREE.Group();
    scene.add(sunGroup);

    const sunPhotosphereMat = trackMat(createSunPhotosphereMaterial());
    const sunMesh = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(1.72, 48, 48)),
      sunPhotosphereMat
    );
    sunGroup.add(sunMesh);

    const sunCoronaMat = trackMat(createSunCoronaMaterial());
    const sunCorona = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(2.28, 36, 36)),
      sunCoronaMat
    );
    sunGroup.add(sunCorona);

    // Solar Plasma Prominence Loops (3 curved TubeGeometry arcs erupting from the surface)
    const prominenceMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0xff8c2e,
        transparent: true,
        opacity: 0.42,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const prominenceConfigs = [
      { rotY: 0.4, rotZ: 0.5, scale: 1.0 },
      { rotY: 2.5, rotZ: -0.65, scale: 0.92 },
      { rotY: 4.7, rotZ: 0.3, scale: 1.06 },
    ];
    prominenceConfigs.forEach((cfg) => {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(1.52, -0.55, 0),
        new THREE.Vector3(2.18, -0.18, 0.28),
        new THREE.Vector3(2.15, 0.26, -0.22),
        new THREE.Vector3(1.52, 0.58, 0),
      ]);
      const tubeGeo = trackGeo(new THREE.TubeGeometry(curve, 24, 0.038, 8, false));
      const arc = new THREE.Mesh(tubeGeo, prominenceMat);
      arc.rotation.set(0, cfg.rotY, cfg.rotZ);
      arc.scale.setScalar(cfg.scale);
      sunGroup.add(arc);
    });

    // Precision Holographic Orbital Gyro Rings around the Sun (brushed gold/titanium accent)
    const gyroRingMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xf5b963,
        metalness: 0.88,
        roughness: 0.24,
        emissive: 0x7c3e08,
        emissiveIntensity: 0.55,
        transparent: true,
        opacity: 0.65,
      })
    );
    const gyroRing1 = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(2.42, 0.014, 12, 96)),
      gyroRingMat
    );
    gyroRing1.rotation.x = Math.PI * 0.42;
    sunGroup.add(gyroRing1);

    const gyroRing2 = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(2.68, 0.01, 10, 96)),
      trackMat(
        new THREE.MeshStandardMaterial({
          color: 0x60a5fa,
          metalness: 0.82,
          roughness: 0.28,
          emissive: 0x1d4ed8,
          emissiveIntensity: 0.65,
          transparent: true,
          opacity: 0.45,
        })
      )
    );
    gyroRing2.rotation.set(Math.PI * 0.56, 0.4, 0.25);
    sunGroup.add(gyroRing2);

    // Anamorphic VFX Lens Flare Sprite anchored to the Sun
    const flareTex = trackTex(createFlareTexture());
    const flareMat = trackMat(
      new THREE.SpriteMaterial({
        map: flareTex,
        color: 0xffdfaa,
        transparent: true,
        opacity: 0.78,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const sunFlare = new THREE.Sprite(flareMat);
    sunFlare.scale.set(9.8, 5.2, 1);
    sunGroup.add(sunFlare);

    // =========================================================================
    // PROCEDURAL ASTEROID BELT (InstancedMesh between Mars/Sprinklr & Provise)
    // =========================================================================
    const asteroidCount = 150;
    const asteroidGeo = trackGeo(new THREE.DodecahedronGeometry(0.065, 0));
    const asteroidMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xb8b2a8,
        roughness: 0.88,
        metalness: 0.18,
      })
    );
    const asteroidBelt = new THREE.InstancedMesh(asteroidGeo, asteroidMat, asteroidCount);
    asteroidBelt.frustumCulled = false;

    const asteroidAngles = new Float32Array(asteroidCount);
    const asteroidRadii = new Float32Array(asteroidCount);
    const asteroidY = new Float32Array(asteroidCount);
    const asteroidSpeeds = new Float32Array(asteroidCount);
    const asteroidScales = new Float32Array(asteroidCount);
    const asteroidRot = new Float32Array(asteroidCount * 3);
    const tempColor = new THREE.Color();

    for (let i = 0; i < asteroidCount; i++) {
      asteroidAngles[i] = Math.random() * Math.PI * 2;
      asteroidRadii[i] = 7.05 + Math.random() * 0.82;
      asteroidY[i] = (Math.random() - 0.5) * 0.55;
      asteroidSpeeds[i] = 0.055 + Math.random() * 0.05;
      asteroidScales[i] = 0.55 + Math.random() * 1.15;
      asteroidRot[i * 3] = Math.random() * Math.PI;
      asteroidRot[i * 3 + 1] = Math.random() * Math.PI;
      asteroidRot[i * 3 + 2] = Math.random() * Math.PI;

      const shade = 0.52 + Math.random() * 0.36;
      tempColor.setRGB(shade * 1.05, shade * 0.96, shade * 0.88);
      asteroidBelt.setColorAt(i, tempColor);
    }
    if (asteroidBelt.instanceColor) asteroidBelt.instanceColor.needsUpdate = true;
    scene.add(asteroidBelt);

    // =========================================================================
    // 4 COMPOSITE ORBITING PLANETS (Earth, Mars, Ringed Gas Giant, Ice Giant)
    // =========================================================================
    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const moonTex = trackTex(createMoonTexture(maxAnisotropy));

    interface PlanetRuntime {
      spec: PlanetSpec;
      orbitGroup: THREE.Group;
      planetGroup: THREE.Group;
      spinMesh: THREE.Mesh;
      cloudMesh?: THREE.Mesh;
      moonPivot?: THREE.Group;
      moonPivot2?: THREE.Group;
      hitProxy: THREE.Mesh;
      angle: number;
    }

    const planetRuntimes: PlanetRuntime[] = [];
    const hitProxies: THREE.Mesh[] = [];

    PLANET_SPECS.forEach((spec) => {
      // Inclined Orbital Plane Group
      const orbitGroup = new THREE.Group();
      orbitGroup.rotation.x = spec.inclination;
      orbitGroup.rotation.z = spec.inclination * 0.45;
      scene.add(orbitGroup);

      // Luminous Elliptical Orbital Track
      const orbitPoints: THREE.Vector3[] = [];
      const segments = 128;
      const a = spec.orbitRadius;
      const b = spec.orbitRadius * (1 - spec.eccentricity);
      for (let s = 0; s <= segments; s++) {
        const theta = (s / segments) * Math.PI * 2;
        orbitPoints.push(new THREE.Vector3(Math.cos(theta) * a, 0, Math.sin(theta) * b));
      }
      const orbitLineGeo = trackGeo(new THREE.BufferGeometry().setFromPoints(orbitPoints));
      const orbitLineMat = trackMat(
        new THREE.LineBasicMaterial({
          color: new THREE.Color(spec.accentHex),
          transparent: true,
          opacity: 0.34,
        })
      );
      const orbitLine = new THREE.LineLoop(orbitLineGeo, orbitLineMat);
      orbitGroup.add(orbitLine);

      // Composite Planet Assembly
      const planetGroup = new THREE.Group();
      planetGroup.rotation.z = spec.axialTilt;
      orbitGroup.add(planetGroup);

      let surfaceMat: THREE.MeshStandardMaterial;
      let cloudMesh: THREE.Mesh | undefined;
      let moonPivot: THREE.Group | undefined;
      let moonPivot2: THREE.Group | undefined;

      if (spec.id === "hubbell") {
        // Earth-like Azure World
        const earth = createEarthTextures(maxAnisotropy);
        trackTex(earth.map);
        trackTex(earth.bumpMap);
        trackTex(earth.cloudMap);

        surfaceMat = trackMat(
          new THREE.MeshStandardMaterial({
            map: earth.map,
            bumpMap: earth.bumpMap,
            bumpScale: 0.045,
            roughness: 0.52,
            metalness: 0.14,
          })
        );

        // Swirling cloud sphere
        cloudMesh = new THREE.Mesh(
          trackGeo(new THREE.SphereGeometry(spec.radius * 1.028, 36, 36)),
          trackMat(
            new THREE.MeshStandardMaterial({
              map: earth.cloudMap,
              transparent: true,
              opacity: 0.82,
              depthWrite: false,
              roughness: 0.9,
              metalness: 0.0,
            })
          )
        );
        planetGroup.add(cloudMesh);

        // Atmospheric Rayleigh blue halo
        const atmo = new THREE.Mesh(
          trackGeo(new THREE.SphereGeometry(spec.radius * 1.12, 32, 32)),
          trackMat(createAtmosphereMaterial(0x38bdf8, 0.9))
        );
        planetGroup.add(atmo);

        // Orbiting Lunar Moon
        moonPivot = new THREE.Group();
        moonPivot.rotation.z = 0.16;
        const moon = new THREE.Mesh(
          trackGeo(new THREE.SphereGeometry(0.16, 20, 20)),
          trackMat(
            new THREE.MeshStandardMaterial({
              map: moonTex,
              roughness: 0.92,
              metalness: 0.04,
            })
          )
        );
        moon.position.set(spec.radius * 1.82, 0.08, 0);
        moonPivot.add(moon);
        planetGroup.add(moonPivot);
      } else if (spec.id === "sprinklr") {
        // Mars-like Crimson & Ochre World
        const mars = createMarsTextures(maxAnisotropy);
        trackTex(mars.map);
        trackTex(mars.bumpMap);

        surfaceMat = trackMat(
          new THREE.MeshStandardMaterial({
            map: mars.map,
            bumpMap: mars.bumpMap,
            bumpScale: 0.06,
            roughness: 0.84,
            metalness: 0.06,
          })
        );

        // Dusty amber-crimson atmospheric halo
        const atmo = new THREE.Mesh(
          trackGeo(new THREE.SphereGeometry(spec.radius * 1.13, 32, 32)),
          trackMat(createAtmosphereMaterial(0xfb923c, 0.72))
        );
        planetGroup.add(atmo);

        // Twin Martian Moonlets (Phobos & Deimos style)
        moonPivot = new THREE.Group();
        const phobos = new THREE.Mesh(
          trackGeo(new THREE.DodecahedronGeometry(0.085, 1)),
          trackMat(new THREE.MeshStandardMaterial({ map: moonTex, roughness: 0.95 }))
        );
        phobos.position.set(spec.radius * 1.65, 0.06, 0);
        moonPivot.add(phobos);
        planetGroup.add(moonPivot);

        moonPivot2 = new THREE.Group();
        moonPivot2.rotation.x = 0.3;
        const deimos = new THREE.Mesh(
          trackGeo(new THREE.DodecahedronGeometry(0.06, 0)),
          trackMat(new THREE.MeshStandardMaterial({ map: moonTex, roughness: 0.95 }))
        );
        deimos.position.set(-spec.radius * 2.05, -0.05, 0);
        moonPivot2.add(deimos);
        planetGroup.add(moonPivot2);
      } else if (spec.id === "provise") {
        // Ringed Amethyst / Cobalt Gas Giant
        const giant = createGasGiantTextures(
          maxAnisotropy,
          [
            [36, 24, 86],
            [78, 48, 156],
            [144, 92, 224],
            [196, 152, 245],
            [72, 92, 186],
          ],
          808
        );
        trackTex(giant.map);

        surfaceMat = trackMat(
          new THREE.MeshStandardMaterial({
            map: giant.map,
            roughness: 0.56,
            metalness: 0.12,
          })
        );

        // Multi-band translucent planetary ring
        const ringGeo = trackGeo(
          new THREE.RingGeometry(spec.radius * 1.32, spec.radius * 2.28, 72)
        );
        // Map UVs radially so linear gradient flows inner -> outer
        const posAttr = ringGeo.attributes.position;
        const uvAttr = ringGeo.attributes.uv;
        const innerR = spec.radius * 1.32;
        const outerR = spec.radius * 2.28;
        for (let i = 0; i < posAttr.count; i++) {
          const rx = posAttr.getX(i);
          const ry = posAttr.getY(i);
          const dist = Math.sqrt(rx * rx + ry * ry);
          const u = (dist - innerR) / (outerR - innerR);
          uvAttr.setXY(i, u, 0.5);
        }
        const ringTex = trackTex(
          createPlanetaryRingTexture(
            "rgba(192,132,252,0.72)",
            "rgba(129,140,248,0.52)",
            "rgba(233,213,255,0.78)",
            maxAnisotropy
          )
        );
        const ringMesh = new THREE.Mesh(
          ringGeo,
          trackMat(
            new THREE.MeshStandardMaterial({
              map: ringTex,
              transparent: true,
              opacity: 0.88,
              side: THREE.DoubleSide,
              depthWrite: false,
              roughness: 0.65,
              metalness: 0.25,
            })
          )
        );
        ringMesh.rotation.x = Math.PI / 2;
        planetGroup.add(ringMesh);

        const atmo = new THREE.Mesh(
          trackGeo(new THREE.SphereGeometry(spec.radius * 1.1, 32, 32)),
          trackMat(createAtmosphereMaterial(0xc084fc, 0.78))
        );
        planetGroup.add(atmo);
      } else {
        // Williams Lea — Rose-Gold & Twilight Ice Giant
        const ice = createGasGiantTextures(
          maxAnisotropy,
          [
            [72, 18, 64],
            [158, 36, 108],
            [236, 72, 153],
            [249, 168, 212],
            [56, 118, 178],
          ],
          919
        );
        trackTex(ice.map);

        surfaceMat = trackMat(
          new THREE.MeshStandardMaterial({
            map: ice.map,
            roughness: 0.44,
            metalness: 0.18,
          })
        );

        // Tilted luminous ice ring
        const iceRingGeo = trackGeo(
          new THREE.RingGeometry(spec.radius * 1.35, spec.radius * 1.88, 64)
        );
        const posAttr = iceRingGeo.attributes.position;
        const uvAttr = iceRingGeo.attributes.uv;
        const innerR = spec.radius * 1.35;
        const outerR = spec.radius * 1.88;
        for (let i = 0; i < posAttr.count; i++) {
          const rx = posAttr.getX(i);
          const ry = posAttr.getY(i);
          const u = (Math.sqrt(rx * rx + ry * ry) - innerR) / (outerR - innerR);
          uvAttr.setXY(i, u, 0.5);
        }
        const iceRingTex = trackTex(
          createPlanetaryRingTexture(
            "rgba(244,114,182,0.68)",
            "rgba(103,232,249,0.48)",
            "rgba(251,207,232,0.75)",
            maxAnisotropy
          )
        );
        const iceRing = new THREE.Mesh(
          iceRingGeo,
          trackMat(
            new THREE.MeshStandardMaterial({
              map: iceRingTex,
              transparent: true,
              opacity: 0.78,
              side: THREE.DoubleSide,
              depthWrite: false,
              roughness: 0.4,
              metalness: 0.35,
            })
          )
        );
        iceRing.rotation.x = Math.PI / 2;
        planetGroup.add(iceRing);

        const atmo = new THREE.Mesh(
          trackGeo(new THREE.SphereGeometry(spec.radius * 1.12, 32, 32)),
          trackMat(createAtmosphereMaterial(0xf472b6, 0.82))
        );
        planetGroup.add(atmo);

        // Orbiting Ice Moon
        moonPivot = new THREE.Group();
        const iceMoon = new THREE.Mesh(
          trackGeo(new THREE.SphereGeometry(0.14, 18, 18)),
          trackMat(
            new THREE.MeshStandardMaterial({
              map: moonTex,
              color: 0xe0f2fe,
              roughness: 0.45,
              metalness: 0.25,
            })
          )
        );
        iceMoon.position.set(spec.radius * 2.15, 0.12, 0);
        moonPivot.add(iceMoon);
        planetGroup.add(moonPivot);
      }

      const spinMesh = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(spec.radius, 42, 42)),
        surfaceMat
      );
      planetGroup.add(spinMesh);

      // Slightly larger invisible hit proxy sphere for forgiving clicks/taps
      const hitProxy = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(spec.radius * 1.45, 16, 16)),
        trackMat(new THREE.MeshBasicMaterial({ visible: false }))
      );
      hitProxy.userData.planetId = spec.id;
      planetGroup.add(hitProxy);
      hitProxies.push(hitProxy);

      planetRuntimes.push({
        spec,
        orbitGroup,
        planetGroup,
        spinMesh,
        cloudMesh,
        moonPivot,
        moonPivot2,
        hitProxy,
        angle: spec.initialAngle,
      });
    });

    // Pre-warm shaders on GPU
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // =========================================================================
    // POINTER RAYCASTING (Click Planet to Focus) & SUBTLE VR PARALLAX
    // =========================================================================
    let pointerDownX = 0;
    let pointerDownY = 0;
    let lastHoverCheck = 0;

    const getCanvasCoords = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      _pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (e: PointerEvent) => {
      pointerDownX = e.clientX;
      pointerDownY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      const moved = Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY);
      if (moved > 7 || isVRStereoRef.current) return;
      getCanvasCoords(e);
      _raycaster.setFromCamera(_pointer, camera);
      const hits = _raycaster.intersectObjects(hitProxies, false);
      if (hits.length > 0) {
        const hitId = hits[0].object.userData.planetId as string;
        setSelectedPlanetId((prev) => (prev === hitId ? null : hitId));
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isVRStereoRef.current) return;
      const now = performance.now();
      if (now - lastHoverCheck < 50) return;
      lastHoverCheck = now;
      getCanvasCoords(e);
      _raycaster.setFromCamera(_pointer, camera);
      const hits = _raycaster.intersectObjects(hitProxies, false);
      renderer.domElement.style.cursor = hits.length > 0 ? "pointer" : "grab";
    };

    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("pointerup", onPointerUp);
    renderer.domElement.addEventListener("pointermove", onPointerMove);

    // WebGL context loss guard
    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };
    const onContextRestored = () => {
      setWebglUnavailable(false);
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);
    renderer.domElement.addEventListener("webglcontextrestored", onContextRestored);

    // Responsive ResizeObserver
    let width = initialW;
    let height = initialH;
    const handleResize = () => {
      if (!mount) return;
      const w = Math.max(mount.clientWidth, 1);
      const h = Math.max(mount.clientHeight, 1);
      width = w;
      height = h;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(mount);

    // IntersectionObserver to pause rendering when scrolled off-screen
    const io = new IntersectionObserver(
      (entries) => {
        isInViewRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(mount);

    // =========================================================================
    // CONTINUOUS VFX ANIMATION LOOP (with Software WebGL afterDraw pacing)
    // =========================================================================
    let frameId = 0;
    let disposed = false;
    let prevTime = performance.now();
    let elapsedSim = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (gl && typeof gl.fenceSync === "function") {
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
      } else {
        frameId = window.setTimeout(cb, 90);
      }
    }

    const updateProjectedLabels = () => {
      const hideLabels = isVRStereoRef.current;

      // Project central Sun crest
      if (sunLabelRef.current) {
        if (hideLabels) {
          sunLabelRef.current.style.opacity = "0";
        } else {
          _projVec.set(0, 0, 0).project(camera);
          const visible = _projVec.z < 1 && _projVec.z > -1;
          const sx = (_projVec.x * 0.5 + 0.5) * width;
          const sy = (-_projVec.y * 0.5 + 0.5) * height;
          sunLabelRef.current.style.transform = `translate3d(${sx}px, ${sy}px, 0) translate(-50%, -50%)`;
          sunLabelRef.current.style.opacity =
            visible && !selectedIdRef.current ? "1" : visible ? "0.28" : "0";
        }
      }

      // Project each orbiting planet label
      planetRuntimes.forEach((pr) => {
        const el = planetLabelRefs.current[pr.spec.id];
        if (!el) return;
        if (hideLabels) {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          return;
        }
        pr.planetGroup.getWorldPosition(_projVec);
        _projVec.y += pr.spec.radius + 0.52;
        _projVec.project(camera);

        const inFront = _projVec.z < 1 && _projVec.z > -1;
        const sx = (_projVec.x * 0.5 + 0.5) * width;
        const sy = (-_projVec.y * 0.5 + 0.5) * height;
        const inBounds = sx > 28 && sx < width - 28 && sy > 24 && sy < height - 56;

        if (inFront && inBounds) {
          // Subtle depth scaling
          const depthScale = THREE.MathUtils.clamp(1.18 - _projVec.z * 0.22, 0.85, 1.08);
          el.style.transform = `translate3d(${sx}px, ${sy}px, 0) translate(-50%, -100%) scale(${depthScale.toFixed(3)})`;
          el.style.opacity = "1";
          el.style.pointerEvents = "auto";
        } else {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
        }
      });
    };

    const tick = () => {
      if (disposed) return;

      const now = performance.now();
      const dt = Math.min((now - prevTime) / 1000, 0.1);
      prevTime = now;

      if (!isInViewRef.current) {
        frameId = window.setTimeout(tick, 180);
        return;
      }

      const simDt = isPausedRef.current ? 0 : dt;
      elapsedSim += simDt;

      // Animate Sun photosphere, corona, gyro rings, and nebula
      sunPhotosphereMat.uniforms.uTime.value = elapsedSim;
      sunCoronaMat.uniforms.uTime.value = elapsedSim;
      nebulaMat.uniforms.uTime.value = elapsedSim;
      sunMesh.rotation.y += simDt * 0.14;
      gyroRing1.rotation.z += simDt * 0.18;
      gyroRing2.rotation.y -= simDt * 0.14;
      starField.rotation.y += simDt * 0.008;

      // Subtle breathing pulse on solar lens flare
      const flarePulse = 1 + Math.sin(elapsedSim * 2.1) * 0.05;
      sunFlare.scale.set(9.8 * flarePulse, 5.2 * flarePulse, 1);

      // Update orbiting planets & rolling axial spin
      let focusedRuntime: PlanetRuntime | null = null;
      for (let i = 0; i < planetRuntimes.length; i++) {
        const pr = planetRuntimes[i];
        const isSelected = selectedIdRef.current === pr.spec.id;
        // Slow down orbital drift subtly when focused for comfortable cinematic inspection
        const speedMult = isSelected ? 0.22 : 1.0;
        pr.angle += pr.spec.orbitSpeed * simDt * speedMult;

        const a = pr.spec.orbitRadius;
        const b = pr.spec.orbitRadius * (1 - pr.spec.eccentricity);
        pr.planetGroup.position.set(Math.cos(pr.angle) * a, 0, Math.sin(pr.angle) * b);

        // Planetary rolling axial rotation
        pr.spinMesh.rotation.y += pr.spec.spinSpeed * simDt;
        if (pr.cloudMesh) {
          pr.cloudMesh.rotation.y += pr.spec.spinSpeed * 1.28 * simDt;
        }
        if (pr.moonPivot) {
          pr.moonPivot.rotation.y += 1.15 * simDt;
        }
        if (pr.moonPivot2) {
          pr.moonPivot2.rotation.y -= 0.78 * simDt;
        }

        if (isSelected) focusedRuntime = pr;
      }

      // Update Asteroid Belt instances (zero GC)
      for (let i = 0; i < asteroidCount; i++) {
        asteroidAngles[i] += asteroidSpeeds[i] * simDt;
        const r = asteroidRadii[i];
        _dummy.position.set(
          Math.cos(asteroidAngles[i]) * r,
          asteroidY[i],
          Math.sin(asteroidAngles[i]) * r * 0.96
        );
        _dummy.rotation.set(
          asteroidRot[i * 3] + elapsedSim * 0.35,
          asteroidRot[i * 3 + 1] + elapsedSim * 0.42,
          asteroidRot[i * 3 + 2]
        );
        _dummy.scale.setScalar(asteroidScales[i]);
        _dummy.updateMatrix();
        asteroidBelt.setMatrixAt(i, _dummy.matrix);
      }
      asteroidBelt.instanceMatrix.needsUpdate = true;

      // Smooth cinematic camera choreography
      if (focusedRuntime) {
        focusedRuntime.planetGroup.getWorldPosition(_planetWorldPos);
        // Position camera slightly outside and above the planet, looking back toward the planet + Sun
        _vec3.copy(_planetWorldPos).normalize();
        const dist = focusedRuntime.spec.radius * 4.4 + 1.8;
        _targetCamPos.copy(_planetWorldPos).addScaledVector(_vec3, dist);
        _targetCamPos.y += focusedRuntime.spec.radius * 1.45 + 0.65;

        if (!userInteractingRef.current) {
          camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetCamPos.x, 3.8, dt);
          camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetCamPos.y, 3.8, dt);
          camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetCamPos.z, 3.8, dt);
        }
        controls.target.x = THREE.MathUtils.damp(controls.target.x, _planetWorldPos.x, 5.5, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _planetWorldPos.y, 5.5, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _planetWorldPos.z, 5.5, dt);
      } else if (resetCameraTriggerRef.current) {
        camera.position.x = THREE.MathUtils.damp(camera.position.x, DEFAULT_CAM_POS.x, 4.2, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, DEFAULT_CAM_POS.y, 4.2, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, DEFAULT_CAM_POS.z, 4.2, dt);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, DEFAULT_LOOK_AT.x, 4.8, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, DEFAULT_LOOK_AT.y, 4.8, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, DEFAULT_LOOK_AT.z, 4.8, dt);
        if (
          camera.position.distanceTo(DEFAULT_CAM_POS) < 0.08 &&
          controls.target.distanceTo(DEFAULT_LOOK_AT) < 0.05
        ) {
          resetCameraTriggerRef.current = false;
        }
      }

      controls.update();

      // Render: Cinema 3D Single View OR Stereoscopic Side-by-Side VR View
      if (isVRStereoRef.current) {
        const halfW = Math.floor(width / 2);
        camera.aspect = halfW / height;
        camera.updateProjectionMatrix();
        stereoCamera.update(camera);

        renderer.setScissorTest(true);
        renderer.setScissor(0, 0, halfW, height);
        renderer.setViewport(0, 0, halfW, height);
        renderer.render(scene, stereoCamera.cameraL);

        renderer.setScissor(halfW, 0, width - halfW, height);
        renderer.setViewport(halfW, 0, width - halfW, height);
        renderer.render(scene, stereoCamera.cameraR);
        renderer.setScissorTest(false);
      } else {
        if (Math.abs(camera.aspect - width / height) > 0.002) {
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
        }
        renderer.setScissorTest(false);
        renderer.setViewport(0, 0, width, height);
        renderer.render(scene, camera);
      }

      updateProjectedLabels();

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      io.disconnect();
      controls.removeEventListener("start", onControlStart);
      controls.dispose();
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      renderer.domElement.removeEventListener("webglcontextrestored", onContextRestored);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((tex) => tex.dispose());
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  const selectedPlanet = PLANET_SPECS.find((p) => p.id === selectedPlanetId) ?? null;
  const experienceWords = t("about.stats.experience").split(" ");

  return (
    <div
      ref={wrapperRef}
      className={
        isFullscreen
          ? "fixed inset-0 z-[100] bg-[#04060e] flex flex-col"
          : "relative w-full aspect-square sm:aspect-[4/3] lg:aspect-square max-h-[560px] rounded-3xl overflow-hidden border border-white/10 bg-[#04060e] shadow-2xl select-none"
      }
    >
      {/* Dedicated isolated WebGL canvas mount */}
      <div
        ref={canvasMountRef}
        className="w-full h-full relative"
        aria-label="Interactive 3D VR Solar System of 10+ Years Experience"
      />

      {/* Graceful WebGL Fallback */}
      {webglUnavailable && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#060919] via-[#0b1026] to-[#1a0d2e]">
          <div className="text-4xl font-bold text-amber-300 mb-1">10+</div>
          <div className="text-xs tracking-widest uppercase text-neutral-300 mb-6">
            {t("about.stats.experience")}
          </div>
          <div className="flex flex-wrap justify-center gap-3 text-sm text-neutral-300">
            {PLANET_SPECS.map((p) => (
              <span key={p.id} className="px-3 py-1 rounded-lg bg-white/5 border border-white/10">
                {p.name} · {p.years}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Subtle VR Stereo Lens Divider Overlay when Stereo Mode is active */}
      {isVRStereo && (
        <div className="pointer-events-none absolute inset-0 z-10 flex">
          <div className="w-1/2 h-full border-r border-white/20 shadow-[inset_0_0_60px_rgba(0,0,0,0.85)]" />
          <div className="w-1/2 h-full shadow-[inset_0_0_60px_rgba(0,0,0,0.85)]" />
        </div>
      )}

      {/* Minimal Top-Left Interactive Hint */}
      <div className="pointer-events-none absolute top-4 left-4 z-20 flex items-center gap-2 text-[11px] font-medium text-neutral-300/90 bg-[#080b16]/80 border border-white/10 rounded-lg px-3 py-1.5">
        <span className="text-amber-300 font-semibold">VR 360°</span>
        <span aria-hidden="true" className="text-neutral-500">·</span>
        <span>
          {isVRStereo
            ? t("vr.stereoActive")
            : t("vr.dragHint")}
        </span>
      </div>

      {/* Projected 3D Center Crest on the Sun ("10+ YEARS EXPERIENCE") */}
      <div
        ref={sunLabelRef}
        className="pointer-events-none absolute top-0 left-0 z-10 text-center transition-opacity duration-300 will-change-transform"
        style={{ opacity: 0 }}
      >
        <div className="text-2xl sm:text-3xl font-black tracking-tight text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)] leading-none">
          10+
        </div>
        <div className="mt-1 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.18em] text-amber-100 drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] leading-tight">
          {experienceWords[0]}
          <br />
          {experienceWords.slice(1).join(" ")}
        </div>
      </div>

      {/* Projected 3D Floating Company Labels Tracking Each Orbiting Planet */}
      {PLANET_SPECS.map((planet) => {
        const isSelected = selectedPlanetId === planet.id;
        return (
          <button
            key={planet.id}
            ref={(el) => {
              planetLabelRefs.current[planet.id] = el;
            }}
            type="button"
            onClick={() =>
              setSelectedPlanetId((prev) => (prev === planet.id ? null : planet.id))
            }
            style={{ opacity: 0 }}
            className={`absolute top-0 left-0 z-20 px-2.5 py-1 rounded-lg border text-left transition-colors will-change-transform cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
              isSelected
                ? "bg-[#0a1024]/95 border-blue-400/70 text-white shadow-lg"
                : "bg-[#080b16]/82 border-white/15 text-neutral-100 hover:border-white/40"
            }`}
          >
            <div className="flex items-center gap-1.5 text-[11px] font-semibold leading-none">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: planet.accentHex }}
              />
              <span>{planet.name}</span>
              <span className="text-[10px] text-neutral-400 font-normal tabular-nums">
                {planet.years}
              </span>
            </div>
          </button>
        );
      })}

      {/* Compact Focused Planet Inspector Banner (sits cleanly above the bottom dock) */}
      {selectedPlanet && !isVRStereo && (
        <div
          className={`absolute left-1/2 -translate-x-1/2 z-30 w-[calc(100%-24px)] max-w-md bg-[#090d1c]/92 border border-white/15 rounded-xl px-4 py-3 flex items-center justify-between gap-3 transition-all duration-200 ${
            dockExpanded ? "bottom-[72px]" : "bottom-12"
          }`}
        >
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-neutral-400">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: selectedPlanet.accentHex }}
              />
              <span className="font-semibold text-white truncate">
                {selectedPlanet.name}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums shrink-0">{selectedPlanet.years}</span>
            </div>
            <p className="text-xs text-neutral-300 truncate mt-0.5">
              {language === "de" ? selectedPlanet.roleDe : selectedPlanet.roleEn}
            </p>
          </div>
          <button
            type="button"
            onClick={handleJumpToExperience}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            <span>{t("vr.viewStory")}</span>
            <ArrowDownRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Ergonomic Collapsible Bottom Control Dock (Zero Mid-Screen Occlusion, No backdrop-blur over WebGL) */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center max-w-[94%]">
        <button
          type="button"
          onClick={() => setDockExpanded((prev) => !prev)}
          aria-expanded={dockExpanded}
          className="mb-1 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#090d1c]/88 border border-white/12 text-[10px] font-medium text-neutral-300 hover:text-white hover:border-white/25 transition-colors cursor-pointer whitespace-nowrap"
        >
          {dockExpanded ? (
            <>
              <ChevronDown className="w-3 h-3" />
              <span>{t("vr.hideControls")}</span>
            </>
          ) : (
            <>
              <ChevronUp className="w-3 h-3" />
              <span>{t("vr.showControls")}</span>
            </>
          )}
        </button>

        {dockExpanded && (
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#090d1c]/90 border border-white/15 overflow-x-auto max-w-full">
            {/* Planet Focus Controls */}
            <button
              type="button"
              onClick={handleResetView}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                selectedPlanetId === null
                  ? "bg-blue-600 text-white"
                  : "text-neutral-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              {t("vr.allOrbits")}
            </button>

            {PLANET_SPECS.map((planet) => (
              <button
                key={planet.id}
                type="button"
                onClick={() =>
                  setSelectedPlanetId((prev) => (prev === planet.id ? null : planet.id))
                }
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  selectedPlanetId === planet.id
                    ? "bg-white text-neutral-950 font-semibold"
                    : "text-neutral-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                {planet.name}
              </button>
            ))}

            <div className="w-px h-4 bg-white/15 mx-0.5 shrink-0" />

            {/* Play / Pause */}
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              title={isPaused ? t("vr.play") : t("vr.pause")}
              aria-label={isPaused ? t("vr.play") : t("vr.pause")}
              className="p-1.5 rounded-lg text-neutral-300 hover:bg-white/10 hover:text-white cursor-pointer transition-colors shrink-0"
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>

            {/* Reset Camera */}
            <button
              type="button"
              onClick={handleResetView}
              title={t("vr.resetView")}
              aria-label={t("vr.resetView")}
              className="p-1.5 rounded-lg text-neutral-300 hover:bg-white/10 hover:text-white cursor-pointer transition-colors shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>

            {/* VR Stereo Split-Screen Mode */}
            <button
              type="button"
              onClick={() => setIsVRStereo((v) => !v)}
              title={t("vr.stereoToggle")}
              aria-pressed={isVRStereo}
              className={`inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-[11px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                isVRStereo
                  ? "bg-amber-500 text-neutral-950 font-semibold"
                  : "text-neutral-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Glasses className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">VR</span>
            </button>

            {/* Fullscreen Immersive Cinema Toggle */}
            <button
              type="button"
              onClick={() => setIsFullscreen((f) => !f)}
              title={isFullscreen ? t("vr.exitFullscreen") : t("vr.fullscreen")}
              aria-label={isFullscreen ? t("vr.exitFullscreen") : t("vr.fullscreen")}
              className="p-1.5 rounded-lg text-neutral-300 hover:bg-white/10 hover:text-white cursor-pointer transition-colors shrink-0"
            >
              {isFullscreen ? (
                <Minimize2 className="w-3.5 h-3.5" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
