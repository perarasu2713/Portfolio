import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { CERTIFICATIONS } from '../data/portfolioData';
import type { Project } from '../data/portfolioData';

interface CertificationsProps {
  onSelectProject: (p: Project) => void;
}

/* ───────── Tuning: change these numbers to speed up, slow down or re-time the burst ───────── */
const CONFIG = {
  FOV: 42,
  CAM_Z: 9,
  THUMBS: 3, // each card cycles through cert-<n>-1/-2/-3.jpg
  START_DELAY: 0.5, // seconds before the first card leaves the core
  STAGGER: 0.13, // seconds between cards
  FLIGHT: 1.3, // seconds each card takes to land
  TRIGGER_RATIO: 0.45, // how much of the section must be on screen to play the burst
  SPARKS: 280,
};

const ASPECT_16_9 = 16 / 9;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeOutBack = (t: number) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

function computeGridCells(count: number, width: number, height: number, fov: number, camZ: number) {
  const vFovRad = (fov / 2) * (Math.PI / 180);
  const viewH = 2 * camZ * Math.tan(vFovRad);
  const aspect = width / height;
  const viewW = viewH * aspect;
  const cols = aspect < 0.8 ? 2 : 3;
  const rows = Math.ceil(count / cols);
  const topFrac = Math.min(0.42, Math.max(0.27, 250 / Math.max(height, 1)));
  const topReserved = viewH * topFrac;
  const availH = viewH - topReserved - viewH * 0.02;
  const gap = Math.min(viewW, viewH) * 0.016;
  let cellW = Math.min((viewW * 0.97 - gap * (cols - 1)) / cols, ((availH - gap * (rows - 1)) / rows) * ASPECT_16_9);
  cellW = Math.max(cellW, 0.5);
  const cellH = cellW / ASPECT_16_9;
  const totalGridW = cols * cellW + (cols - 1) * gap;
  const totalGridH = rows * cellH + (rows - 1) * gap;
  const startY = viewH / 2 - topReserved - (availH - totalGridH) / 2;

  const cells = Array.from({ length: count }, (_, idx) => {
    const c = idx % cols;
    const r = Math.floor(idx / cols);
    return {
      x: -totalGridW / 2 + cellW / 2 + c * (cellW + gap),
      y: startY - cellH / 2 - r * (cellH + gap),
    };
  });
  // the core sits in the middle of the card grid, so the cards burst out of it
  const centerY = startY - totalGridH / 2;
  return { cells, cellW, cellH, viewW, viewH, centerY };
}

function getThumbnails(p: Project): string[] {
  if (!p.poster) return [];
  const m = p.poster.match(/^(.*)-1\.(jpg|jpeg|png|webp)$/i);
  return m ? Array.from({ length: CONFIG.THUMBS }, (_, i) => `${m[1]}-${i + 1}.${m[2]}`) : [p.poster];
}

/* ───────── Shaders ───────── */
const CARD_VERT = `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`;

const CARD_FRAG = `
  uniform sampler2D map;
  uniform vec2 uvScale;
  uniform vec2 uvOffset;
  uniform float uOpacity;
  uniform float uHover;
  uniform float uReady;
  uniform float uFlash;
  varying vec2 vUv;
  float rbox(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
  void main() {
    vec2 uv = vUv;
    if (!gl_FrontFacing) uv.x = 1.0 - uv.x;
    vec2 p = (uv - 0.5) * vec2(${ASPECT_16_9.toFixed(4)}, 1.0);
    float d = rbox(p, vec2(${(ASPECT_16_9 / 2).toFixed(4)}, 0.5), 0.07);
    float mask = 1.0 - smoothstep(-0.003, 0.003, d);
    if (mask < 0.01) discard;
    vec3 tex = texture2D(map, uv * uvScale + uvOffset).rgb;
    vec3 col = mix(vec3(0.05, 0.035, 0.045), tex, uReady);
    col *= 0.82 + 0.28 * uHover;
    col += vec3(1.0) * 0.07 * smoothstep(0.55, 1.0, uv.y) * (1.0 - uv.x * 0.6);
    col += vec3(1.0, 0.12, 0.2) * 0.18 * uHover * smoothstep(0.45, 0.0, uv.y);
    col = mix(col, vec3(1.0, 0.82, 0.86), uFlash * 0.30);
    float rim = smoothstep(-0.022, -0.004, d);
    vec3 rimCol = mix(vec3(0.75, 0.75, 0.8), vec3(1.0, 0.3, 0.38), max(uHover, uFlash));
    col = mix(col, rimCol, rim * (0.35 + 0.35 * uHover + 0.55 * uFlash));
    gl_FragColor = vec4(col, mask * uOpacity);
  }
`;

