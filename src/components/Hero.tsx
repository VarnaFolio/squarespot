import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ArrowDown, Sparkles, Compass, Layers, ShieldCheck } from 'lucide-react';

interface HeroProps {
  onExplorePortfolio: () => void;
  onOpenBrief: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExplorePortfolio, onOpenBrief }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Software WebGL guard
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
    scene.fog = new THREE.FogExp2(0x0E0F12, 0.035);

    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 9);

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
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // Studio Environment
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    // Lighting rig
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xd4ff3f, 2.5);
    dirLight.position.set(5, 8, 5);
    dirLight.castShadow = !isSoftwareGl;
    if (dirLight.castShadow) {
      dirLight.shadow.mapSize.width = 1024;
      dirLight.shadow.mapSize.height = 1024;
      dirLight.shadow.bias = -0.0005;
    }
    scene.add(dirLight);

    const blueFill = new THREE.DirectionalLight(0x2563eb, 2.0);
    blueFill.position.set(-6, -4, -3);
    scene.add(blueFill);

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x1e293b, 1.0);
    scene.add(hemiLight);

    // Create 3-12 part procedural geometry group (Geometric Floating Slabs / Cubes)
    const group = new THREE.Group();
    scene.add(group);

    const slabs: { mesh: THREE.Mesh; rotSpeed: THREE.Vector3; floatSpeed: number; initY: number }[] = [];
    const count = 16;
    const boxGeo = new THREE.BoxGeometry(1.6, 2.2, 0.25);

    for (let i = 0; i < count; i++) {
      const isLime = i % 3 === 0;
      const isBlue = i % 3 === 1;
      const color = isLime ? 0xd4ff3f : isBlue ? 0x2563eb : 0x1e293b;
      const roughness = isLime ? 0.2 : isBlue ? 0.3 : 0.5;
      const metalness = isLime ? 0.8 : isBlue ? 0.7 : 0.4;

      const mat = new THREE.MeshPhysicalMaterial({
        color,
        roughness,
        metalness,
        clearcoat: 0.8,
        clearcoatRoughness: 0.1,
        transparent: true,
        opacity: 0.85,
      });

      const mesh = new THREE.Mesh(boxGeo, mat);
      mesh.castShadow = !isSoftwareGl;
      mesh.receiveShadow = !isSoftwareGl;

      const u = Math.random();
      const r = 3 + u * 4.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI * 0.8;

      mesh.position.set(
        r * Math.cos(theta) * Math.cos(phi),
        r * Math.sin(phi),
        r * Math.sin(theta) * Math.cos(phi) * 0.5
      );

      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);

      group.add(mesh);
      slabs.push({
        mesh,
        rotSpeed: new THREE.Vector3(
          (Math.random() - 0.5) * 0.008,
          (Math.random() - 0.5) * 0.01,
          (Math.random() - 0.5) * 0.005
        ),
        floatSpeed: 0.5 + Math.random() * 1.5,
        initY: mesh.position.y,
      });
    }

    // Mouse Parallax
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', onMouseMove);

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const renderLoop = () => {
      animationFrameId = requestAnimationFrame(renderLoop);
      const delta = clock.getDelta();
      const time = clock.getElapsedTime();

      // Smooth camera damping towards mouse
      targetX += (mouseX * 0.8 - targetX) * 0.05;
      targetY += (mouseY * 0.5 - targetY) * 0.05;
      camera.position.x = targetX;
      camera.position.y = targetY;
      camera.lookAt(0, 0, 0);

      group.rotation.y = time * 0.08;

      slabs.forEach((s, idx) => {
        s.mesh.rotation.x += s.rotSpeed.x;
        s.mesh.rotation.y += s.rotSpeed.y;
        s.mesh.position.y = s.initY + Math.sin(time * s.floatSpeed + idx) * 0.3;
      });

      renderer.render(scene, camera);
    };

    renderLoop();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(animationFrameId);
      renderer.dispose();
    };
  }, []);

  return (
    <section className="relative w-full h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Three.js Canvas Background */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />

      {/* Subtle Noise / Vignette Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0E0F12]/60 via-transparent to-[#0E0F12] pointer-events-none z-10" />

      {/* Hero Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 w-full pt-20 flex flex-col items-start">
        {/* Top Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 bg-[#151C28]/90 border border-[#1E293B] rounded-full mb-6 shadow-xl animate-fadeIn">
          <div className="w-2 h-2 rounded-full bg-[#D4FF3F]" />
          <span className="text-xs font-mono tracking-widest text-[#F4F4F0] uppercase">
            SQUARESPOT STUDIO 2026
          </span>
          <span className="text-xs text-[#94A3B8]">| Варна, България</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight text-[#F4F4F0] max-w-5xl leading-[1.05] mb-6 drop-shadow-lg">
          ИЗКУСТВОТО ДА <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4FF3F] via-[#60A5FA] to-[#F4F4F0]">
            СЪЗДАВАШ РЕКЛАМА.
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-[#94A3B8] max-w-2xl font-light leading-relaxed mb-10">
          Всяка идея е възможност. Студио за реклама, брандиране, печат и визуални решения във Варна.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
          <button
            onClick={onExplorePortfolio}
            className="bg-[#D4FF3F] text-[#0E0F12] font-bold px-8 py-4 rounded-none text-base transition-transform duration-300 hover:scale-105 active:scale-95 flex items-center justify-center gap-3 shadow-xl shadow-[#D4FF3F]/15 group"
          >
            <span>Разгледай портфолиото</span>
            <ArrowDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
          </button>
          <button
            onClick={onOpenBrief}
            className="bg-[#151C28]/92 border border-[#1E293B] text-[#F4F4F0] font-medium px-8 py-4 rounded-none text-base transition-all duration-300 hover:bg-[#1E293B] hover:border-[#D4FF3F]/40 flex items-center justify-center gap-3"
          >
            <Sparkles className="w-5 h-5 text-[#D4FF3F]" />
            <span>Започни проект</span>
          </button>
        </div>

        {/* Studio Highlights */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 pt-10 border-t border-[#1E293B]/60 w-full text-xs font-mono text-[#94A3B8]">
          <div className="flex items-center gap-3">
            <span className="text-[#D4FF3F] font-bold text-lg">01</span>
            <span>Брандиране на автомобили и автопаркове</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[#60A5FA] font-bold text-lg">02</span>
            <span>Светещи табели и обемни букви</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[#34D399] font-bold text-lg">03</span>
            <span>Екологичен HP Latex широкоформатен печат</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[#FBBF24] font-bold text-lg">04</span>
            <span>Оглед, производство и монтаж във Варна</span>
          </div>
        </div>
      </div>
    </section>
  );
};
