/**
 * LOKAKU ("Lokal Milikku") — 3D WebGL PBR Studio Engine (Three.js 0.169.0)
 * Scene A: Hero Procedural 3D Flowing Nusantara Fabric (#hero-fabric-canvas)
 * Scene B: Interactive 360° Real .GLB Product Showcase with PBR Studio Lighting (#product-3d-canvas)
 */

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { LOKAKU_PALETTE } from './data.js';

const DRACO_DECODER_PATH = 'https://www.gstatic.com/draco/versioned/decoders/1.5.7/';
const NORMALIZE_TARGET_SIZE = 2.3;

/* ==========================================================================
   1. EXACT .GLB MODEL REGISTRY (Tweak initialRotation / scaleMultiplier anytime)
   ========================================================================== */
export const MODEL_3D_CATALOG = {
  'scrunchie-songket': {
    id: 'scrunchie-songket',
    title: 'Scrunchie Songket — Gold Maroon',
    fabric: 'Songket Palembang',
    badge: '3D GLB • Songket Palembang',
    tag: 'Songket Palembang',
    path: './assets/models/scrunchie-songket-maroon.glb',
    catalogId: 'scrunchie-songket-gold-maroon',
    eduId: 'songket',
    motifKey: 'songket-gold-maroon',
    proceduralFallback: 'scrunchie',
    // Easy-to-edit orientation & scale tweaks (radians)
    initialRotation: { x: 0, y: 0, z: 0 },
    scaleMultiplier: 1.0,
    // Elevated 3/4 view (~55° polar) so hollow ring & woven gold folds shine
    camera: { polarDeg: 55, azimuthDeg: 24, distance: 4.1 },
    desc: 'Scrunchie bervolume anggun dari tenun Songket maroon berpadu kilau benang emas, menghadirkan sentuhan mewah Nusantara untuk tampilan kasual hingga semi-formal.',
    highlights: [
      'Lipatan kerut 360° memperlihatkan kilau benang emas Songket',
      'Karet elastis lembut dengan furing dalam ramah rambut',
      'Dilengkapi Backing Card Cuppa & Tag QR Cerita Kain'
    ]
  },
  'scrunchie-batik': {
    id: 'scrunchie-batik',
    title: 'Scrunchie Batik — Mega Mendung',
    fabric: 'Batik Cirebon',
    badge: '3D GLB • Batik Cirebon',
    tag: 'Batik Cirebon',
    path: './assets/models/scrunchie-batik-megamendung.glb',
    catalogId: 'scrunchie-batik-mega-mendung',
    eduId: 'batik',
    motifKey: 'mega-mendung',
    proceduralFallback: 'scrunchie',
    initialRotation: { x: 0, y: 0, z: 0 },
    scaleMultiplier: 1.0,
    camera: { polarDeg: 55, azimuthDeg: 24, distance: 4.1 },
    desc: 'Scrunchie ikonik bermotif awan Mega Mendung khas Cirebon yang melambangkan keteduhan dan kebijaksanaan, tampil mencolok namun tetap ringan dipakai seharian.',
    highlights: [
      'Motif awan Mega Mendung khas pesisir Cirebon penuh karakter',
      'Katun Batik adem dengan karet elastis anti-pusing',
      'Dilengkapi Backing Card Cuppa & Tag QR Edukasi Batik'
    ]
  },
  'keychain-bunga': {
    id: 'keychain-bunga',
    title: 'Keychain Bunga Nusantara',
    fabric: 'Batik Floral',
    badge: '3D GLB • Batik Floral',
    tag: 'Batik Floral',
    path: './assets/models/keychain-bunga.glb',
    catalogId: 'keychain-bunga-nusantara',
    eduId: 'batik',
    motifKey: 'sekar-jagad',
    proceduralFallback: 'keychain',
    initialRotation: { x: 0, y: 0, z: 0 },
    scaleMultiplier: 1.0,
    // Front-slight-3/4 view (~80° polar) showcasing 5 petals, pearl bead & gold clasp
    camera: { polarDeg: 80, azimuthDeg: 18, distance: 4.1 },
    desc: 'Gantungan kunci berbentuk kelopak bunga kain buatan tangan dengan aksen mutiara di tengah dan kait lobster emas, manis sebagai pemanis tas maupun kunci.',
    highlights: [
      'Kelopak bunga kain jahitan tangan dengan pusat mutiara berkilau',
      'Hardware Gold Lobster Clasp & ring putar kokoh anti-karat',
      'Ringan dan manis untuk totebag, pouch, maupun kunci harian'
    ]
  },
  'keychain-multifungsi': {
    id: 'keychain-multifungsi',
    title: 'Keychain Multifungsi Songket',
    fabric: 'Songket Gold Maroon',
    badge: '3D GLB • Songket Gold Maroon',
    tag: 'Songket Gold Maroon',
    path: './assets/models/keychain-multifungsi-songket.glb',
    catalogId: 'keychain-multifungsi-songket',
    eduId: 'songket',
    motifKey: 'songket-gold-maroon',
    proceduralFallback: 'keychain',
    initialRotation: { x: 0, y: 0, z: 0 },
    scaleMultiplier: 1.0,
    // Front-slight-3/4 view (~80° polar) showcasing Songket strap, woven tag & gold charm
    camera: { polarDeg: 80, azimuthDeg: 20, distance: 4.1 },
    desc: 'Aksesori gantungan multifungsi berbahan kain Songket yang praktis dan kokoh untuk tas ransel, totebag, kunci, sekaligus tempat penyimpanan barang kecil harian.',
    highlights: [
      'Strap tenun Songket Gold Maroon berlapis penguat dalam kokoh',
      'Label woven Lokaku & pengait logam emas siap aktivitas harian',
      'Praktis sekaligus membawa cerita budaya Palembang ke mana saja'
    ]
  },
  sosbag: {
    id: 'sosbag',
    title: 'Kraft SOS Gift Bag + Pita Dusty Rose',
    fabric: 'Kemasan Bundling',
    badge: '3D Packaging • Min. 2 Aksesori',
    tag: 'Kemasan Spesial Bundling',
    // Set path: './assets/models/sos-bag.glb' if you add a .glb export later
    path: null,
    catalogId: 'bundle-lokaku-keychain-set',
    eduId: 'songket',
    motifKey: 'songket-gold-maroon',
    proceduralFallback: 'sosbag',
    initialRotation: { x: 0, y: 0, z: 0 },
    scaleMultiplier: 1.0,
    camera: { polarDeg: 78, azimuthDeg: 22, distance: 4.3 },
    desc: 'Kemasan spesial untuk pembelian minimal 2 aksesori atau paket 4–5 pcs: paperbag kraft ramah lingkungan lengkap dengan pita satin dusty rose dan hangtag QR.',
    highlights: [
      'Kertas Kraft tebal kokoh dengan lipatan gusset presisi',
      'Pita satin Dusty Rose (#9F7771) + Hangtag QR Edukasi',
      'Siap dijadikan hampers/kado sahabat tanpa bungkus ulang'
    ]
  }
};

// Backwards-compatible aliases
const MODEL_ALIASES = {
  scrunchie: 'scrunchie-songket',
  keychain: 'keychain-multifungsi',
  swatch: 'scrunchie-songket'
};