const FX_VERT = CARD_VERT;

const GLOW_FRAG = `
  uniform float uIntensity;
  varying vec2 vUv;
  void main() {
    float d = length(vUv - 0.5) * 2.0;
    float g = exp(-d * d * 5.0);
    vec3 col = mix(vec3(1.0, 0.12, 0.22), vec3(1.0, 0.86, 0.88), g * g);
    gl_FragColor = vec4(col, g * uIntensity);
  }
`;

const RING_FRAG = `
  uniform float uR;
  uniform float uA;
  varying vec2 vUv;
  void main() {
    float d = length(vUv - 0.5) * 2.0;
    float ring = smoothstep(0.05, 0.0, abs(d - uR));
    float soft = smoothstep(0.16, 0.0, abs(d - uR)) * 0.35;
    vec3 col = mix(vec3(1.0, 0.18, 0.28), vec3(1.0, 0.8, 0.84), ring);
    gl_FragColor = vec4(col, (ring + soft) * uA);
  }
`;

const SPARK_VERT = `
  uniform float uT;
  uniform float uPx;
  uniform float uBaseY;
  attribute vec3 aDir;
  attribute float aDelay;
  attribute float aLife;
  attribute float aSize;
  varying float vA;
  void main() {
    float t = uT - aDelay;
    float k = clamp(t / aLife, 0.0, 1.0);
    float travel = (1.0 - exp(-max(t, 0.0) * 2.2)) / 2.2;
    vec3 p = aDir * travel;
    p.y += uBaseY;
    vA = t < 0.0 ? 0.0 : (1.0 - k) * (1.0 - k);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aSize * vA * uPx * (6.0 / -mv.z);
  }
`;

const SPARK_FRAG = `
  varying float vA;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float a = smoothstep(1.0, 0.0, d) * vA;
    gl_FragColor = vec4(mix(vec3(1.0, 0.2, 0.3), vec3(1.0, 0.9, 0.85), a), a);
  }
`;

