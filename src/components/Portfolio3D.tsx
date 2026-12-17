import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Project } from '../data/projects';
import { ChevronLeft, ChevronRight, Eye, RotateCw } from 'lucide-react';

interface Portfolio3DProps {
  projects: Project[];
  selectedCategory: string;
  onSelectProject: (project: Project) => void;
}

// Pre-allocated scratch helpers (zero GC inside animation loop)
const _targetColor = new THREE.Color();
const _activeWhite = new THREE.Color(0xffffff);
const _dimmedSlate = new THREE.Color(0x525c70);
const _inactiveRim = new THREE.Color(0x232c3d);
const _pointerNdc = new THREE.Vector2();

function drawProceduralPosterArtwork(
  ctx: CanvasRenderingContext2D,
  project: Project,
  w: number,
  h: number
) {
  const accent = project.accentColor || '#D4FF3F';
  const secondary = project.secondaryColor || '#2563EB';

  // 1. Deep Studio Matte Background Gradient
  const bgGrad = ctx.createLinearGradient(0, 0, w, h);
  bgGrad.addColorStop(0, '#141923');
  bgGrad.addColorStop(0.55, '#0D1017');
  bgGrad.addColorStop(1, '#080A0E');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  // 2. Subtle Swiss Architectural Grid Lines
  ctx.strokeStyle = 'rgba(244, 244, 240, 0.06)';
  ctx.lineWidth = 2;
  const cols = 4;
  const rows = 5;
  for (let c = 1; c < cols; c++) {
    const x = (w / cols) * c;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let r = 1; r < rows; r++) {
    const y = (h / rows) * r;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // 3. Unique High-Impact Poster Artwork Composition per Project Category
  ctx.save();
  const motifType =
    project.category === 'Автобрандиране'
      ? 0
      : project.category === 'Светеща реклама'
      ? 1
      : project.category === 'Витрини & Интериор'
      ? project.id.includes('office')
        ? 5
        : 2
      : project.id.includes('latex')
      ? 3
      : 4;

  if (motifType === 0) {
    ctx.fillStyle = secondary;
    ctx.beginPath();
    ctx.moveTo(w * 0.35, 0);
    ctx.lineTo(w, 0);
    ctx.lineTo(w, h * 0.62);
    ctx.lineTo(w * 0.05, h * 0.85);
    ctx.closePath();
    ctx.globalAlpha = 0.22;
    ctx.fill();

    ctx.globalAlpha = 1;
    ctx.fillStyle = accent;
    for (let s = 0; s < 3; s++) {
      ctx.beginPath();
      const offset = s * 115;
      ctx.moveTo(w * 0.12 + offset, h * 0.56);
      ctx.lineTo(w * 0.32 + offset, h * 0.56);
      ctx.lineTo(w * 0.72 + offset, h * 0.14);
      ctx.lineTo(w * 0.52 + offset, h * 0.14);
      ctx.closePath();
      ctx.globalAlpha = s === 0 ? 0.92 : s === 1 ? 0.45 : 0.2;
      ctx.fill();
    }
  } else if (motifType === 1) {
    const glow = ctx.createRadialGradient(w * 0.62, h * 0.38, 20, w * 0.62, h * 0.38, 420);
    glow.addColorStop(0, accent);
    glow.addColorStop(0.45, secondary);
    glow.addColorStop(1, 'rgba(13,16,23,0)');
    ctx.fillStyle = glow;
    ctx.globalAlpha = 0.38;
    ctx.fillRect(0, 0, w, h);

    ctx.globalAlpha = 1;
    ctx.strokeStyle = accent;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(w * 0.62, h * 0.36, 220, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#F4F4F0';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(w * 0.62, h * 0.36, 155, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = accent;
    ctx.fillRect(w * 0.1, h * 0.22, 24, 340);
    ctx.fillStyle = secondary;
    ctx.fillRect(w * 0.145, h * 0.28, 12, 260);
  } else if (motifType === 2) {
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = i % 2 === 0 ? accent : secondary;
      ctx.globalAlpha = 0.12 + i * 0.03;
      ctx.fillRect(110 + i * 135, 160, 96, 520);
    }
    ctx.globalAlpha = 0.9;
    ctx.strokeStyle = accent;
    ctx.lineWidth = 5;
    ctx.strokeRect(210, 220, 600, 400);

    ctx.fillStyle = accent;
    ctx.globalAlpha = 0.22;
    ctx.beginPath();
    ctx.arc(w * 0.72, h * 0.42, 180, 0, Math.PI * 2);
    ctx.fill();
  } else if (motifType === 3) {
    ctx.fillStyle = accent;
    ctx.globalAlpha = 0.9;
    ctx.beginPath();
    ctx.arc(w * 0.52, h * 0.38, 230, Math.PI * 0.5, Math.PI * 1.5);
    ctx.fill();

    ctx.fillStyle = secondary;
    ctx.globalAlpha = 0.85;
    ctx.fillRect(w * 0.54, h * 0.19, 250, 460);

    ctx.globalAlpha = 0.75;
    ctx.strokeStyle = '#F4F4F0';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(w * 0.52, h * 0.38, 270, 0, Math.PI * 2);
    ctx.stroke();

    const swatches = ['#00FFFF', '#FF00AA', accent, '#F4F4F0'];
    swatches.forEach((col, sIdx) => {
      ctx.fillStyle = col;
      ctx.fillRect(92 + sIdx * 64, h * 0.57, 48, 20);
    });
  } else if (motifType === 4) {
    ctx.fillStyle = secondary;
    ctx.globalAlpha = 0.28;
    ctx.fillRect(w * 0.48, h * 0.13, 175, 510);
    ctx.fillStyle = accent;
    ctx.globalAlpha = 0.88;
    ctx.fillRect(w * 0.68, h * 0.18, 175, 460);

    ctx.fillStyle = '#0D1017';
    for (let y = 0; y < 5; y++) {
      ctx.fillRect(w * 0.68, h * 0.24 + y * 75, 175, 18);
    }

    ctx.strokeStyle = '#F4F4F0';
    ctx.lineWidth = 6;
    ctx.strokeRect(92, h * 0.24, 240, 240);
  } else {
    const prism = ctx.createLinearGradient(0, h * 0.15, w, h * 0.65);
    prism.addColorStop(0, '#D4FF3F');
    prism.addColorStop(0.5, '#60A5FA');
    prism.addColorStop(1, '#C084FC');
    ctx.fillStyle = prism;
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    ctx.moveTo(92, h * 0.55);
    ctx.lineTo(w * 0.42, h * 0.16);
    ctx.lineTo(w - 92, h * 0.24);
    ctx.lineTo(w * 0.65, h * 0.62);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#F4F4F0';
    ctx.lineWidth = 4;
    ctx.strokeRect(140, 200, w - 280, 420);
  }
  ctx.restore();
}

function drawPosterForegroundAndChrome(
  ctx: CanvasRenderingContext2D,
  project: Project,
  index: number,
  w: number,
  h: number,
  hasPhoto: boolean
) {
  const accent = project.accentColor || '#D4FF3F';
  const indexLabel = `${String(index + 1).padStart(2, '0')} / ${project.year}`;

  // Subtle bottom readability gradient covering only the lower ~32% behind the title
  const bottomFade = ctx.createLinearGradient(0, h * 0.66, 0, h);
  bottomFade.addColorStop(0, 'rgba(14, 15, 18, 0)');
  bottomFade.addColorStop(0.45, hasPhoto ? 'rgba(14, 15, 18, 0.82)' : 'rgba(11, 13, 18, 0.86)');
  bottomFade.addColorStop(1, 'rgba(8, 10, 14, 0.96)');
  ctx.fillStyle = bottomFade;
  ctx.fillRect(0, h * 0.66, w, h * 0.34);

  // Outer Architectural Frame Border
  ctx.strokeStyle = hasPhoto ? 'rgba(244, 244, 240, 0.22)' : 'rgba(244, 244, 240, 0.16)';
  ctx.lineWidth = 3;
  ctx.strokeRect(48, 48, w - 96, h - 96);

  // Top Bar: Signature Square Mark + Index/Year Tag
  ctx.fillStyle = accent;
  ctx.fillRect(88, 88, 56, 56);
  ctx.fillStyle = '#0E0F12';
  ctx.fillRect(106, 106, 20, 20);

  // Index / Year badge (top-right)
  ctx.fillStyle = 'rgba(14, 15, 18, 0.86)';
  ctx.fillRect(w - 300, 88, 212, 56);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2;
  ctx.strokeRect(w - 300, 88, 212, 56);

  ctx.fillStyle = accent;
  ctx.font = 'bold 28px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(indexLabel, w - 194, 117);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';

  // Accent divider bar
  ctx.fillStyle = accent;
  ctx.fillRect(88, h * 0.69, 110, 8);

  // Punchy Title (1-3 words, uppercase, oversized editorial display with auto-fit)
  const upperTitle = project.posterTitle.toUpperCase();
  const posterWords = upperTitle.split(' ');
  const maxTextW = w - 176;
  ctx.fillStyle = '#F4F4F0';

  const drawFittedLine = (text: string, x: number, y: number, baseSize: number) => {
    let fontSize = baseSize;
    ctx.font = `900 ${fontSize}px sans-serif`;
    while (ctx.measureText(text).width > maxTextW && fontSize > 52) {
      fontSize -= 2;
      ctx.font = `900 ${fontSize}px sans-serif`;
    }
    ctx.fillText(text, x, y);
  };

  const titleY = h * 0.785;
  ctx.font = '900 82px sans-serif';
  if (posterWords.length <= 1 || ctx.measureText(upperTitle).width <= maxTextW) {
    drawFittedLine(upperTitle, 88, titleY + 24, 82);
  } else {
    const splitIdx = posterWords.length <= 2 ? 1 : 2;
    const firstLine = posterWords.slice(0, splitIdx).join(' ');
    const secondLine = posterWords.slice(splitIdx).join(' ');
    drawFittedLine(firstLine, 88, titleY - 10, 78);
    drawFittedLine(secondLine, 88, titleY + 74, 78);
  }

  // Bottom minimal tag + studio mark
  ctx.fillStyle = '#CBD5E1';
  ctx.font = 'bold 24px monospace';
  ctx.fillText(project.tagline.toUpperCase(), 88, h - 98);

  ctx.fillStyle = accent;
  ctx.font = 'bold 22px monospace';
  ctx.textAlign = 'right';
  ctx.fillText('SQUARESPOT®', w - 88, h - 98);
  ctx.textAlign = 'left';

  // Subtle Diagonal Glossy Sheen only on procedural graphic posters (skip on real photos to keep colors true)
  if (!hasPhoto) {
    const sheen = ctx.createLinearGradient(0, 0, w * 0.8, h * 0.7);
    sheen.addColorStop(0, 'rgba(255, 255, 255, 0.08)');
    sheen.addColorStop(0.35, 'rgba(255, 255, 255, 0.02)');
    sheen.addColorStop(0.5, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, w, h);
  }
}

function createPosterTexture(
  project: Project,
  index: number,
  maxAnisotropy: number
): { texture: THREE.CanvasTexture; cancel: () => void } {
  const w = 1024;
  const h = 1280;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;

  if (!ctx) {
    return { texture, cancel: () => {} };
  }

  // Immediately render the procedural graphic poster so there is never a blank frame
  drawProceduralPosterArtwork(ctx, project, w, h);
  drawPosterForegroundAndChrome(ctx, project, index, w, h, false);
  texture.needsUpdate = true;

  let cancelled = false;
  const imageUrl = project.imageUrl?.trim();

  if (imageUrl) {
    const img = new Image();
    if (!imageUrl.startsWith('data:')) {
      img.crossOrigin = 'anonymous';
    }
    img.onload = () => {
      if (cancelled || img.naturalWidth === 0 || img.naturalHeight === 0) return;

      // Center-crop ("cover") scaling without stretching
      const imgAspect = img.naturalWidth / img.naturalHeight;
      const canvasAspect = w / h;
      let srcW = img.naturalWidth;
      let srcH = img.naturalHeight;
      let srcX = 0;
      let srcY = 0;

      if (imgAspect > canvasAspect) {
        srcW = img.naturalHeight * canvasAspect;
        srcX = (img.naturalWidth - srcW) * 0.5;
      } else {
        srcH = img.naturalWidth / canvasAspect;
        srcY = (img.naturalHeight - srcH) * 0.5;
      }

      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(img, srcX, srcY, srcW, srcH, 0, 0, w, h);
      drawPosterForegroundAndChrome(ctx, project, index, w, h, true);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.needsUpdate = true;
    };
    img.onerror = () => {
      // Automatic fallback: keep the procedural graphic poster already drawn
    };
    img.src = imageUrl;
  }

  return {
    texture,
    cancel: () => {
      cancelled = true;
    },
  };
}

interface CardRig {
  group: THREE.Group;
  frontMat: THREE.MeshStandardMaterial;
  rimMat: THREE.MeshPhysicalMaterial;
  edgeLineMat: THREE.LineBasicMaterial;
  edgeBorderMat: THREE.MeshBasicMaterial;
  accentColor: THREE.Color;
  hitMesh: THREE.Mesh;
  index: number;
}

export const Portfolio3D: React.FC<Portfolio3DProps> = ({
  projects,
  selectedCategory,
  onSelectProject,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const filteredProjects =
    selectedCategory === 'Всички'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    setActiveIndex(0);
  }, [selectedCategory]);

  const safeIndex = activeIndex < filteredProjects.length ? activeIndex : 0;
  const activeProject = filteredProjects[safeIndex] || filteredProjects[0];

  // Keep reactive state accessible inside persistent WebGL loop without recreating renderer
  const activeIndexRef = useRef(safeIndex);
  activeIndexRef.current = safeIndex;

  const projectsRef = useRef(filteredProjects);
  projectsRef.current = filteredProjects;

  const onSelectProjectRef = useRef(onSelectProject);
  onSelectProjectRef.current = onSelectProject;

  const cardRigsRef = useRef<CardRig[]>([]);
  const rebuildCardsFnRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const isSoftwareGl = (() => {
      const gl = document.createElement('canvas').getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0E0F12);
    scene.fog = new THREE.FogExp2(0x0E0F12, 0.045);

    const width = container.clientWidth || 900;
    const height = container.clientHeight || 620;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
    camera.position.set(0, 0.05, 8.6);
    camera.lookAt(0, 0.35, 0);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.98;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    // Studio Environment Map (RoomEnvironment) for metallic frame edges
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    // Subtle Studio Fill & Soft Edge Rim Lighting (low frontal intensity so photos stay true)
    const hemiLight = new THREE.HemisphereLight(0xe2e8f0, 0x0b0f17, 0.55);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 0.9);
    keyLight.position.set(4.5, 7, 5);
    keyLight.castShadow = !isSoftwareGl;
    if (keyLight.castShadow) {
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.left = -8;
      keyLight.shadow.camera.right = 8;
      keyLight.shadow.camera.top = 6;
      keyLight.shadow.camera.bottom = -6;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x60a5fa, 1.4);
    rimLight.position.set(-5.5, 3, -4.5);
    scene.add(rimLight);

    const backRimLight = new THREE.DirectionalLight(0xd4ff3f, 0.65);
    backRimLight.position.set(4, -2, -5);
    scene.add(backRimLight);

    // Stage Group shifted slightly upward so centerpiece sits cleanly above bottom bar
    const stageGroup = new THREE.Group();
    stageGroup.position.y = 0.72;
    scene.add(stageGroup);

    // Shared geometries across composite poster slabs
    const posterPlateGeo = new THREE.PlaneGeometry(2.38, 2.98);
    const frameBodyGeo = new THREE.BoxGeometry(2.56, 3.16, 0.14);
    const topBottomBarGeo = new THREE.BoxGeometry(2.6, 0.05, 0.17);
    const cornerBracketGeo = new THREE.BoxGeometry(0.14, 0.14, 0.18);

    // Crisp outer perimeter outline geometries (#D4FF3F edge-only frame)
    const edgeBoxGeo = new THREE.BoxGeometry(2.64, 3.24, 0.19);
    const edgeOutlineGeo = new THREE.EdgesGeometry(edgeBoxGeo);
    edgeBoxGeo.dispose();

    const outerW = 2.64;
    const outerH = 3.24;
    const innerW = 2.58;
    const innerH = 3.18;
    const perimeterShape = new THREE.Shape();
    perimeterShape.moveTo(-outerW / 2, -outerH / 2);
    perimeterShape.lineTo(outerW / 2, -outerH / 2);
    perimeterShape.lineTo(outerW / 2, outerH / 2);
    perimeterShape.lineTo(-outerW / 2, outerH / 2);
    perimeterShape.closePath();

    const innerHole = new THREE.Path();
    innerHole.moveTo(-innerW / 2, -innerH / 2);
    innerHole.lineTo(-innerW / 2, innerH / 2);
    innerHole.lineTo(innerW / 2, innerH / 2);
    innerHole.lineTo(innerW / 2, -innerH / 2);
    innerHole.closePath();
    perimeterShape.holes.push(innerHole);

    const edgeBorderGeo = new THREE.ShapeGeometry(perimeterShape);

    const sharedFrameMat = new THREE.MeshPhysicalMaterial({
      color: 0x151b26,
      roughness: 0.35,
      metalness: 0.85,
      clearcoat: 0.4,
    });

    const disposableResources: {
      textures: THREE.Texture[];
      materials: THREE.Material[];
      cancels: (() => void)[];
    } = {
      textures: [],
      materials: [],
      cancels: [],
    };

    const clearCards = () => {
      disposableResources.cancels.forEach((cancel) => cancel());
      cardRigsRef.current.forEach((rig) => {
        stageGroup.remove(rig.group);
      });
      cardRigsRef.current = [];
      disposableResources.textures.forEach((t) => t.dispose());
      disposableResources.materials.forEach((m) => m.dispose());
      disposableResources.textures = [];
      disposableResources.materials = [];
      disposableResources.cancels = [];
    };

    const buildCards = () => {
      clearCards();
      const list = projectsRef.current;

      list.forEach((proj, idx) => {
        const cardGroup = new THREE.Group();
        const { texture: posterTex, cancel } = createPosterTexture(proj, idx, maxAnisotropy);
        disposableResources.textures.push(posterTex);
        disposableResources.cancels.push(cancel);

        // Part 1: Matte poster/photo artwork face (zero milky specular glare)
        const frontMat = new THREE.MeshStandardMaterial({
          map: posterTex,
          color: idx === activeIndexRef.current ? 0xffffff : 0x525c70,
          roughness: 0.9,
          metalness: 0.0,
          envMapIntensity: 0.12,
        });
        disposableResources.materials.push(frontMat);

        const frontPlate = new THREE.Mesh(posterPlateGeo, frontMat);
        frontPlate.position.z = 0.075;
        cardGroup.add(frontPlate);

        // Part 2: Brushed anodized aluminum chassis slab
        const chassis = new THREE.Mesh(frameBodyGeo, sharedFrameMat);
        chassis.castShadow = !isSoftwareGl;
        chassis.receiveShadow = !isSoftwareGl;
        cardGroup.add(chassis);

        // Part 3 & 4: Top & Bottom Accent Trim Bars
        const accentColor = new THREE.Color(proj.accentColor || '#D4FF3F');
        const rimMat = new THREE.MeshPhysicalMaterial({
          color: idx === activeIndexRef.current ? accentColor : _inactiveRim,
          emissive: idx === activeIndexRef.current ? accentColor : new THREE.Color(0x000000),
          emissiveIntensity: idx === activeIndexRef.current ? 0.18 : 0,
          roughness: 0.2,
          metalness: 0.9,
        });
        disposableResources.materials.push(rimMat);

        const topBar = new THREE.Mesh(topBottomBarGeo, rimMat);
        topBar.position.y = 1.58;
        cardGroup.add(topBar);

        const bottomBar = new THREE.Mesh(topBottomBarGeo, rimMat);
        bottomBar.position.y = -1.58;
        cardGroup.add(bottomBar);

        // Parts 5–8: 4 Corner Square Mounting Brackets (Squarespot signature motif)
        const bracketOffsets: [number, number][] = [
          [-1.24, 1.54],
          [1.24, 1.54],
          [-1.24, -1.54],
          [1.24, -1.54],
        ];
        bracketOffsets.forEach(([bx, by]) => {
          const bracket = new THREE.Mesh(cornerBracketGeo, rimMat);
          bracket.position.set(bx, by, 0);
          cardGroup.add(bracket);
        });

        // Parts 9–10: Crisp #D4FF3F luminous edge-only perimeter outline (casts zero light on photo)
        const isInitActive = idx === activeIndexRef.current;
        const edgeLineMat = new THREE.LineBasicMaterial({
          color: 0xd4ff3f,
          transparent: true,
          opacity: isInitActive ? 0.85 : 0.12,
          depthWrite: false,
        });
        disposableResources.materials.push(edgeLineMat);
        const edgeWire = new THREE.LineSegments(edgeOutlineGeo, edgeLineMat);
        cardGroup.add(edgeWire);

        const edgeBorderMat = new THREE.MeshBasicMaterial({
          color: 0xd4ff3f,
          transparent: true,
          opacity: isInitActive ? 0.85 : 0.08,
          side: THREE.DoubleSide,
          depthWrite: false,
        });
        disposableResources.materials.push(edgeBorderMat);
        const edgeBorderMesh = new THREE.Mesh(edgeBorderGeo, edgeBorderMat);
        edgeBorderMesh.position.z = 0.078;
        cardGroup.add(edgeBorderMesh);

        // Initial placement so there's no jump on category switch
        const total = list.length;
        let offset = idx - activeIndexRef.current;
        if (offset > total / 2) offset -= total;
        if (offset < -total / 2) offset += total;
        cardGroup.position.set(offset * 2.55, isInitActive ? 0.14 : -0.06, -Math.abs(offset) * 1.45);
        cardGroup.rotation.y = isInitActive ? 0 : -offset * 0.32;
        const initScale = isInitActive ? 1.08 : 0.78;
        cardGroup.scale.set(initScale, initScale, initScale);

        stageGroup.add(cardGroup);
        cardRigsRef.current.push({
          group: cardGroup,
          frontMat,
          rimMat,
          edgeLineMat,
          edgeBorderMat,
          accentColor,
          hitMesh: chassis,
          index: idx,
        });
      });
    };

    rebuildCardsFnRef.current = buildCards;
    buildCards();

    // Raycaster & Pointer Interaction (Hover tilt, click to focus/open, horizontal drag)
    const raycaster = new THREE.Raycaster();
    let hoverX = 0;
    let hoverY = 0;
    let dragStartX = 0;
    let isDragging = false;
    let dragMoved = false;

    const updatePointerNdc = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      _pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      _pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointerNdc(e.clientX, e.clientY);
      hoverX = _pointerNdc.x;
      hoverY = _pointerNdc.y;

      if (isDragging && Math.abs(e.clientX - dragStartX) > 12) {
        dragMoved = true;
      }

      raycaster.setFromCamera(_pointerNdc, camera);
      const hitMeshes = cardRigsRef.current.map((r) => r.hitMesh);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      container.style.cursor = isDragging ? 'grabbing' : hits.length > 0 ? 'pointer' : 'grab';
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragMoved = false;
      dragStartX = e.clientX;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - dragStartX;
      isDragging = false;

      if (dragMoved && Math.abs(dx) > 45) {
        const total = projectsRef.current.length;
        if (total > 0) {
          setActiveIndex((prev) =>
            dx < 0 ? (prev + 1) % total : (prev - 1 + total) % total
          );
        }
        return;
      }

      // Click selection via raycast
      updatePointerNdc(e.clientX, e.clientY);
      raycaster.setFromCamera(_pointerNdc, camera);
      const hitMeshes = cardRigsRef.current.map((r) => r.hitMesh);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (hits.length > 0) {
        const hitMesh = hits[0].object;
        const rig = cardRigsRef.current.find((r) => r.hitMesh === hitMesh);
        if (rig) {
          if (rig.index === activeIndexRef.current) {
            const proj = projectsRef.current[rig.index];
            if (proj) onSelectProjectRef.current(proj);
          } else {
            setActiveIndex(rig.index);
          }
        }
      }
    };

    const onPointerLeave = () => {
      hoverX = 0;
      hoverY = 0;
      isDragging = false;
    };

    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointerleave', onPointerLeave);

    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Frame-rate independent smooth damping animation loop
    let animationFrameId = 0;
    const clock = new THREE.Clock();
    let prevActiveIdx = activeIndexRef.current;
    let activePulse = 0;

    const renderLoop = () => {
      animationFrameId = requestAnimationFrame(renderLoop);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const rigs = cardRigsRef.current;
      const total = rigs.length;
      const currentActive = activeIndexRef.current;

      if (currentActive !== prevActiveIdx) {
        prevActiveIdx = currentActive;
        activePulse = 0.045;
      }
      activePulse = THREE.MathUtils.damp(activePulse, 0, 8, dt);

      // Subtle camera parallax based on hover
      const targetCamX = hoverX * 0.25;
      const targetCamY = 0.05 + hoverY * 0.14;
      camera.position.x = THREE.MathUtils.damp(camera.position.x, targetCamX, 5, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamY, 5, dt);
      camera.lookAt(0, 0.35, 0);

      for (let i = 0; i < total; i++) {
        const rig = rigs[i];
        const cg = rig.group;
        const isActive = i === currentActive;

        let offset = i - currentActive;
        if (offset > total / 2) offset -= total;
        if (offset < -total / 2) offset += total;

        const targetX = offset * 2.55;
        const targetZ = isActive ? 0.35 : -Math.abs(offset) * 1.45 - 0.35;
        const targetY = isActive
          ? 0.14 + Math.sin(elapsed * 1.4) * 0.035
          : -0.06 - Math.abs(offset) * 0.04;
        const targetRotY = isActive ? hoverX * 0.11 : -offset * 0.32;
        const targetRotX = isActive ? -hoverY * 0.08 : 0.02;
        const targetScale = isActive
          ? 1.08 + activePulse
          : Math.max(0.68, 0.8 - Math.abs(offset) * 0.06);

        cg.position.x = THREE.MathUtils.damp(cg.position.x, targetX, 7.5, dt);
        cg.position.y = THREE.MathUtils.damp(cg.position.y, targetY, 7.5, dt);
        cg.position.z = THREE.MathUtils.damp(cg.position.z, targetZ, 7.5, dt);
        cg.rotation.y = THREE.MathUtils.damp(cg.rotation.y, targetRotY, 7.5, dt);
        cg.rotation.x = THREE.MathUtils.damp(cg.rotation.x, targetRotX, 7.5, dt);

        const nextScale = THREE.MathUtils.damp(cg.scale.x, targetScale, 8.5, dt);
        cg.scale.set(nextScale, nextScale, nextScale);

        // Smooth depth-of-field dimming for side cards vs crisp true-color active card
        _targetColor.copy(isActive ? _activeWhite : _dimmedSlate);
        rig.frontMat.color.lerp(_targetColor, 1 - Math.exp(-8 * dt));

        _targetColor.copy(isActive ? rig.accentColor : _inactiveRim);
        rig.rimMat.color.lerp(_targetColor, 1 - Math.exp(-8 * dt));
        rig.rimMat.emissive.copy(isActive ? rig.accentColor : _inactiveRim);
        rig.rimMat.emissiveIntensity = THREE.MathUtils.damp(
          rig.rimMat.emissiveIntensity,
          isActive ? 0.18 : 0.0,
          8,
          dt
        );

        // Smooth #D4FF3F edge-only outline opacity transition
        rig.edgeLineMat.opacity = THREE.MathUtils.damp(
          rig.edgeLineMat.opacity,
          isActive ? 0.85 : 0.12,
          9,
          dt
        );
        rig.edgeBorderMat.opacity = THREE.MathUtils.damp(
          rig.edgeBorderMat.opacity,
          isActive ? 0.85 : 0.06,
          9,
          dt
        );
      }

      renderer.render(scene, camera);
    };

    renderLoop();

    return () => {
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      clearCards();
      posterPlateGeo.dispose();
      frameBodyGeo.dispose();
      topBottomBarGeo.dispose();
      cornerBracketGeo.dispose();
      edgeOutlineGeo.dispose();
      edgeBorderGeo.dispose();
      sharedFrameMat.dispose();
      renderer.dispose();
    };
  }, []);

  // Rebuild card meshes cleanly when category filter changes without recreating WebGLRenderer
  useEffect(() => {
    rebuildCardsFnRef.current?.();
  }, [selectedCategory]);

  const handleNext = () => {
    if (filteredProjects.length === 0) return;
    setActiveIndex((prev) => (prev + 1) % filteredProjects.length);
  };

  const handlePrev = () => {
    if (filteredProjects.length === 0) return;
    setActiveIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    }
  };

  return (
    <div
      className="relative w-full py-6 flex flex-col items-center outline-none"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="Интерактивна 3D сцена с проекти"
    >
      {/* 3D Stage Container */}
      <div
        ref={containerRef}
        className="relative w-full max-w-6xl h-[600px] md:h-[680px] bg-[#0E0F12] border border-[#1E293B] rounded-2xl overflow-hidden shadow-2xl flex items-center justify-center"
      >
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />

        {/* Floating Active Project Top Badge (solid rgba surface over WebGL) */}
        <div className="absolute top-5 left-5 z-20 bg-[#0E0F12]/90 border border-[#1E293B] px-4 py-2 rounded-lg flex items-center gap-3 pointer-events-none">
          <span
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: activeProject.accentColor }}
          />
          <span className="text-xs font-mono tracking-widest text-[#F4F4F0] uppercase">
            {activeProject.category}
          </span>
          <span className="text-xs font-mono text-[#94A3B8]">
            {String(safeIndex + 1).padStart(2, '0')} / {String(filteredProjects.length).padStart(2, '0')}
          </span>
        </div>

        {/* Top-Right Hint */}
        <div className="hidden sm:flex absolute top-5 right-5 z-20 bg-[#0E0F12]/90 border border-[#1E293B] px-3.5 py-2 rounded-lg items-center gap-2 text-[11px] font-mono text-[#94A3B8] pointer-events-none">
          <RotateCw className="w-3.5 h-3.5 text-[#D4FF3F]" />
          <span>Плъзни или кликни карта</span>
        </div>

        {/* Compact Bottom Info Bar — sits cleanly below the elevated centerpiece poster */}
        <div className="absolute bottom-5 left-5 right-5 z-20 flex flex-col md:flex-row items-stretch md:items-end justify-between gap-4 pointer-events-none">
          <div className="pointer-events-auto max-w-xl bg-[#0E0F12]/92 border border-[#1E293B] px-5 py-4 rounded-xl shadow-2xl flex flex-col gap-2">
            <div className="flex items-center justify-between gap-4">
              <span className="text-[11px] font-mono text-[#94A3B8] uppercase tracking-wider">
                {activeProject.client} • {activeProject.year}
              </span>
              <span className="text-[11px] px-2 py-0.5 bg-[#D4FF3F]/10 text-[#D4FF3F] font-mono uppercase">
                {activeProject.category}
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-black text-[#F4F4F0] leading-tight">
              {activeProject.title}
            </h3>
            <p className="text-xs md:text-sm text-[#94A3B8] line-clamp-1">
              {activeProject.summary}
            </p>
            <div className="flex items-center gap-4 pt-1.5">
              <button
                onClick={() => onSelectProject(activeProject)}
                className="bg-[#D4FF3F] text-[#0E0F12] font-bold px-4 py-2 text-xs flex items-center gap-2 hover:scale-105 transition-transform shadow-lg"
              >
                <Eye className="w-4 h-4" />
                <span>Разгледай казуса</span>
              </button>
              <span className="hidden sm:inline text-[11px] font-mono text-[#94A3B8]">
                {activeProject.metrics[0]}
              </span>
            </div>
          </div>

          {/* Navigation Arrows & Dots */}
          <div className="pointer-events-auto flex items-center justify-between md:justify-end gap-3 self-end">
            <div className="hidden sm:flex items-center gap-1.5 bg-[#0E0F12]/92 border border-[#1E293B] px-3 py-2.5 rounded-lg">
              {filteredProjects.map((p, idx) => (
                <button
                  key={p.id}
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Избери ${p.title}`}
                  className={`h-2 rounded-full transition-all ${
                    idx === safeIndex
                      ? 'w-6 bg-[#D4FF3F]'
                      : 'w-2 bg-[#1E293B] hover:bg-[#94A3B8]'
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                className="w-11 h-11 bg-[#0E0F12]/92 hover:bg-[#D4FF3F] hover:text-[#0E0F12] text-[#F4F4F0] border border-[#1E293B] rounded-lg flex items-center justify-center transition-colors shadow-lg"
                aria-label="Предишен проект"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="w-11 h-11 bg-[#0E0F12]/92 hover:bg-[#D4FF3F] hover:text-[#0E0F12] text-[#F4F4F0] border border-[#1E293B] rounded-lg flex items-center justify-center transition-colors shadow-lg"
                aria-label="Следващ проект"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