export const STAGE_MODE_META = MODEL_3D_CATALOG;

/* ==========================================================================
   MODULE STATE
   ========================================================================== */
const stageState = {
  scene: null,
  camera: null,
  renderer: null,
  controls: null,
  rootGroup: null,
  activeMeshGroup: null,
  gltfLoader: null,
  glbCache: new Map(),
  loadRequestId: 0,
  currentMode: 'scrunchie-songket',
  isTransitioning: false,
  isVisible: true,
  rafId: null,
  clock: null,
  autoRotatePreferred: true,
  autoRotateResumeTimer: null,
  lightingTheme: 'light',
  lights: {
    key: null,
    fill: null,
    rim: null,
    shadowPlane: null
  },
  textures: {
    songket: null,
    batik: null,
    kraft: null,
    bump: null
  }
};

/* ==========================================================================
   PROCEDURAL CANVAS TEXTURE GENERATORS (ALTERNATIVES WHEN ASSETS NOT READY)
   ========================================================================== */

/**
 * Rich Procedural Nusantara Songket CanvasTexture using Lokaku exact palette:
 * #862921 (maroon), #947D4D (gold), #EBD8C2 (cream), #5A4A60 (plum)
 */
function createProceduralSongketTexture() {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Deep Maroon & Plum woven silk base gradient
  const baseGrad = ctx.createLinearGradient(0, 0, size, size);
  baseGrad.addColorStop(0, LOKAKU_PALETTE.maroonPrimary);
  baseGrad.addColorStop(0.5, '#6E2326');
  baseGrad.addColorStop(1, LOKAKU_PALETTE.plumAccent);
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, size, size);

  // Fine warp & weft thread micro-lines
  ctx.strokeStyle = 'rgba(235, 216, 194, 0.08)';
  ctx.lineWidth = 1;
  for (let i = 0; i < size; i += 6) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, size);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(size, i);
    ctx.stroke();
  }

  // Geometric Songket Lepus / Bungo Pacik Diamonds
  const tile = 128;
  for (let y = 0; y <= size; y += tile) {
    for (let x = 0; x <= size; x += tile) {
      const cx = x + tile / 2;
      const cy = y + tile / 2;

      // Outer Gold Diamond
      ctx.strokeStyle = LOKAKU_PALETTE.goldSongket;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(cx, y + 8);
      ctx.lineTo(x + tile - 8, cy);
      ctx.lineTo(cx, y + tile - 8);
      ctx.lineTo(x + 8, cy);
      ctx.closePath();
      ctx.stroke();

      // Inner Stepped Cream/Gold Songket Border
      ctx.strokeStyle = LOKAKU_PALETTE.bgCream;
      ctx.globalAlpha = 0.72;
      ctx.lineWidth = 1.8;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(cx, y + 22);
      ctx.lineTo(x + tile - 22, cy);
      ctx.lineTo(cx, y + tile - 22);
      ctx.lineTo(x + 22, cy);
      ctx.closePath();
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;

      // 8-Petal Songket Star Flower at Center
      ctx.fillStyle = '#C9AE74';
      for (let a = 0; a < 8; a++) {
        const angle = (a * Math.PI) / 4;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.moveTo(0, -6);
        ctx.quadraticCurveTo(7, -18, 0, -28);
        ctx.quadraticCurveTo(-7, -18, 0, -6);
        ctx.fill();
        ctx.restore();
      }

      // Center Jewel Dot
      ctx.fillStyle = LOKAKU_PALETTE.bgCream;
      ctx.beginPath();
      ctx.arc(cx, cy, 6.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = LOKAKU_PALETTE.maroonPrimary;
      ctx.beginPath();
      ctx.arc(cx, cy, 3, 0, Math.PI * 2);
      ctx.fill();

      // Corner Tumpal / Pucuk Rebung Accents
      ctx.fillStyle = LOKAKU_PALETTE.goldSongket;
      ctx.beginPath();
      ctx.arc(x, y, 7, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2.2, 2.2);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

/**
 * Rich Procedural Batik Sekar Kawung CanvasTexture (Cream, Maroon, Gold, Slate)
 */
function createProceduralBatikTexture() {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Warm Primisima Cotton Cream Background
  ctx.fillStyle = LOKAKU_PALETTE.bgCream;
  ctx.fillRect(0, 0, size, size);

  // Subtle wax crackle & cotton grain
  ctx.fillStyle = 'rgba(99, 50, 49, 0.045)';
  for (let i = 0; i < 1800; i++) {
    const rx = (i * 173) % size;
    const ry = (i * 293) % size;
    ctx.fillRect(rx, ry, 2, 2);
  }

  const tile = 128;
  for (let y = 0; y < size; y += tile) {
    for (let x = 0; x < size; x += tile) {
      const cx = x + tile / 2;
      const cy = y + tile / 2;

      // 4 Kawung Lobes in Maroon Primary
      const lobes = [
        { dx: 24, dy: -24, rot: -Math.PI / 4 },
        { dx: -24, dy: -24, rot: Math.PI / 4 },
        { dx: 24, dy: 24, rot: Math.PI / 4 },
        { dx: -24, dy: 24, rot: -Math.PI / 4 }
      ];

      lobes.forEach(({ dx, dy, rot }) => {
        ctx.save();
        ctx.translate(cx + dx, cy + dy);
        ctx.rotate(rot);

        ctx.fillStyle = LOKAKU_PALETTE.maroonPrimary;
        ctx.beginPath();
        ctx.ellipse(0, 0, 26, 15, 0, 0, Math.PI * 2);
        ctx.fill();

        // Cecek (Batik wax dots) inside lobe
        ctx.strokeStyle = LOKAKU_PALETTE.bgCream;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.ellipse(0, 0, 17, 8.5, 0, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = LOKAKU_PALETTE.goldSongket;
        ctx.beginPath();
        ctx.arc(-7, 0, 2.5, 0, Math.PI * 2);
        ctx.arc(7, 0, 2.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      });

      // Center Sekar Accent
      ctx.fillStyle = LOKAKU_PALETTE.goldSongket;
      ctx.beginPath();
      ctx.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = LOKAKU_PALETTE.bgCream;
      ctx.beginPath();
      ctx.arc(cx, cy, 3.5, 0, Math.PI * 2);
      ctx.fill();

      // Corner Isen-isen Dots
      ctx.fillStyle = LOKAKU_PALETTE.deepEspresso;
      [
        [x + tile / 2, y + 8],
        [x + tile / 2, y + tile - 8],
        [x + 8, y + tile / 2],
        [x + tile - 8, y + tile / 2]
      ].forEach(([px, py]) => {
        ctx.beginPath();
        ctx.arc(px, py, 3.2, 0, Math.PI * 2);
        ctx.fill();
      });
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 2);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

/**
 * Procedural Kraft Paper + Lokaku Branded Front Print Texture for SOS Bag 3D
 */
function createKraftBagFrontTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');

  // Warm Brown Kraft Base
  const grad = ctx.createLinearGradient(0, 0, 512, 640);
  grad.addColorStop(0, '#C9A27B');
  grad.addColorStop(1, '#B38B64');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 640);

  // Subtle organic Kraft fiber streaks
  ctx.strokeStyle = 'rgba(99, 50, 49, 0.08)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 320; i++) {
    const y = (i * 19) % 640;
    const x = (i * 73) % 480;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 22, y + 1);
    ctx.stroke();
  }

  // Printed Lokaku Typography in Center-Bottom of Bag
  ctx.save();
  ctx.textAlign = 'center';

  // Decorative Wastra Line
  ctx.strokeStyle = LOKAKU_PALETTE.maroonPrimary;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(136, 355);
  ctx.lineTo(376, 355);
  ctx.stroke();

  // Brand Name with Lokaku Multi-Tone Feel
  ctx.font = 'bold 74px Georgia, serif';
  ctx.fillStyle = LOKAKU_PALETTE.maroonPrimary;
  ctx.fillText('Lokaku', 256, 430);

  ctx.font = 'italic 20px Georgia, serif';
  ctx.fillStyle = LOKAKU_PALETTE.deepEspresso;
  ctx.fillText('Fear Of Missing One – Lokal Trendy', 256, 466);

  // Small Eco Craft Stamp
  ctx.font = 'bold 14px sans-serif';
  ctx.fillStyle = 'rgba(99, 50, 49, 0.72)';
  ctx.fillText('HANDCRAFTED BATIK & SONGKET • INDONESIA', 256, 540);
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Woven Fabric Micro-Bump CanvasTexture for realistic silk/cotton sheen
 */
function createWeaveBumpTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);

  ctx.fillStyle = '#B8B8B8';
  for (let y = 0; y < size; y += 4) {
    for (let x = (y % 8 === 0 ? 0 : 2); x < size; x += 4) {
      ctx.fillRect(x, y, 2, 2);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(18, 18);
  return tex;
}

/**
 * Check if an optional local file actually exists before invoking Three.js loaders
 * Avoids broken textures or red 404 console spam when assets are not uploaded yet
 */
async function checkOptionalAssetExists(relativePath) {
  if (typeof window === 'undefined' || window.location.protocol === 'file:') {
    return false;
  }
  try {
    const res = await fetch(relativePath, { method: 'HEAD', cache: 'no-cache' });
    if (!res.ok) return false;
    const contentType = res.headers.get('content-type') || '';
    // Make sure SPA dev servers don't return index.html for missing assets
    if (contentType.includes('text/html')) return false;
    return true;
  } catch {
    return false;
  }
}

/* ==========================================================================
   SCENE A — HERO PROCEDURAL 3D FLOWING FABRIC (#hero-fabric-canvas)
   ========================================================================== */
function initHeroFabricScene() {
  const canvas = document.getElementById('hero-fabric-canvas');
  if (!canvas) return;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 50);
  camera.position.set(0, -0.6, 6.2);

  // Warm Studio Lighting (Ambient + Key Directional + Gold Rim Light)
  const ambientLight = new THREE.AmbientLight('#FFF3E2', 1.35);
  scene.add(ambientLight);

  const dirLight = new THREE.DirectionalLight('#FFF6EA', 1.85);
  dirLight.position.set(3.5, 4.5, 5.0);
  scene.add(dirLight);

  const goldRimLight = new THREE.PointLight('#D6B26E', 2.4, 16);
  goldRimLight.position.set(-4.2, 2.4, 3.2);
  scene.add(goldRimLight);

  const roseFillLight = new THREE.PointLight(LOKAKU_PALETTE.pinkPastel, 1.1, 14);
  roseFillLight.position.set(3.8, -2.5, 2.5);
  scene.add(roseFillLight);

  // Procedural Songket/Batik Texture Fallback Ready Immediately
  const proceduralTex = createProceduralSongketTexture();
  proceduralTex.repeat.set(3.2, 2.2);
  const bumpTex = createWeaveBumpTexture();

  // High-segment PlaneGeometry for silky wave displacement
  const isMobile = window.innerWidth < 768;
  const segX = isMobile ? 56 : 88;
  const segY = isMobile ? 38 : 60;
  const geometry = new THREE.PlaneGeometry(13.5, 8.5, segX, segY);

  // Store base coordinates for fast real-time sine displacement
  const posAttr = geometry.attributes.position;
  const baseCoords = new Float32Array(posAttr.count * 2);
  for (let i = 0; i < posAttr.count; i++) {
    baseCoords[i * 2] = posAttr.getX(i);
    baseCoords[i * 2 + 1] = posAttr.getY(i);
  }

  const material = new THREE.MeshStandardMaterial({
    map: proceduralTex,
    bumpMap: bumpTex,
    bumpScale: 0.018,
    roughness: 0.46,
    metalness: 0.22,
    transparent: true,
    opacity: 0.42,
    side: THREE.DoubleSide
  });

  const fabricMesh = new THREE.Mesh(geometry, material);
  fabricMesh.rotation.set(-0.28, -0.12, 0.08);
  fabricMesh.position.set(0.3, 0.1, -0.4);
  scene.add(fabricMesh);

  // Automatically override with assets/images/kain-songket.jpg ONLY if present & valid
  checkOptionalAssetExists('assets/images/kain-songket.jpg').then((exists) => {
    if (!exists) return;
    const loader = new THREE.TextureLoader();
    loader.load(
      'assets/images/kain-songket.jpg',
      (loadedTex) => {
        loadedTex.wrapS = THREE.RepeatWrapping;
        loadedTex.wrapT = THREE.RepeatWrapping;
        loadedTex.repeat.set(2.5, 1.8);
        loadedTex.colorSpace = THREE.SRGBColorSpace;
        material.map = loadedTex;
        material.needsUpdate = true;
      },
      undefined,
      () => {
        // Keep procedural fallback silently
      }
    );
  });

  // Pointer Reactivity (Mouse & Touch)
  const pointer = { targetX: 0, targetY: 0, x: 0, y: 0 };
  const handlePointer = (clientX, clientY) => {
    pointer.targetX = (clientX / window.innerWidth) * 2 - 1;
    pointer.targetY = -(clientY / window.innerHeight) * 2 + 1;
  };

  window.addEventListener(
    'pointermove',
    (e) => handlePointer(e.clientX, e.clientY),
    { passive: true }
  );

  // Resize Handler
  const resizeHero = () => {
    const parent = canvas.parentElement;
    if (!parent) return;
    const w = parent.clientWidth;
    const h = parent.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(h, 1);
    camera.updateProjectionMatrix();
  };
  resizeHero();
  window.addEventListener('resize', resizeHero, { passive: true });

  // Pause Hero WebGL when scrolled completely out of viewport for mobile battery savings
  let heroVisible = true;
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        heroVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    io.observe(canvas);
  }

  // Real-Time Flowing Silk/Songket Sine-Wave Physics
  const clock = new THREE.Clock();
  let frameCount = 0;

  const animateHero = () => {
    requestAnimationFrame(animateHero);
    if (!heroVisible) return;

    const t = clock.getElapsedTime();
    pointer.x += (pointer.targetX - pointer.x) * 0.05;
    pointer.y += (pointer.targetY - pointer.y) * 0.05;

    for (let i = 0; i < posAttr.count; i++) {
      const bx = baseCoords[i * 2];
      const by = baseCoords[i * 2 + 1];

      const primaryWave = Math.sin(bx * 0.62 + t * 0.95) * 0.34;
      const crossWave = Math.cos(by * 0.78 - t * 0.72) * 0.24;
      const silkRipple = Math.sin((bx + by) * 1.35 + t * 1.45) * 0.11;

      // Subtle interactive ripple near pointer
      const dx = bx - pointer.x * 4.2;
      const dy = by - pointer.y * 2.6;
      const distSq = dx * dx + dy * dy;
      const pointerWave = Math.exp(-distSq * 0.18) * 0.36;

      posAttr.setZ(i, primaryWave + crossWave + silkRipple + pointerWave);
    }

    posAttr.needsUpdate = true;
    // Recompute normals every 2nd frame for smooth gold rim specular highlights at 60fps
    if (frameCount % 2 === 0) {
      geometry.computeVertexNormals();
    }
    frameCount++;

    fabricMesh.rotation.y = -0.12 + pointer.x * 0.06;
    fabricMesh.rotation.x = -0.28 + pointer.y * 0.04;

    renderer.render(scene, camera);
  };

  animateHero();
}

/* ==========================================================================
   PROCEDURAL 3D PRODUCT BUILDERS (SCENE B FALLBACKS & MODES)
   ========================================================================== */

/**
 * Shared Gold Hardware Material
 */
function createGoldMaterial() {
  return new THREE.MeshStandardMaterial({
    color: '#D5B067',
    roughness: 0.24,
    metalness: 0.86
  });
}

/**
 * Create a Rounded Rectangle THREE.Shape
 */
function createRoundedRectShape(width, height, radius) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

/**
 * Mode 1: Keychain 3D Tag (Rounded Wastra Strap Tag + Gold Ring + Lobster Clasp + Mini Pearl Charm)
 */
function buildProceduralKeychain() {
  const group = new THREE.Group();
  const goldMat = createGoldMaterial();

  // 1. Rounded Fabric Tag Core
  const tagShape = createRoundedRectShape(1.36, 2.48, 0.36);
  const extrudeGeo = new THREE.ExtrudeGeometry(tagShape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelSegments: 5,
    steps: 1,
    bevelSize: 0.045,
    bevelThickness: 0.045
  });
  extrudeGeo.center();

  const edgeFabricMat = new THREE.MeshStandardMaterial({
    color: LOKAKU_PALETTE.maroonPrimary,
    bumpMap: stageState.textures.bump,
    bumpScale: 0.015,
    roughness: 0.65,
    metalness: 0.08
  });

  const tagCore = new THREE.Mesh(extrudeGeo, edgeFabricMat);
  tagCore.position.y = -0.34;
  group.add(tagCore);

  // 2. Textured Songket & Batik Front/Back Inlay Panels
  const inlayShape = createRoundedRectShape(1.16, 2.24, 0.28);
  const inlayGeo = new THREE.ShapeGeometry(inlayShape);
  // Normalize UVs cleanly
  const uv = inlayGeo.attributes.uv;
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, (uv.getX(i) + 0.6) / 1.2, (uv.getY(i) + 1.15) / 2.3);
  }

  const frontMat = new THREE.MeshStandardMaterial({
    map: stageState.textures.songket,
    bumpMap: stageState.textures.bump,
    bumpScale: 0.02,
    roughness: 0.44,
    metalness: 0.24
  });

  const backMat = new THREE.MeshStandardMaterial({
    map: stageState.textures.batik,
    bumpMap: stageState.textures.bump,
    bumpScale: 0.016,
    roughness: 0.58,
    metalness: 0.06
  });

  const frontFace = new THREE.Mesh(inlayGeo, frontMat);
  frontFace.position.set(0, -0.34, 0.118);
  group.add(frontFace);

  const backFace = new THREE.Mesh(inlayGeo, backMat);
  backFace.rotation.y = Math.PI;
  backFace.position.set(0, -0.34, -0.118);
  group.add(backFace);

  // 3. Woven Cream "LOKAKU" Label Patch on Lower Tag
  const labelGeo = new THREE.BoxGeometry(0.76, 0.3, 0.03);
  const labelMat = new THREE.MeshStandardMaterial({
    color: LOKAKU_PALETTE.bgCream,
    roughness: 0.7
  });
  const labelPatch = new THREE.Mesh(labelGeo, labelMat);
  labelPatch.position.set(0, -0.95, 0.125);
  group.add(labelPatch);

  // Gold rivet eyelet at top of fabric tag
  const grommetGeo = new THREE.TorusGeometry(0.13, 0.035, 16, 32);
  const grommet = new THREE.Mesh(grommetGeo, goldMat);
  grommet.position.set(0, 0.66, 0);
  group.add(grommet);

  // 4. Gold Split Keyring
  const ringGeo = new THREE.TorusGeometry(0.34, 0.045, 20, 48);
  const keyRing = new THREE.Mesh(ringGeo, goldMat);
  keyRing.position.set(0, 0.96, 0);
  keyRing.rotation.y = 0.25;
  group.add(keyRing);

  // 5. Swivel Collar + Stylized Lobster Clasp at Top
  const swivelCylinder = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.16, 20), goldMat);
  swivelCylinder.position.set(0, 1.33, 0);
  group.add(swivelCylinder);

  const claspLoop = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.042, 16, 32), goldMat);
  claspLoop.scale.set(0.82, 1.35, 1);
  claspLoop.position.set(0, 1.62, 0);
  group.add(claspLoop);

  // 6. Cute Mini Flower + Pearl Side Charm
  const charmGroup = new THREE.Group();
  charmGroup.position.set(0.36, 0.72, 0.12);
  const petalMat = new THREE.MeshStandardMaterial({
    color: LOKAKU_PALETTE.dustyRose,
    roughness: 0.52
  });
  for (let p = 0; p < 5; p++) {
    const a = (p / 5) * Math.PI * 2;
    const petal = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 16), petalMat);
    petal.scale.set(1, 0.68, 0.42);
    petal.position.set(Math.cos(a) * 0.14, Math.sin(a) * 0.14, 0);
    petal.rotation.z = a;
    charmGroup.add(petal);
  }
  const pearlMat = new THREE.MeshStandardMaterial({
    color: '#FFFDF9',
    roughness: 0.18,
    metalness: 0.12
  });
  const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.085, 20, 20), pearlMat);
  pearl.position.z = 0.04;
  charmGroup.add(pearl);
  group.add(charmGroup);

  return group;
}