export const Certifications: React.FC<CertificationsProps> = ({ onSelectProject }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const onSelectRef = useRef(onSelectProject);
  onSelectRef.current = onSelectProject;

  const [fallbackMode, setFallbackMode] = useState(false);
  const [headingIn, setHeadingIn] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setFallbackMode(true);
      return;
    }
    const canvasWrap = canvasWrapRef.current;
    const tooltip = tooltipRef.current;
    if (!canvasWrap) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      setFallbackMode(true);
      return;
    }

    const isMobile = window.matchMedia('(max-width: 768px), (pointer: coarse)').matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setClearColor(0, 0);
    canvasWrap.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block';

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(CONFIG.FOV, 1, 0.1, 200);
    camera.position.set(0, 0, CONFIG.CAM_Z);

    /* ── cards ── */
    const cardGeom = new THREE.PlaneGeometry(ASPECT_16_9, 1, 1, 1);
    const texLoader = new THREE.TextureLoader();
    const fallbackTex = new THREE.DataTexture(new Uint8Array([10, 8, 10, 255]), 1, 1);
    fallbackTex.needsUpdate = true;

    const fitUv = (mat: THREE.ShaderMaterial, w: number, h: number) => {
      const r = w / h;
      if (r > ASPECT_16_9) {
        const s = ASPECT_16_9 / r;
        mat.uniforms.uvScale.value.set(s, 1);
        mat.uniforms.uvOffset.value.set((1 - s) / 2, 0);
      } else {
        const s = r / ASPECT_16_9;
        mat.uniforms.uvScale.value.set(1, s);
        mat.uniforms.uvOffset.value.set(0, (1 - s) / 2);
      }
    };

    const cards = CERTIFICATIONS.map((proj, idx) => {
      const mat = new THREE.ShaderMaterial({
        vertexShader: CARD_VERT,
        fragmentShader: CARD_FRAG,
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false,
        uniforms: {
          map: { value: fallbackTex },
          uvScale: { value: new THREE.Vector2(1, 1) },
          uvOffset: { value: new THREE.Vector2(0, 0) },
          uOpacity: { value: 0 },
          uHover: { value: 0 },
          uReady: { value: 0 },
          uFlash: { value: 0 },
        },
      });
      const mesh = new THREE.Mesh(cardGeom, mat);
      mesh.userData.index = idx;
      mesh.visible = false;
      scene.add(mesh);

      const state = {
        project: proj,
        mesh,
        mat,
        thumbs: [] as THREE.Texture[],
        thumbIdx: 0,
        hover: 0,
        ready: false,
      };

      getThumbnails(proj).forEach((url, tIdx) => {
        texLoader.load(url, (tex) => {
          tex.minFilter = THREE.LinearFilter;
          tex.generateMipmaps = false;
          state.thumbs[tIdx] = tex;
          if (tIdx === 0) {
            mat.uniforms.map.value = tex;
            const img = tex.image as { width: number; height: number };
            fitUv(mat, img.width, img.height);
            mat.uniforms.uReady.value = 1;
          }
        });
      });
      return state;
    });

    /* ── burst effects: glowing core, two shockwave rings, sparks ── */
    const fxGeom = new THREE.PlaneGeometry(1, 1);
    const glowMat = new THREE.ShaderMaterial({
      vertexShader: FX_VERT,
      fragmentShader: GLOW_FRAG,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uIntensity: { value: 0 } },
    });
    const glow = new THREE.Mesh(fxGeom, glowMat);
    glow.renderOrder = -10;
    glow.visible = false;
    scene.add(glow);

    const rings = [0, 1].map(() => {
      const m = new THREE.ShaderMaterial({
        vertexShader: FX_VERT,
        fragmentShader: RING_FRAG,
        transparent: true,
        depthWrite: false,
        depthTest: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uR: { value: 0 }, uA: { value: 0 } },
      });
      const mesh = new THREE.Mesh(fxGeom, m);
      mesh.renderOrder = -5;
      mesh.visible = false;
      scene.add(mesh);
      return { mat: m, mesh };
    });

    const sparkGeom = new THREE.BufferGeometry();
    const sPos = new Float32Array(CONFIG.SPARKS * 3);
    const sDir = new Float32Array(CONFIG.SPARKS * 3);
    const sDelay = new Float32Array(CONFIG.SPARKS);
    const sLife = new Float32Array(CONFIG.SPARKS);
    const sSize = new Float32Array(CONFIG.SPARKS);
    for (let i = 0; i < CONFIG.SPARKS; i++) {
      const a = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 8;
      sDir[i * 3] = Math.cos(a) * speed;
      sDir[i * 3 + 1] = Math.sin(a) * speed * 0.7;
      sDir[i * 3 + 2] = (Math.random() - 0.3) * 3;
      sDelay[i] = 0.25 + Math.random() * 0.35;
      sLife[i] = 0.9 + Math.random() * 1.3;
      sSize[i] = 5 + Math.random() * 12;
    }
    sparkGeom.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
    sparkGeom.setAttribute('aDir', new THREE.BufferAttribute(sDir, 3));
    sparkGeom.setAttribute('aDelay', new THREE.BufferAttribute(sDelay, 1));
    sparkGeom.setAttribute('aLife', new THREE.BufferAttribute(sLife, 1));
    sparkGeom.setAttribute('aSize', new THREE.BufferAttribute(sSize, 1));
    const sparkMat = new THREE.ShaderMaterial({
      vertexShader: SPARK_VERT,
      fragmentShader: SPARK_FRAG,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uT: { value: 0 }, uPx: { value: renderer.getPixelRatio() }, uBaseY: { value: 0 } },
    });
    const sparks = new THREE.Points(sparkGeom, sparkMat);
    sparks.frustumCulled = false;
    sparks.renderOrder = 100;
    sparks.visible = false;
    scene.add(sparks);

    /* ── sizing ── */
    let viewW = 1;
    let viewH = 1;
    let gridInfo: ReturnType<typeof computeGridCells> | null = null;
    let ringScale = 10;

    const onResize = () => {
      viewW = canvasWrap.clientWidth;
      viewH = canvasWrap.clientHeight;
      renderer.setSize(viewW, viewH, false);
      camera.aspect = viewW / viewH;
      camera.updateProjectionMatrix();
      gridInfo = computeGridCells(cards.length, viewW, viewH, CONFIG.FOV, CONFIG.CAM_Z);
      ringScale = Math.max(gridInfo.viewW, gridInfo.viewH) * 1.2;
      sparkMat.uniforms.uBaseY.value = gridInfo.centerY;
    };
    onResize();
    window.addEventListener('resize', onResize);

    /* ── when to play: burst starts once enough of the section is on screen, and replays after you leave and come back ── */
    let active = false;
    let playT = 0;
    let isSectionIntersecting = false;

    const trigger = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.intersectionRatio >= CONFIG.TRIGGER_RATIO) {
          if (!active) {
            active = true;
            setHeadingIn(true);
          }
        } else if (!entry.isIntersecting) {
          active = false;
          playT = 0;
          setHeadingIn(false);
        }
      },
      { threshold: [0, CONFIG.TRIGGER_RATIO] }
    );
    trigger.observe(canvasWrap);

    const io = new IntersectionObserver(
      ([entry]) => {
        isSectionIntersecting = entry?.isIntersecting ?? false;
      },
      { rootMargin: '250px' }
    );
    io.observe(canvasWrap);

    /* ── pointer: hover glow, tooltip, click to open the popup ── */
    const raycaster = new THREE.Raycaster();
    const mouseNdc = new THREE.Vector2(9, 9);
    let hoverIndex = -1;
    let ptrX = 0;
    let ptrY = 0;
    let downX = 0;
    let downY = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvasWrap.getBoundingClientRect();
      ptrX = e.clientX - rect.left;
      ptrY = e.clientY - rect.top;
      mouseNdc.set((ptrX / rect.width) * 2 - 1, -(ptrY / rect.height) * 2 + 1);
    };
    const onPointerLeave = () => mouseNdc.set(9, 9);
    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
      onPointerMove(e);
    };
    const checkRaycast = () => {
      raycaster.setFromCamera(mouseNdc, camera);
      const hits = raycaster.intersectObjects(cards.filter((c) => c.ready).map((c) => c.mesh));
      hoverIndex = hits.length ? hits[0].object.userData.index : -1;
    };
    const onPointerUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 8) return;
      onPointerMove(e);
      checkRaycast();
      if (hoverIndex >= 0) onSelectRef.current(cards[hoverIndex].project);
    };

    canvasWrap.addEventListener('pointermove', onPointerMove);
    canvasWrap.addEventListener('pointerleave', onPointerLeave);
    canvasWrap.addEventListener('pointerdown', onPointerDown);
    canvasWrap.addEventListener('pointerup', onPointerUp);

    /* ── animation loop ── */
    const euler = new THREE.Euler();
    let tiltX = 0;
    let tiltY = 0;
    let lastTime = performance.now();
    let animId = 0;
    let cycleTime = 0;

    const glowEnvelope = (t: number) => {
      if (t < 0) return 0;
      if (t < 0.35) return easeOutCubic(t / 0.35);
      if (t < 1.0) return 1;
      return Math.max(0, 1 - (t - 1.0) / 1.0);
    };

    const renderLoop = (timeNow: number) => {
      animId = requestAnimationFrame(renderLoop);
      const dt = Math.min((timeNow - lastTime) / 1000, 0.05);
      lastTime = timeNow;
      if (!isSectionIntersecting || document.hidden || !gridInfo) return;

      if (active) playT += dt;
      cycleTime += dt;
      const g = gridInfo;
      const cx0 = 0;
      const cy0 = g.centerY;

      /* glowing core */
      const env = glowEnvelope(playT);
      glow.visible = env > 0.001;
      glow.position.set(cx0, cy0, 0.2);
      glow.scale.setScalar(g.cellH * (1.4 + 2.4 * env) + Math.sin(playT * 14) * 0.05);
      glowMat.uniforms.uIntensity.value = env * 0.95;

      /* shockwave rings */
      rings.forEach((r, i) => {
        const p = clamp01((playT - (0.3 + i * 0.22)) / 1.15);
        r.mesh.visible = p > 0 && p < 1;
        r.mesh.position.set(cx0, cy0, 0.1);
        r.mesh.scale.setScalar(ringScale);
        r.mat.uniforms.uR.value = easeOutCubic(p);
        r.mat.uniforms.uA.value = (1 - p) * (i === 0 ? 0.9 : 0.55);
      });

      /* sparks */
      sparks.visible = playT > 0.2 && playT < 3.2;
      sparkMat.uniforms.uT.value = playT;

      /* gentle parallax tilt once the cards have landed */
      const mx = Math.abs(mouseNdc.x) > 1 ? 0 : mouseNdc.x;
      const my = Math.abs(mouseNdc.y) > 1 ? 0 : mouseNdc.y;
      tiltX += (-my * 0.06 - tiltX) * (1 - Math.exp(-6 * dt));
      tiltY += (mx * 0.09 - tiltY) * (1 - Math.exp(-6 * dt));

      cards.forEach((c, idx) => {
        const local = clamp01((playT - (CONFIG.START_DELAY + idx * CONFIG.STAGGER)) / CONFIG.FLIGHT);
        if (local <= 0) {
          c.mesh.visible = false;
          c.mat.uniforms.uOpacity.value = 0;
          c.ready = false;
          return;
        }
        c.mesh.visible = true;
        const cell = g.cells[idx];

        const u = easeOutCubic(local);
        const iu = 1 - u;
        // curved flight: out of the core, swooping toward the camera, then down onto its slot
        const ctrlX = cell.x * 0.35;
        const ctrlY = cy0 + (cell.y - cy0) * 0.35 + g.cellH * 0.6;
        const ctrlZ = 4.2;
        c.mesh.position.set(
          iu * iu * cx0 + 2 * iu * u * ctrlX + u * u * cell.x,
          iu * iu * cy0 + 2 * iu * u * ctrlY + u * u * cell.y,
          iu * iu * -0.5 + 2 * iu * u * ctrlZ
        );

        const landed = clamp01((local - 0.92) * 12.5);
        const spin = 1 - u;
        const sgn = idx % 2 === 0 ? 1 : -1;
        euler.set(
          spin * Math.PI * 1.1 * sgn + tiltX * landed,
          spin * Math.PI * 3.2 + tiltY * landed,
          spin * Math.PI * 0.9 * -sgn
        );
        c.mesh.quaternion.setFromEuler(euler);

        const eS = easeOutBack(local);
        c.mesh.scale.setScalar(THREE.MathUtils.lerp(g.cellH * 0.08, g.cellH, eS));
        c.mesh.position.y += Math.sin(playT * 0.9 + idx * 1.3) * g.cellH * 0.012 * landed;

        c.ready = local >= 0.9;
        c.hover += ((idx === hoverIndex ? 1 : 0) - c.hover) * (1 - Math.exp(-10 * dt));
        c.mat.uniforms.uHover.value = c.hover;
        c.mesh.scale.multiplyScalar(1 + c.hover * 0.05);
        c.mat.uniforms.uOpacity.value = Math.min(1, local * 6);
        c.mat.uniforms.uFlash.value = Math.max(0, 1 - Math.abs(local - 0.86) / 0.14);
        c.mesh.renderOrder = Math.round(c.mesh.position.z * 100) + 10;

        if (c.ready && c.thumbs.length > 1) {
          const tIdx = Math.floor((cycleTime + idx * 0.7) / 2.4) % CONFIG.THUMBS;
          if (tIdx !== c.thumbIdx && c.thumbs[tIdx]) {
            c.thumbIdx = tIdx;
            c.mat.uniforms.map.value = c.thumbs[tIdx];
          }
        }
      });

      scene.updateMatrixWorld(true);
      checkRaycast();
      canvasWrap.style.cursor = hoverIndex >= 0 ? 'pointer' : '';

      if (tooltip) {
        if (hoverIndex >= 0) {
          const hp = cards[hoverIndex].project;
          if (tooltip.dataset.id !== hp.id) {
            tooltip.dataset.id = hp.id;
            (tooltip.querySelector('[data-t]') as HTMLElement).textContent = hp.title;
            (tooltip.querySelector('[data-s]') as HTMLElement).textContent = hp.subtitle;
            (tooltip.querySelector('[data-c]') as HTMLElement).textContent = hp.category;
          }
          tooltip.style.opacity = '1';
          const maxLeft = viewW - tooltip.offsetWidth - 8;
          const maxTop = viewH - tooltip.offsetHeight - 8;
          tooltip.style.transform = `translate(${Math.max(8, Math.min(ptrX + 18, maxLeft))}px, ${Math.max(8, Math.min(ptrY + 18, maxTop))}px)`;
        } else {
          tooltip.style.opacity = '0';
        }
      }

      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(renderLoop);

    return () => {
      cancelAnimationFrame(animId);
      trigger.disconnect();
      io.disconnect();
      window.removeEventListener('resize', onResize);
      canvasWrap.removeEventListener('pointermove', onPointerMove);
      canvasWrap.removeEventListener('pointerleave', onPointerLeave);
      canvasWrap.removeEventListener('pointerdown', onPointerDown);
      canvasWrap.removeEventListener('pointerup', onPointerUp);

      cards.forEach((c) => {
        c.mat.dispose();
        c.thumbs.forEach((t) => t?.dispose());
      });
      cardGeom.dispose();
      fxGeom.dispose();
      glowMat.dispose();
      rings.forEach((r) => r.mat.dispose());
      sparkGeom.dispose();
      sparkMat.dispose();
      fallbackTex.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  const headerContent = (
    <div
      className={`flex flex-col items-center text-center transition-all duration-700 ease-out ${
        fallbackMode || headingIn ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-5 blur-md'
      }`}
    >
      <span className="text-[#a31515] font-bold uppercase text-sm md:text-base tracking-[0.2em] mb-2">Credentials</span>
      <h2 className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tight uppercase text-white">CERTIFICATIONS.</h2>
      <div className="w-20 h-1.5 bg-[#a31515] mt-3 rounded-full" />
    </div>
  );

  if (fallbackMode) {
    return (
      <section
        id="certifications"
        ref={sectionRef}
        className="relative w-full text-gray-100 py-28 px-4 md:px-10 border-t border-white/5"
      >
        {headerContent}
        <div className="max-w-7xl mx-auto mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((proj) => (
            <button
              key={proj.id}
              onClick={() => onSelectProject(proj)}
              className="glass glass-panel-card h-auto p-0 block whitespace-normal rounded-2xl overflow-hidden text-left group hover:scale-[1.02] transition-transform duration-300"
            >
              <div className="aspect-video w-full overflow-hidden">
                <img src={proj.poster} alt="" loading="lazy" className="h-full w-full object-cover" />
              </div>
              <div className="p-5">
                <span className="text-xs uppercase tracking-[0.2em] text-red-400 font-bold">{proj.category}</span>
                <h3 className="text-xl font-black text-white mt-1">{proj.title}</h3>
                <p className="text-gray-400 text-sm mt-1">{proj.subtitle}</p>
              </div>
            </button>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="relative w-full overflow-hidden text-gray-100 border-t border-white/5"
      style={{ height: '100vh', minHeight: '560px', scrollMarginTop: 0 }}
    >
      <div className="absolute inset-x-0 top-24 z-20 px-4 pointer-events-none">{headerContent}</div>
      <div
        ref={canvasWrapRef}
        className="absolute inset-0 z-10"
        data-no-ripple
        aria-label="Certifications and achievements"
        role="region"
      />
      <div
        ref={tooltipRef}
        className="pointer-events-none absolute left-0 top-0 z-30 glass rounded-xl px-4 py-3 transition-opacity duration-200 max-w-[16rem]"
        style={{ opacity: 0 }}
      >
        <span data-c className="block text-[10px] uppercase tracking-[0.2em] text-red-400 font-bold" />
        <span data-t className="block text-base font-black text-white leading-tight mt-0.5" />
        <span data-s className="block text-xs text-gray-400 mt-0.5" />
      </div>
    </section>
  );
};