/**
 * Mode 2: Scrunchie 3D Ring (Sculpted Ruffled TorusGeometry with Rippled Fabric Folds & Batik Texture)
 */
function buildProceduralScrunchie() {
  const group = new THREE.Group();

  const radialSegs = 64;
  const tubularSegs = 200;
  const geo = new THREE.TorusGeometry(1.06, 0.44, radialSegs, tubularSegs);

  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const uAngle = uv.getX(i) * Math.PI * 2;
    const vAngle = uv.getY(i) * Math.PI * 2;

    // Center of tube cross-section at uAngle
    const cx = Math.cos(uAngle) * 1.06;
    const cy = Math.sin(uAngle) * 1.06;

    const dx = v.x - cx;
    const dy = v.y - cy;
    const dz = v.z;

    // Multi-harmonic fabric gathering / ruffle folds
    const majorPleat = Math.sin(uAngle * 16 + Math.sin(vAngle) * 0.8) * 0.16;
    const minorPleat = Math.cos(uAngle * 32 - vAngle * 1.4) * 0.065;
    const outerFrill = (0.5 + 0.5 * Math.cos(vAngle)) * Math.sin(uAngle * 22) * 0.07;

    const scale = 1 + majorPleat + minorPleat;
    v.x = cx + dx * scale;
    v.y = cy + dy * scale;
    v.z = dz * (1 + majorPleat * 0.75) + outerFrill;

    pos.setXYZ(i, v.x, v.y, v.z);
  }

  geo.computeVertexNormals();

  const batikScrunchieTex = stageState.textures.batik.clone();
  batikScrunchieTex.needsUpdate = true;
  batikScrunchieTex.repeat.set(6, 2.2);

  const mat = new THREE.MeshStandardMaterial({
    map: batikScrunchieTex,
    bumpMap: stageState.textures.bump,
    bumpScale: 0.022,
    roughness: 0.56,
    metalness: 0.06
  });

  const torusMesh = new THREE.Mesh(geo, mat);
  torusMesh.rotation.x = 0.42;
  torusMesh.rotation.y = -0.25;
  group.add(torusMesh);

  // Small Woven Lokaku Sewn Side Tag on Scrunchie
  const sideTag = new THREE.Mesh(
    new THREE.BoxGeometry(0.36, 0.22, 0.04),
    new THREE.MeshStandardMaterial({ color: LOKAKU_PALETTE.maroonPrimary, roughness: 0.6 })
  );
  sideTag.position.set(1.48, 0.1, 0.08);
  sideTag.rotation.z = -0.18;
  group.add(sideTag);

  return group;
}

/**
 * Mode 3: SOS Bag Kraft 3D (Folded Brown Kraft SOS Bag + Dusty Pink Ribbon Bow + Round QR Hangtag)
 */
function buildProceduralSOSBag() {
  const group = new THREE.Group();

  const kraftSideMat = new THREE.MeshStandardMaterial({
    color: '#BA926B',
    bumpMap: stageState.textures.bump,
    bumpScale: 0.012,
    roughness: 0.82,
    metalness: 0.02
  });

  const kraftFrontMat = new THREE.MeshStandardMaterial({
    map: stageState.textures.kraft,
    bumpMap: stageState.textures.bump,
    bumpScale: 0.012,
    roughness: 0.78,
    metalness: 0.03
  });

  // Main SOS Bag Body (6-face material array so front shows printed Lokaku logo)
  const bagGeo = new THREE.BoxGeometry(1.75, 2.25, 0.78);
  const bagMaterials = [
    kraftSideMat, // right
    kraftSideMat, // left
    kraftSideMat, // top
    kraftSideMat, // bottom
    kraftFrontMat, // front
    kraftSideMat // back
  ];
  const bagBody = new THREE.Mesh(bagGeo, bagMaterials);
  bagBody.position.y = -0.18;
  group.add(bagBody);

  // Folded Top SOS Bag Flap Cuff
  const flapGeo = new THREE.BoxGeometry(1.79, 0.42, 0.82);
  const flapMesh = new THREE.Mesh(flapGeo, kraftSideMat);
  flapMesh.position.set(0, 0.82, 0.02);
  flapMesh.rotation.x = 0.05;
  group.add(flapMesh);

  // Side Gusset Crease Lines
  const creaseMat = new THREE.MeshStandardMaterial({ color: '#8F6A48', roughness: 0.9 });
  [-0.88, 0.88].forEach((xPos) => {
    const crease = new THREE.Mesh(new THREE.BoxGeometry(0.02, 2.18, 0.04), creaseMat);
    crease.position.set(xPos, -0.18, 0);
    group.add(crease);
  });

  // Dusty Rose Satin Ribbon Bow (#9F7771)
  const ribbonMat = new THREE.MeshStandardMaterial({
    color: LOKAKU_PALETTE.dustyRose,
    roughness: 0.34,
    metalness: 0.16,
    side: THREE.DoubleSide
  });

  const bowGroup = new THREE.Group();
  bowGroup.position.set(0, 0.76, 0.45);

  // Left & Right Satin Bow Loops
  const loopGeo = new THREE.TorusGeometry(0.28, 0.095, 16, 36);
  const leftLoop = new THREE.Mesh(loopGeo, ribbonMat);
  leftLoop.scale.set(1.35, 0.78, 0.55);
  leftLoop.position.set(-0.34, 0.06, 0);
  leftLoop.rotation.z = 0.22;
  bowGroup.add(leftLoop);

  const rightLoop = new THREE.Mesh(loopGeo, ribbonMat);
  rightLoop.scale.set(1.35, 0.78, 0.55);
  rightLoop.position.set(0.34, 0.06, 0);
  rightLoop.rotation.z = -0.22;
  bowGroup.add(rightLoop);

  // Ribbon Center Knot
  const knot = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, 0.14), ribbonMat);
  knot.position.set(0, 0.04, 0.04);
  bowGroup.add(knot);

  // Twin Flowing Ribbon Tails
  [-1, 1].forEach((dir) => {
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.68, 0.03), ribbonMat);
    tail.position.set(dir * 0.24, -0.28, 0.02);
    tail.rotation.z = dir * -0.34;
    bowGroup.add(tail);
  });

  group.add(bowGroup);

  // Round Cream "THANK YOU + QR" Hangtag below the bow
  const tagMat = new THREE.MeshStandardMaterial({
    color: '#F7E9D6',
    roughness: 0.65
  });
  const roundTag = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.04, 32), tagMat);
  roundTag.rotation.x = Math.PI / 2;
  roundTag.position.set(0, 0.36, 0.44);
  group.add(roundTag);

  // Mini QR Square Graphic on Hangtag
  const qrSquare = new THREE.Mesh(
    new THREE.BoxGeometry(0.19, 0.19, 0.045),
    new THREE.MeshStandardMaterial({ color: LOKAKU_PALETTE.maroonPrimary, roughness: 0.5 })
  );
  qrSquare.position.set(0, 0.33, 0.445);
  group.add(qrSquare);

  return group;
}

/**
 * Mode 4: Fabric Swatch (Draped Dual Songket & Batik Comparison Panels on Brass Hanger)
 */
function buildProceduralSwatch() {
  const group = new THREE.Group();
  const goldMat = createGoldMaterial();

  // Brass Display Rod
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 2.5, 24), goldMat);
  rod.rotation.z = Math.PI / 2;
  rod.position.set(0, 1.05, 0);
  group.add(rod);

  [-1.25, 1.25].forEach((endX) => {
    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.085, 16, 16), goldMat);
    finial.position.set(endX, 1.05, 0);
    group.add(finial);
  });

  // Helper to create softly draped cloth swatch
  const makeDrapedPanel = (tex, xOffset, zOffset, tiltY) => {
    const geo = new THREE.PlaneGeometry(1.18, 1.95, 28, 36);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i);
      const y = p.getY(i);
      const hangFactor = (1.0 - y / 0.98) * 0.5;
      const wave = Math.sin(x * 5.2) * 0.085 * hangFactor + Math.cos(y * 2.5) * 0.04;
      p.setZ(i, wave);
    }
    geo.computeVertexNormals();

    const panelTex = tex.clone();
    panelTex.needsUpdate = true;
    panelTex.repeat.set(1.8, 2.4);

    const mat = new THREE.MeshStandardMaterial({
      map: panelTex,
      bumpMap: stageState.textures.bump,
      bumpScale: 0.02,
      roughness: 0.46,
      metalness: 0.18,
      side: THREE.DoubleSide
    });

    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(xOffset, 0.06, zOffset);
    mesh.rotation.y = tiltY;
    return mesh;
  };

  group.add(makeDrapedPanel(stageState.textures.songket, -0.52, 0.08, 0.14));
  group.add(makeDrapedPanel(stageState.textures.batik, 0.52, -0.08, -0.14));

  return group;
}

/**
 * Factory dispatcher for the 4 Showcase Modes
 */
function buildModelForMode(mode) {
  // If user dropped a custom lokaku-product.glb and selected keychain/default, clone it if desired
  if (mode === 'glb' && stageState.glbTemplate) {
    return stageState.glbTemplate.clone(true);
  }
  switch (mode) {
    case 'scrunchie':
      return buildProceduralScrunchie();
    case 'sosbag':
      return buildProceduralSOSBag();
    case 'swatch':
      return buildProceduralSwatch();
    case 'keychain':
    default:
      return buildProceduralKeychain();
  }
}

/**
 * Dispose geometry & non-shared materials cleanly on mode switch
 */
function disposeGroup(group) {
  if (!group) return;
  const sharedTextures = new Set(Object.values(stageState.textures));
  group.traverse((obj) => {
    if (obj.isMesh) {
      obj.geometry?.dispose();
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((m) => {
        if (!m) return;
        if (m.map && !sharedTextures.has(m.map)) m.map.dispose();
        m.dispose();
      });
    }
  });
}

/* ==========================================================================
   SCENE B — INTERACTIVE 3D PBR STUDIO SHOWCASE (#product-3d-canvas)
   ========================================================================== */

/** Resolve any model ID or legacy alias into a valid MODEL_3D_CATALOG key */
function resolveModelId(id) {
  if (id && MODEL_3D_CATALOG[id]) return id;
  if (id && MODEL_ALIASES[id]) return MODEL_ALIASES[id];
  return 'scrunchie-songket';
}

/** Convert tailored polar/azimuth/distance config to Cartesian camera coordinates */
function getCameraCoordsForConfig(config) {
  const cam = config?.camera || { polarDeg: 75, azimuthDeg: 20, distance: 4.1 };
  const phi = THREE.MathUtils.degToRad(cam.polarDeg ?? 75);
  const theta = THREE.MathUtils.degToRad(cam.azimuthDeg ?? 20);
  const r = cam.distance ?? 4.1;
  return {
    x: r * Math.sin(phi) * Math.sin(theta),
    y: r * Math.cos(phi),
    z: r * Math.sin(phi) * Math.cos(theta)
  };
}

/** Update the sleek percentage loading bar overlay on #showcase-3d */
function setStageLoader(visible, percent = 0, label = 'Memuat model 3D...') {
  const loaderEl = document.getElementById('stage-loader');
  const barEl = document.getElementById('stage-loader-bar');
  const pctEl = document.getElementById('stage-loader-percent');
  const lblEl = document.getElementById('stage-loader-label');
  if (!loaderEl) return;

  if (!visible) {
    loaderEl.setAttribute('hidden', '');
    return;
  }

  const clamped = Math.max(0, Math.min(100, Math.round(percent)));
  loaderEl.removeAttribute('hidden');
  if (barEl) barEl.style.width = `${clamped}%`;
  if (pctEl) pctEl.textContent = `${clamped}%`;
  if (lblEl) lblEl.textContent = label;
}

/** Show or hide the subtle non-intrusive Preview Mode fallback badge */
function setFallbackBadgeVisible(visible) {
  const badgeEl = document.getElementById('stage-fallback-badge');
  if (!badgeEl) return;
  if (visible) {
    badgeEl.removeAttribute('hidden');
  } else {
    badgeEl.setAttribute('hidden', '');
  }
}

/**
 * Auto-Normalize Pipeline (`normalizeModel(gltfScene, config)`):
 * - Applies easy-to-edit `config.initialRotation`
 * - Computes bounding box via `THREE.Box3().setFromObject(root)`
 * - Shifts geometric center exactly to `(0, 0, 0)`
 * - Uniformly scales largest dimension to `2.3` world units * `config.scaleMultiplier`
 * - Enables shadow casting/receiving, high texture anisotropy, and DoubleSide for thin fabrics
 */
function normalizeModel(gltfScene, config = {}) {
  const wrapper = new THREE.Group();
  wrapper.name = `normalized-${config.id || 'model'}`;
  wrapper.userData.isCachedGlb = true;

  const rot = config.initialRotation || { x: 0, y: 0, z: 0 };
  gltfScene.rotation.set(rot.x || 0, rot.y || 0, rot.z || 0);
  gltfScene.updateMatrixWorld(true);

  const box = new THREE.Box3().setFromObject(gltfScene);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z, 0.001);

  // Shift geometric center to exact origin (0, 0, 0)
  gltfScene.position.sub(center);

  // Uniformly fit largest dimension to 2.3 world units * scaleMultiplier
  const targetScale = (NORMALIZE_TARGET_SIZE / maxDim) * (config.scaleMultiplier ?? 1.0);
  wrapper.add(gltfScene);
  wrapper.scale.setScalar(targetScale);

  const maxAnisotropy = stageState.renderer
    ? Math.min(8, stageState.renderer.capabilities.getMaxAnisotropy())
    : 4;

  const textureSlots = ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'aoMap', 'bumpMap'];

  gltfScene.traverse((child) => {
    if (!child.isMesh) return;
    child.castShadow = true;
    child.receiveShadow = true;

    const materials = Array.isArray(child.material) ? child.material : [child.material];
    materials.forEach((mat) => {
      if (!mat) return;
      mat.side = THREE.DoubleSide;
      if ('envMapIntensity' in mat && (mat.envMapIntensity === undefined || mat.envMapIntensity === 1)) {
        mat.envMapIntensity = 1.0;
      }
      textureSlots.forEach((slot) => {
        if (mat[slot]) {
          mat[slot].anisotropy = maxAnisotropy;
          mat[slot].needsUpdate = true;
        }
      });
      mat.needsUpdate = true;
    });
  });

  return wrapper;
}

/** Mount a 3D mesh group onto rootGroup with smooth GSAP scale-in & gentle Y-spin */
function mountActiveMesh(nextGroup, animate = true) {
  const { rootGroup } = stageState;
  if (!rootGroup || !nextGroup) return;

  const swapMesh = () => {
    if (stageState.activeMeshGroup) {
      rootGroup.remove(stageState.activeMeshGroup);
      // Never dispose cached GLB scenes so re-selecting them stays instant
      if (!stageState.activeMeshGroup.userData?.isCachedGlb) {
        disposeGroup(stageState.activeMeshGroup);
      }
    }
    rootGroup.add(nextGroup);
    stageState.activeMeshGroup = nextGroup;
  };

  if (animate && window.gsap) {
    window.gsap.killTweensOf(rootGroup.scale);
    window.gsap.killTweensOf(rootGroup.rotation);
    stageState.isTransitioning = true;

    window.gsap.to(rootGroup.scale, {
      x: 0.12,
      y: 0.12,
      z: 0.12,
      duration: 0.2,
      ease: 'power2.in',
      onComplete: () => {
        swapMesh();
        rootGroup.rotation.y -= Math.PI * 0.45;
        window.gsap.to(rootGroup.rotation, {
          y: rootGroup.rotation.y + Math.PI * 0.45,
          duration: 0.62,
          ease: 'expo.out'
        });
        window.gsap.to(rootGroup.scale, {
          x: 1,
          y: 1,
          z: 1,
          duration: 0.52,
          ease: 'back.out(1.35)',
          onComplete: () => {
            stageState.isTransitioning = false;
          }
        });
      }
    });
  } else {
    rootGroup.scale.set(1, 1, 1);
    swapMesh();
  }
}

/** Smoothly move camera to the active model's tailored polar elevation & distance */
function animateCameraToConfig(config, duration = 0.65) {
  const { camera, controls } = stageState;
  if (!camera || !controls) return;
  const targetCoords = getCameraCoordsForConfig(config);

  if (window.gsap && duration > 0) {
    window.gsap.killTweensOf(camera.position);
    window.gsap.to(camera.position, {
      x: targetCoords.x,
      y: targetCoords.y,
      z: targetCoords.z,
      duration,
      ease: 'power3.out',
      onUpdate: () => controls.update()
    });
  } else {
    camera.position.set(targetCoords.x, targetCoords.y, targetCoords.z);
  }
  controls.target.set(0, 0, 0);
  controls.update();
}

/** Load a .glb model (with Map cache, progress bar & procedural fallback) */
function loadModelForConfig(config, animate = true) {
  const requestId = ++stageState.loadRequestId;

  // Procedural-only entry (e.g. SOS Bag without a .glb yet)
  if (!config.path) {
    setStageLoader(false);
    setFallbackBadgeVisible(false);
    const procGroup = buildModelForMode(config.proceduralFallback || 'sosbag');
    mountActiveMesh(procGroup, animate);
    return;
  }

  // Instant hit from Map cache
  if (stageState.glbCache.has(config.id)) {
    setStageLoader(false);
    setFallbackBadgeVisible(false);
    mountActiveMesh(stageState.glbCache.get(config.id), animate);
    return;
  }

  // Fetch & decode .glb with sleek 0%-100% progress bar
  setFallbackBadgeVisible(false);
  setStageLoader(true, 6, `Memuat ${config.title}...`);

  stageState.gltfLoader.load(
    config.path,
    (gltf) => {
      if (requestId !== stageState.loadRequestId) return; // Superseded by newer click
      setStageLoader(true, 100, `Menyiapkan ${config.title}...`);
      const normalized = normalizeModel(gltf.scene, config);
      stageState.glbCache.set(config.id, normalized);
      mountActiveMesh(normalized, animate);
      setTimeout(() => {
        if (requestId === stageState.loadRequestId) setStageLoader(false);
      }, 160);
    },
    (xhr) => {
      if (requestId !== stageState.loadRequestId) return;
      if (xhr.lengthComputable && xhr.total > 0) {
        const pct = Math.min(98, Math.round((xhr.loaded / xhr.total) * 100));
        setStageLoader(true, pct, `Memuat ${config.title}...`);
      } else {
        setStageLoader(true, 55, `Memuat ${config.title}...`);
      }
    },
    (error) => {
      if (requestId !== stageState.loadRequestId) return;
      console.warn(
        `[Lokaku 3D] Gagal memuat "${config.path}". Jika membuka file HTML langsung (file://), jalankan via Local Server (mis. Live Server / npx serve). Fallback ke mesh prosedural aktif.`,
        error
      );
      setStageLoader(false);
      setFallbackBadgeVisible(true);
      const fallbackGroup = buildModelForMode(config.proceduralFallback || 'scrunchie');
      mountActiveMesh(fallbackGroup, animate);
    }
  );
}

/** Start or pause the stage requestAnimationFrame loop (called by IntersectionObserver) */
function startStageLoop() {
  if (stageState.rafId !== null || !stageState.renderer) return;
  const tick = () => {
    if (!stageState.isVisible) {
      stageState.rafId = null;
      return;
    }
    stageState.rafId = requestAnimationFrame(tick);
    const t = stageState.clock.getElapsedTime();
    if (stageState.rootGroup) {
      stageState.rootGroup.position.y = Math.sin(t * 1.45) * 0.055;
    }
    stageState.controls.update();
    stageState.renderer.render(stageState.scene, stageState.camera);
  };
  stageState.rafId = requestAnimationFrame(tick);
}

function stopStageLoop() {
  if (stageState.rafId !== null) {
    cancelAnimationFrame(stageState.rafId);
    stageState.rafId = null;
  }
}

function initProductStageScene() {
  const canvas = document.getElementById('product-3d-canvas');
  if (!canvas) return;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();

  // Studio PBR Environment Map via PMREMGenerator + RoomEnvironment (for metallic gold & pearl sheen)
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = envRT.texture;
  scene.environmentIntensity = 0.85;
  pmremGenerator.dispose();

  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);

  // Realistic Studio 3-Point Lighting (Warm Key + Soft Fill + Maroon/Gold Rim)
  const keyLight = new THREE.DirectionalLight('#FFF6EC', 1.65);
  keyLight.position.set(3.8, 5.2, 4.6);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.bias = -0.0004;
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight('#F7E8D8', 0.72);
  fillLight.position.set(-4.2, 2.2, 3.2);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight('#947D4D', 1.15);
  rimLight.position.set(-3.5, 3.0, -4.2);
  scene.add(rimLight);

  // Soft grounded contact shadow disc underneath the active model
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = 256;
  shadowCanvas.height = 256;
  const sCtx = shadowCanvas.getContext('2d');
  const radGrad = sCtx.createRadialGradient(128, 128, 14, 128, 128, 122);
  radGrad.addColorStop(0, 'rgba(65, 30, 28, 0.30)');
  radGrad.addColorStop(0.55, 'rgba(65, 30, 28, 0.11)');
  radGrad.addColorStop(1, 'rgba(65, 30, 28, 0)');
  sCtx.fillStyle = radGrad;
  sCtx.fillRect(0, 0, 256, 256);

  const shadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(3.1, 3.1),
    new THREE.MeshBasicMaterial({
      map: new THREE.CanvasTexture(shadowCanvas),
      transparent: true,
      depthWrite: false
    })
  );
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = -1.32;
  scene.add(shadowPlane);

  // OrbitControls (smooth damping, touch-friendly, auto-pauses briefly when user drags)
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enablePan = false;
  controls.minDistance = 1.8;
  controls.maxDistance = 6.5;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 1.2;

  controls.addEventListener('start', () => {
    if (stageState.autoRotateResumeTimer) {
      clearTimeout(stageState.autoRotateResumeTimer);
      stageState.autoRotateResumeTimer = null;
    }
    controls.autoRotate = false;
  });

  controls.addEventListener('end', () => {
    if (!stageState.autoRotatePreferred) return;
    stageState.autoRotateResumeTimer = setTimeout(() => {
      if (stageState.autoRotatePreferred && stageState.controls) {
        stageState.controls.autoRotate = true;
      }
    }, 2600);
  });

  // Procedural Fallback Textures Ready Immediately (for SOS Bag & error fallback)
  stageState.textures.songket = createProceduralSongketTexture();
  stageState.textures.batik = createProceduralBatikTexture();
  stageState.textures.kraft = createKraftBagFrontTexture();
  stageState.textures.bump = createWeaveBumpTexture();

  // GLTFLoader + DRACOLoader
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath(DRACO_DECODER_PATH);
  const gltfLoader = new GLTFLoader();
  gltfLoader.setDRACOLoader(dracoLoader);

  const rootGroup = new THREE.Group();
  scene.add(rootGroup);

  stageState.scene = scene;
  stageState.camera = camera;
  stageState.renderer = renderer;
  stageState.controls = controls;
  stageState.rootGroup = rootGroup;
  stageState.gltfLoader = gltfLoader;
  stageState.clock = new THREE.Clock();
  stageState.lights = { key: keyLight, fill: fillLight, rim: rimLight, shadowPlane };

  // Responsive Resize
  const resizeStage = () => {
    const wrap = canvas.parentElement;
    if (!wrap) return;
    const w = wrap.clientWidth;
    const h = wrap.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(h, 1);
    camera.updateProjectionMatrix();
  };
  resizeStage();
  window.addEventListener('resize', resizeStage, { passive: true });

  // IntersectionObserver pauses RAF loop completely whenever #showcase-3d is off-screen
  const stageSection = document.getElementById('showcase-3d') || canvas;
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true;
        stageState.isVisible = visible;
        if (visible) {
          startStageLoop();
        } else {
          stopStageLoop();
        }
      },
      { threshold: 0.02 }
    );
    io.observe(stageSection);
  }

  // Load initial default model (`scrunchie-songket`) & position camera
  const initialConfig = MODEL_3D_CATALOG[stageState.currentMode];
  animateCameraToConfig(initialConfig, 0);
  loadModelForConfig(initialConfig, false);
  startStageLoop();
}

/* ==========================================================================
   EXPORTED PUBLIC API & GLOBAL `window.lokaku3D` HOOK
   ========================================================================== */

/**
 * Switch the active 3D Product Showcase model (supports all 5 MODEL_3D_CATALOG IDs)
 * @param {string} modelId
 */
export function switch3DModel(modelId) {
  const resolvedId = resolveModelId(modelId);
  const config = MODEL_3D_CATALOG[resolvedId];
  stageState.currentMode = resolvedId;

  if (stageState.rootGroup) {
    animateCameraToConfig(config, 0.65);
    loadModelForConfig(config, true);
  }

  // Notify HUD pills & side craftsmanship card so external calls (e.g. Catalog modal) stay synced
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent('lokaku:3d-model-change', {
        detail: { id: resolvedId, meta: config }
      })
    );
  }

  return config;
}

/**
 * Toggle 360° Auto-Rotate on OrbitControls
 */
export function set3DAutoRotate(enabled) {
  stageState.autoRotatePreferred = Boolean(enabled);
  if (stageState.autoRotateResumeTimer) {
    clearTimeout(stageState.autoRotateResumeTimer);
    stageState.autoRotateResumeTimer = null;
  }
  if (!stageState.controls) return stageState.autoRotatePreferred;
  stageState.controls.autoRotate = stageState.autoRotatePreferred;
  return stageState.controls.autoRotate;
}

/**
 * Smoothly reset 3D Showcase Camera to the active model's tailored elevation & angle
 */
export function reset3DCamera() {
  const config = MODEL_3D_CATALOG[stageState.currentMode];
  animateCameraToConfig(config, 0.65);
}

/**
 * Smoothly zoom camera in ('in') or out ('out') within minDistance..maxDistance
 */
export function zoom3DCamera(direction = 'in') {
  const { camera, controls } = stageState;
  if (!camera || !controls) return;
  const factor = direction === 'in' ? 0.8 : 1.25;
  const offset = camera.position.clone().sub(controls.target);
  const currentDist = offset.length();
  const nextDist = THREE.MathUtils.clamp(currentDist * factor, controls.minDistance, controls.maxDistance);
  offset.setLength(nextDist);
  const nextPos = controls.target.clone().add(offset);

  if (window.gsap) {
    window.gsap.killTweensOf(camera.position);
    window.gsap.to(camera.position, {
      x: nextPos.x,
      y: nextPos.y,
      z: nextPos.z,
      duration: 0.35,
      ease: 'power2.out',
      onUpdate: () => controls.update()
    });
  } else {
    camera.position.copy(nextPos);
    controls.update();
  }
}

/**
 * Toggle between 'light' (Studio Terang) and 'dark' (Dramatis Gelap) lighting presets
 */
export function set3DLightingTheme(theme = 'light') {
  const next = theme === 'dark' ? 'dark' : 'light';
  stageState.lightingTheme = next;

  const { scene, renderer, lights } = stageState;
  if (scene && renderer && lights.key) {
    if (next === 'dark') {
      scene.environmentIntensity = 0.55;
      renderer.toneMappingExposure = 0.98;
      lights.key.color.set('#FFE9D0');
      lights.key.intensity = 1.95;
      lights.fill.color.set('#5A4A60');
      lights.fill.intensity = 0.38;
      lights.rim.color.set('#D4B475');
      lights.rim.intensity = 2.05;
    } else {
      scene.environmentIntensity = 0.85;
      renderer.toneMappingExposure = 1.05;
      lights.key.color.set('#FFF6EC');
      lights.key.intensity = 1.65;
      lights.fill.color.set('#F7E8D8');
      lights.fill.intensity = 0.72;
      lights.rim.color.set('#947D4D');
      lights.rim.intensity = 1.15;
    }
  }

  document.getElementById('stage-card')?.classList.toggle('is-dramatic-lighting', next === 'dark');
  return next;
}

/**
 * Initialize both Hero Flowing Fabric & Interactive 3D Product Stage
 */
export function initThreeScenes() {
  try {
    initHeroFabricScene();
  } catch (err) {
    console.warn('[Lokaku 3D] Hero WebGL fallback active:', err);
  }

  try {
    initProductStageScene();
  } catch (err) {
    console.warn('[Lokaku 3D] Stage WebGL fallback active:', err);
  }

  // Expose global bridge for Catalog modal & external scripts
  if (typeof window !== 'undefined') {
    window.lokaku3D = {
      switchModel: switch3DModel,
      setAutoRotate: set3DAutoRotate,
      resetCamera: reset3DCamera,
      zoom: zoom3DCamera,
      setLightingTheme: set3DLightingTheme,
      catalog: MODEL_3D_CATALOG
    };
  }
}
