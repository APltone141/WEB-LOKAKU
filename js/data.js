/**
 * LOKAKU ("Lokal Milikku") — Centralized Brand, Product & Cultural Data Module
 * Tagline: "Fear Of Missing One – Lokal Trendy"
 * Pure ES6 Module — Zero build tools required.
 */

export const LOKAKU_PALETTE = {
  bgCream: '#EBD8C2',
  taupe: '#B2A092',
  olive: '#675F4F',
  goldSongket: '#947D4D',
  slateBatik: '#5E767E',
  maroonPrimary: '#862921',
  pinkPastel: '#FFD0D0',
  plumAccent: '#5A4A60',
  dustyRose: '#9F7771',
  deepEspresso: '#633231'
};

export const BRAND_INFO = {
  name: 'LOKAKU',
  meaning: 'Lokal Milikku',
  tagline: 'Fear Of Missing One – Lokal Trendy',
  mascotName: 'Cuppa',
  mascotMeaning: 'Culture & Appreciation',
  description:
    'Brand aksesoris fesyen kreatif Indonesia yang memadukan pesona kain Batik & Songket Nusantara ke dalam Scrunchie dan Fabric Keychain kekinian lengkap dengan Tag QR Edukasi Budaya.',
  location: 'Indonesia',
  year: 2026
};

export const BRAND_LINKS = {
  shopee: 'https://shopee.co.id/lokaku.official',
  instagram: 'https://www.instagram.com/lokaku.id',
  instagramHandle: '@lokaku.id',
  tiktok: 'https://www.tiktok.com/@lokaku.id',
  tiktokHandle: '@lokaku.id',
  whatsappNumber: '6281234567890',
  whatsappDisplay: '+62 812-3456-7890',
  websiteUrl:
    typeof window !== 'undefined' &&
    window.location &&
    window.location.origin &&
    window.location.origin !== 'null'
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://lokaku.vercel.app/',
  assets: {
    logoPrimary: 'assets/images/logo.png',
    logoFallbackPath: 'assets/images/logo-lokaku.png',
    cuppaMain: 'assets/images/cuppa-main.png',
    cuppaEdu: 'assets/images/cuppa-edu.png',
    heroMockup: 'assets/images/hero-mockup.jpg',
    kainBatik: 'assets/images/kain-batik.jpg',
    kainSongket: 'assets/images/kain-songket.jpg',
    glbModel: 'assets/models/lokaku-product.glb'
  }
};

/**
 * Format IDR currency neatly (e.g. Rp 18.000)
 */
export function formatRupiah(amount) {
  const numeric = Number(amount) || 0;
  return 'Rp ' + numeric.toLocaleString('id-ID');
}

/**
 * Safely encodes an SVG string into a UTF-8 data URI
 */
function svgToDataUri(svgMarkup) {
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svgMarkup.trim())}`;
}

/**
 * Generates high-resolution SVG fabric weave/motif textures as graceful alternatives
 * for Education Swatches and the 2.2x Interactive Fabric Loupe.
 */
export function createFabricTextureFallback(fabricType = 'batik', variant = 'classic') {
  if (fabricType === 'songket') {
    const bg = variant === 'plum' ? '#5A4A60' : '#633231';
    const maroon = '#862921';
    const gold = '#D4B475';
    const goldMuted = '#947D4D';
    const cream = '#EBD8C2';

    return svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="640" height="640" viewBox="0 0 320 320">
        <defs>
          <linearGradient id="sgBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${bg}"/>
            <stop offset="50%" stop-color="${maroon}"/>
            <stop offset="100%" stop-color="#3E1E1D"/>
          </linearGradient>
          <pattern id="songketWeave" width="80" height="80" patternUnits="userSpaceOnUse">
            <rect width="80" height="80" fill="none"/>
            <path d="M0 20 H80 M0 40 H80 M0 60 H80 M20 0 V80 M40 0 V80 M60 0 V80" stroke="${goldMuted}" stroke-width="0.55" stroke-opacity="0.35"/>
            <polygon points="40,6 74,40 40,74 6,40" fill="none" stroke="${gold}" stroke-width="1.8"/>
            <polygon points="40,15 65,40 40,65 15,40" fill="none" stroke="${cream}" stroke-width="1" stroke-dasharray="3 2"/>
            <polygon points="40,26 54,40 40,54 26,40" fill="${gold}" fill-opacity="0.24" stroke="${gold}" stroke-width="1.2"/>
            <circle cx="40" cy="40" r="4.5" fill="${cream}"/>
            <circle cx="40" cy="40" r="2" fill="${maroon}"/>
            <path d="M40 6 L44 12 L40 18 L36 12 Z M40 62 L44 68 L40 74 L36 68 Z M6 40 L12 36 L18 40 L12 44 Z M62 40 L68 36 L74 40 L68 44 Z" fill="${gold}"/>
            <circle cx="0" cy="0" r="6" fill="none" stroke="${gold}" stroke-width="1.4"/>
            <circle cx="80" cy="0" r="6" fill="none" stroke="${gold}" stroke-width="1.4"/>
            <circle cx="0" cy="80" r="6" fill="none" stroke="${gold}" stroke-width="1.4"/>
            <circle cx="80" cy="80" r="6" fill="none" stroke="${gold}" stroke-width="1.4"/>
          </pattern>
        </defs>
        <rect width="320" height="320" fill="url(#sgBg)"/>
        <rect width="320" height="320" fill="url(#songketWeave)"/>
      </svg>
    `);
  }

  const bgCream = variant === 'slate' ? '#5E767E' : '#F2E2CE';
  const primaryMotif = variant === 'slate' ? '#EBD8C2' : '#862921';
  const secondaryMotif = variant === 'slate' ? '#FFD0D0' : '#633231';
  const accentDot = '#947D4D';

  return svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" width="640" height="640" viewBox="0 0 320 320">
      <defs>
        <pattern id="batikKawung" width="80" height="80" patternUnits="userSpaceOnUse">
          <rect width="80" height="80" fill="${bgCream}"/>
          <path d="M0 40 Q20 20 40 40 Q20 60 0 40 Z" fill="${primaryMotif}" fill-opacity="0.88"/>
          <path d="M40 40 Q60 20 80 40 Q60 60 40 40 Z" fill="${primaryMotif}" fill-opacity="0.88"/>
          <path d="M40 0 Q60 20 40 40 Q20 20 40 0 Z" fill="${primaryMotif}" fill-opacity="0.88"/>
          <path d="M40 40 Q60 60 40 80 Q20 60 40 40 Z" fill="${primaryMotif}" fill-opacity="0.88"/>
          <path d="M10 40 Q20 31 30 40 Q20 49 10 40 Z M50 40 Q60 31 70 40 Q60 49 50 40 Z M40 10 Q49 20 40 30 Q31 20 40 10 Z M40 50 Q49 60 40 70 Q31 60 40 50 Z" fill="${bgCream}" fill-opacity="0.85"/>
          <circle cx="20" cy="40" r="2.2" fill="${secondaryMotif}"/>
          <circle cx="60" cy="40" r="2.2" fill="${secondaryMotif}"/>
          <circle cx="40" cy="20" r="2.2" fill="${secondaryMotif}"/>
          <circle cx="40" cy="60" r="2.2" fill="${secondaryMotif}"/>
          <circle cx="40" cy="40" r="5" fill="${accentDot}"/>
          <circle cx="40" cy="40" r="2.2" fill="${bgCream}"/>
          <circle cx="14" cy="14" r="3" fill="${secondaryMotif}" fill-opacity="0.55"/>
          <circle cx="66" cy="14" r="3" fill="${secondaryMotif}" fill-opacity="0.55"/>
          <circle cx="14" cy="66" r="3" fill="${secondaryMotif}" fill-opacity="0.55"/>
          <circle cx="66" cy="66" r="3" fill="${secondaryMotif}" fill-opacity="0.55"/>
        </pattern>
      </defs>
      <rect width="320" height="320" fill="url(#batikKawung)"/>
    </svg>
  `);
}

/**
 * Generates cute Cuppa (thread spool mascot with Nusantara scarf) SVG fallback
 */
export function createCuppaFallbackSVG(pose = 'main') {
  const isEdu = pose === 'edu';
  return svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240">
      <defs>
        <linearGradient id="spoolWood" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#B68263"/>
          <stop offset="100%" stop-color="#7B4B36"/>
        </linearGradient>
        <linearGradient id="threadBody" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#E7BA86"/>
          <stop offset="50%" stop-color="#FCE5C8"/>
          <stop offset="100%" stop-color="#DCA870"/>
        </linearGradient>
      </defs>
      <g transform="translate(120,118) rotate(${isEdu ? '-4' : '-8'})">
        <ellipse cx="-16" cy="66" rx="11" ry="16" fill="#FFF3E6" stroke="#4A2522" stroke-width="3.5"/>
        <ellipse cx="18" cy="64" rx="11" ry="15" fill="#FFF3E6" stroke="#4A2522" stroke-width="3.5"/>
        <ellipse cx="0" cy="50" rx="52" ry="14" fill="url(#spoolWood)" stroke="#4A2522" stroke-width="3.5"/>
        <rect x="-42" y="-44" width="84" height="92" rx="14" fill="url(#threadBody)" stroke="#4A2522" stroke-width="3.5"/>
        <path d="M-40 -26 Q0 -18 40 -30 M-40 28 Q0 36 40 24" stroke="#C9925B" stroke-width="2.2" fill="none"/>
        <path d="${isEdu ? 'M-22 -4 Q-15 3 -8 -4' : 'M-22 -6 Q-15 -15 -8 -6'}" stroke="#3E1E1D" stroke-width="4" stroke-linecap="round" fill="none"/>
        <path d="${isEdu ? 'M8 -4 Q15 3 22 -4' : 'M8 -6 Q15 -15 22 -6'}" stroke="#3E1E1D" stroke-width="4" stroke-linecap="round" fill="none"/>
        <ellipse cx="-24" cy="4" rx="7" ry="4.5" fill="#FF9E9E" fill-opacity="0.7"/>
        <ellipse cx="24" cy="4" rx="7" ry="4.5" fill="#FF9E9E" fill-opacity="0.7"/>
        <path d="${isEdu ? 'M-5 3 Q0 7 5 3' : 'M-7 1 Q0 13 7 1 Z'}" fill="${isEdu ? 'none' : '#C84B4B'}" stroke="#3E1E1D" stroke-width="3" stroke-linecap="round"/>
        <path d="M-46 14 Q0 28 46 14 L58 48 Q34 56 24 34 Q0 38 -24 34 Q-36 56 -58 46 Z" fill="#6E466E" stroke="#3E1E1D" stroke-width="3.5"/>
        <circle cx="0" cy="24" r="11" fill="#855585" stroke="#3E1E1D" stroke-width="3"/>
        <ellipse cx="0" cy="-46" rx="54" ry="15" fill="url(#spoolWood)" stroke="#4A2522" stroke-width="3.5"/>
        <ellipse cx="0" cy="-46" rx="18" ry="5" fill="#633231"/>
      </g>
    </svg>
  `);
}

/**
 * Generates clean editorial Lokaku Logo SVG fallback if logo PNG is missing
 */
export function createLogoFallbackSVG() {
  return svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" width="320" height="92" viewBox="0 0 320 92">
      <rect width="320" height="92" rx="16" fill="none"/>
      <text x="18" y="56" font-family="Georgia, serif" font-weight="800" font-size="46" fill="#862921">L</text>
      <text x="50" y="56" font-family="Georgia, serif" font-weight="800" font-size="42" fill="#9F7771">o</text>
      <text x="78" y="56" font-family="Georgia, serif" font-weight="800" font-size="42" fill="#5A4A60">k</text>
      <text x="108" y="56" font-family="Georgia, serif" font-weight="800" font-size="42" fill="#9F7771">a</text>
      <text x="136" y="56" font-family="Georgia, serif" font-weight="800" font-size="42" fill="#5E767E">k</text>
      <text x="166" y="56" font-family="Georgia, serif" font-weight="800" font-size="42" fill="#862921">u</text>
      <text x="20" y="76" font-family="Georgia, serif" font-style="italic" font-size="12.5" fill="#633231">Fear Of Missing One – Lokal Trendy</text>
    </svg>
  `);
}

/**
 * Generates bespoke studio product illustration SVG alternatives for Catalog & Customizer Studio
 */
export function createProductIllustrationSVG(options = {}) {
  const {
    kind = 'scrunchie',
    title = 'LOKAKU HANDMADE',
    subtitle = 'Batik & Songket Nusantara',
    primary = '#862921',
    secondary = '#947D4D',
    bg = '#F6E8D8'
  } = options;

  let artwork = '';

  if (kind === 'scrunchie') {
    artwork = `
      <g transform="translate(260, 186)">
        <rect x="-82" y="-116" width="164" height="222" rx="28" fill="#FFF9F2" stroke="#D7C3B0" stroke-width="2"/>
        <text x="0" y="-84" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="20" fill="#862921">LOKAKU</text>
        <circle cx="0" cy="14" r="84" fill="${primary}" opacity="0.14"/>
        <path d="M0,-72 C24,-80 46,-62 64,-50 C84,-36 90,-12 82,12 C92,36 74,60 54,74 C34,90 8,86 -16,84 C-40,90 -64,76 -76,52 C-90,32 -84,4 -78,-18 C-84,-44 -62,-64 -40,-70 C-20,-80 -10,-68 0,-72 Z"
              fill="${primary}" stroke="#633231" stroke-width="3"/>
        <path d="M0,-54 C18,-60 40,-44 50,-32 C64,-16 62,8 54,24 C60,44 44,58 24,64 C6,72 -16,66 -34,58 C-52,50 -60,28 -54,10 C-62,-12 -48,-34 -32,-44 C-16,-56 -8,-50 0,-54 Z"
              fill="#F8EBD9" fill-opacity="0.88" stroke="${secondary}" stroke-width="2" stroke-dasharray="6 4"/>
        <circle cx="0" cy="12" r="32" fill="#FFF9F2" stroke="#633231" stroke-width="2.5"/>
        <text x="0" y="15" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700" fill="#633231">SCRUNCHIE</text>
      </g>
    `;
  } else if (kind === 'flower') {
    artwork = `
      <g transform="translate(260, 188)">
        <rect x="-84" y="-118" width="168" height="226" rx="28" fill="#FFF9F2" stroke="#D7C3B0" stroke-width="2"/>
        <ellipse cx="0" cy="-88" rx="13" ry="18" fill="none" stroke="#C59B57" stroke-width="4.5"/>
        <circle cx="0" cy="-64" r="9" fill="none" stroke="#947D4D" stroke-width="3.8"/>
        <g transform="translate(0, 8)">
          <ellipse cx="0" cy="-38" rx="22" ry="35" fill="${primary}" stroke="#4A1E1B" stroke-width="2.2"/>
          <ellipse cx="0" cy="-38" rx="22" ry="35" fill="${primary}" stroke="#4A1E1B" stroke-width="2.2" transform="rotate(60)"/>
          <ellipse cx="0" cy="-38" rx="22" ry="35" fill="${primary}" stroke="#4A1E1B" stroke-width="2.2" transform="rotate(120)"/>
          <ellipse cx="0" cy="-38" rx="22" ry="35" fill="${primary}" stroke="#4A1E1B" stroke-width="2.2" transform="rotate(180)"/>
          <ellipse cx="0" cy="-38" rx="22" ry="35" fill="${primary}" stroke="#4A1E1B" stroke-width="2.2" transform="rotate(240)"/>
          <ellipse cx="0" cy="-38" rx="22" ry="35" fill="${primary}" stroke="#4A1E1B" stroke-width="2.2" transform="rotate(300)"/>
          <circle cx="0" cy="-32" r="3" fill="#FFD0D0" transform="rotate(30)"/>
          <circle cx="0" cy="-32" r="3" fill="#FFD0D0" transform="rotate(90)"/>
          <circle cx="0" cy="-32" r="3" fill="#FFD0D0" transform="rotate(150)"/>
          <circle cx="0" cy="-32" r="3" fill="#FFD0D0" transform="rotate(210)"/>
          <circle cx="0" cy="-32" r="3" fill="#FFD0D0" transform="rotate(270)"/>
          <circle cx="0" cy="-32" r="3" fill="#FFD0D0" transform="rotate(330)"/>
          <circle cx="0" cy="0" r="15" fill="#FFFDF9" stroke="#D8C7B8" stroke-width="2"/>
          <circle cx="-4" cy="-4" r="4" fill="#FFFFFF"/>
        </g>
        <text x="0" y="90" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#633231">FLOWER KEYCHAIN</text>
      </g>
    `;
  } else if (kind === 'tag') {
    artwork = `
      <g transform="translate(260, 188)">
        <ellipse cx="0" cy="-102" rx="13" ry="18" fill="none" stroke="#C59B57" stroke-width="4.5"/>
        <circle cx="0" cy="-74" r="13" fill="none" stroke="#947D4D" stroke-width="4.2"/>
        <rect x="-44" y="-64" width="88" height="168" rx="24" fill="${primary}" stroke="#633231" stroke-width="3"/>
        <rect x="-34" y="-52" width="68" height="142" rx="18" fill="none" stroke="#EBD8C2" stroke-width="1.6" stroke-dasharray="5 4"/>
        <polygon points="0,-28 22,-6 0,16 -22,-6" fill="${secondary}" fill-opacity="0.55" stroke="#EBD8C2" stroke-width="1.8"/>
        <polygon points="0,20 22,42 0,64 -22,42" fill="${secondary}" fill-opacity="0.55" stroke="#EBD8C2" stroke-width="1.8"/>
        <rect x="-28" y="72" width="56" height="17" rx="6" fill="#FFF8EE"/>
        <text x="0" y="84" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9.5" fill="#633231">LOKAKU</text>
      </g>
    `;
  } else if (kind === 'patchwork') {
    artwork = `
      <g transform="translate(260, 188)">
        <circle cx="0" cy="-86" r="14" fill="none" stroke="#947D4D" stroke-width="4.5"/>
        <rect x="-54" y="-60" width="74" height="148" rx="18" transform="rotate(-10)" fill="${secondary}" stroke="#633231" stroke-width="2.5"/>
        <rect x="-18" y="-60" width="76" height="152" rx="18" transform="rotate(8)" fill="${primary}" stroke="#633231" stroke-width="2.5"/>
        <path d="M-2,-34 L24,-8 L-2,18 L-28,-8 Z" fill="#FFD0D0" fill-opacity="0.88"/>
        <circle cx="-2" cy="-8" r="6" fill="#862921"/>
        <circle cx="10" cy="46" r="17" fill="#FFF8EE" stroke="#947D4D" stroke-width="2"/>
        <text x="10" y="50" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="7.5" fill="#633231">QR TAG</text>
      </g>
    `;
  } else {
    // SOS Bag Kraft Gift Bundle
    artwork = `
      <g transform="translate(260, 194)">
        <path d="M-86,-76 L86,-76 L94,96 Q94,108 82,108 L-82,108 Q-94,108 -94,96 Z" fill="#C69F79" stroke="#633231" stroke-width="3"/>
        <rect x="-88" y="-86" width="176" height="34" rx="6" fill="#B58C67" stroke="#633231" stroke-width="2.5"/>
        <path d="M0,-68 C-34,-98 -74,-86 -64,-56 C-56,-38 -22,-50 0,-62 Z" fill="#9F7771" stroke="#633231" stroke-width="2.2"/>
        <path d="M0,-68 C34,-98 74,-86 64,-56 C56,-38 22,-50 0,-62 Z" fill="#9F7771" stroke="#633231" stroke-width="2.2"/>
        <path d="M-8,-60 L-46,-14 L-22,-10 L-2,-52 Z" fill="#9F7771" stroke="#633231" stroke-width="2"/>
        <path d="M8,-60 L46,-14 L22,-10 L2,-52 Z" fill="#9F7771" stroke="#633231" stroke-width="2"/>
        <rect x="-10" y="-74" width="20" height="16" rx="5" fill="#B58982" stroke="#633231" stroke-width="2"/>
        <circle cx="0" cy="-14" r="26" fill="#F8EBD9" stroke="#947D4D" stroke-width="2"/>
        <rect x="-8" y="-14" width="16" height="16" rx="2" fill="${primary}"/>
        <text x="0" y="52" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="28" fill="#862921">Lokaku</text>
        <text x="0" y="72" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#633231">GIFT PACK 4–5 PCS + QR TAG</text>
      </g>
    `;
  }

  return svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" width="520" height="390" viewBox="0 0 520 390">
      <defs>
        <radialGradient id="studioGlow" cx="50%" cy="44%" r="62%">
          <stop offset="0%" stop-color="#FFFDF9"/>
          <stop offset="100%" stop-color="${bg}"/>
        </radialGradient>
      </defs>
      <rect width="520" height="390" fill="url(#studioGlow)"/>
      <circle cx="80" cy="68" r="52" fill="#FFD0D0" fill-opacity="0.34"/>
      <circle cx="442" cy="322" r="64" fill="${secondary}" fill-opacity="0.16"/>
      ${artwork}
      <rect x="26" y="336" width="468" height="38" rx="19" fill="#FFF9F2" fill-opacity="0.9" stroke="#D7C3B0"/>
      <text x="260" y="353" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="12" fill="#633231">${title}</text>
      <text x="260" y="367" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#675F4F">${subtitle}</text>
    </svg>
  `);
}

/**
 * Attaches graceful fallback behavior to an <img> element so missing local images
 * never leave broken icons in the browser.
 */
export function applyImageFallback(imgEl, fallbackDataUri, optionalAltLocalSrc = null) {
  if (!imgEl || !fallbackDataUri) return;
  imgEl.onerror = () => {
    if (optionalAltLocalSrc && !imgEl.dataset.triedAltLocal) {
      imgEl.dataset.triedAltLocal = '1';
      imgEl.src = optionalAltLocalSrc;
      return;
    }
    imgEl.onerror = null;
    imgEl.src = fallbackDataUri;
    imgEl.classList.add('is-fallback-visual');
  };
}

export const FALLBACK_TEXTURES = {
  batikClassic: createFabricTextureFallback('batik', 'classic'),
  batikSlate: createFabricTextureFallback('batik', 'slate'),
  songketGold: createFabricTextureFallback('songket', 'gold'),
  songketPlum: createFabricTextureFallback('songket', 'plum'),
  cuppaMain: createCuppaFallbackSVG('main'),
  cuppaEdu: createCuppaFallbackSVG('edu')
};

/**
 * 5 Signature Design Styles of LOKAKU
 */
export const DESIGN_STYLES = [
  {
    id: 'minimal-local',
    name: 'Minimal Local',
    tagline: 'Clean, effortless, sentuhan etnik subtil',
    accentColor: '#675F4F',
    palette: ['#EBD8C2', '#B2A092', '#675F4F'],
    recommendedNote:
      'Potongan clean dengan motif simetris bernuansa krem, taupe, dan olive untuk daily wear.',
    priceModifier: 0
  },
  {
    id: 'cute-playful',
    name: 'Cute & Playful',
    tagline: 'Manis, gemas, penuh ekspresi Gen-Z',
    accentColor: '#9F7771',
    palette: ['#FFD0D0', '#9F7771', '#862921'],
    recommendedNote:
      'Perpaduan kelopak bunga kain, aksen mutiara, dan palet pink pastel–maroon khas maskot Cuppa.',
    priceModifier: 2000
  },
  {
    id: 'premium-local',
    name: 'Premium Local',
    tagline: 'Kilau benang emas Songket yang anggun',
    accentColor: '#947D4D',
    palette: ['#947D4D', '#862921', '#EBD8C2'],
    recommendedNote:
      'Menonjolkan tenun Songket berkilau hangat dengan pengait warna gold untuk acara spesial & kado.',
    priceModifier: 4000
  },
  {
    id: 'streetwear-culture',
    name: 'Streetwear Culture',
    tagline: 'Bold patchwork dengan karakter urban',
    accentColor: '#5E767E',
    palette: ['#5E767E', '#5A4A60', '#EBD8C2'],
    recommendedNote:
      'Eksplorasi tabrak tekstur Batik & aksen slate-plum yang standout di backpack atau belt loop.',
    priceModifier: 3000
  },
  {
    id: 'modern-heritage',
    name: 'Modern Heritage',
    tagline: 'Harmoni klasik Nusantara yang timeless',
    accentColor: '#633231',
    palette: ['#862921', '#633231', '#947D4D'],
    recommendedNote:
      'Kurasi warna maroon tua dan espresso klasik yang merayakan filosofi asli motif Batik & Songket.',
    priceModifier: 3000
  }
];

/**
 * Real Product Photo Collection Folder
 * Filenames are kept EXACTLY as exported (spaces, en-dash "–", parentheses).
 * Always pass paths through assetUrl() before using them in src / CSS url().
 */
export const KATALOG_DIR = 'assets/images/katalog/';

/**
 * URL-safe asset path helper — encodes spaces, en-dashes (–) & parentheses so
 * filenames load reliably on every browser & static host (Vercel, Netlify, GitHub Pages).
 * Safe to call repeatedly: already-encoded paths are left untouched.
 */
export function assetUrl(path = '') {
  if (!path || typeof path !== 'string') return '';
  if (/^(data:|blob:|https?:)/i.test(path)) return path;
  try {
    const decoded = decodeURI(path);
    return encodeURI(decoded).replace(/\(/g, '%28').replace(/\)/g, '%29');
  } catch {
    return encodeURI(path).replace(/\(/g, '%28').replace(/\)/g, '%29');
  }
}

const kat = (file) => `${KATALOG_DIR}${file}`;

const PACKAGING_SATUAN =
  'Satuan: Plastik OPP transparan + Backing Card Cuppa + Tag QR Edukasi (otomatis kemasan spesial bila beli min. 2 aksesori)';
const PACKAGING_BUNDLE =
  'Min. 2 aksesori / paket 4–5 pcs: Kemasan spesial / SOS Bag Kraft berpita + Hangtag QR Edukasi';

/**
 * Packaging Highlight Banner content (rendered below the Bento Grid)
 */
export const PACKAGING_HIGHLIGHT = {
  image: kat('Packaging pembelian minimal 2 aksesories.jpeg'),
  tiers: [
    {
      id: 'satuan',
      label: 'Pembelian Satuan',
      title: 'Plastik OPP Transparan + Backing Card Cuppa',
      desc: 'Setiap aksesori dikemas plastik OPP transparan, kartu penyangga berilustrasi Cuppa, dan Tag QR Edukasi kain Nusantara.'
    },
    {
      id: 'bundle',
      label: 'Min. 2 Aksesori / Paket 4–5 pcs',
      title: 'Kemasan Spesial / SOS Bag Kraft Berpita',
      desc: 'Beli minimal 2 aksesori dan pesananmu otomatis dikemas spesial dalam SOS Bag Kraft berpita lengkap dengan Hangtag QR Edukasi—siap jadi hadiah.'
    }
  ]
};

/**
 * Centralized Product Catalog — 12 Real Lokaku Products (Real Studio Photos)
 *
 * Field reference:
 *  - image / gallery / fabricTexture : raw paths inside assets/images/katalog/ (use assetUrl())
 *  - fallbackImage / fabricTextureFallback : inline SVG used only if a photo fails to load
 *  - eduId    : 'batik' | 'songket'  → tab in Ensiklopedia Wastra (edukasi.html)
 *  - motifKey : motif id inside CULTURAL_DATA[eduId].motifs → highlighted motif chip
 *  - model3dId: 'scrunchie' | 'keychain' | 'sosbag' → mode in #showcase-3d viewer
 */
export const PRODUCTS = [
  {
    id: 'scrunchie-batik-kawung',
    name: 'Scrunchie Batik — Kawung Series',
    category: 'Scrunchie',
    fabric: 'Batik',
    fabricTags: ['Batik'],
    series: 'Kawung Series',
    style: 'Cute & Playful',
    badge: 'Best Seller',
    price: 18000, // TODO: sesuaikan harga final
    bentoSpan: 'span-7',
    image: kat('Scrunchie Batik – Kawung Series.jpeg'),
    gallery: [
      kat('Scrunchie Batik – Kawung Series.jpeg'),
      kat('Batik – Kawung Series(8).jpeg')
    ],
    fabricTexture: kat('Batik – Kawung Series(8).jpeg'),
    fallbackImage: createProductIllustrationSVG({
      kind: 'scrunchie',
      title: 'Scrunchie Batik — Kawung Series',
      subtitle: 'Katun Batik Kawung • Karet Elastis Lembut',
      primary: '#862921',
      secondary: '#947D4D'
    }),
    fabricTextureFallback: FALLBACK_TEXTURES.batikClassic,
    shortDesc:
      'Ikat rambut handmade berbahan katun Batik motif Kawung klasik dengan karet elastis lembut anti-pusing, memadukan simbol kesucian & keselarasan dalam gaya kasual harian.',
    fullDesc:
      'Motif Kawung—empat bulatan simetris yang terinspirasi buah kolang-kaling—sejak dulu dimaknai sebagai lambang hati yang bersih dan hidup yang selaras. Lokaku menghadirkannya dalam scrunchie bervolume manis yang dijahit tangan dari katun Batik halus, sehingga tidak menarik rambut dan nyaman dipakai seharian. Cocok untuk ikat rambut santai ke kampus, kerja, maupun dililit di pergelangan tangan sebagai aksen outfit.',
    specs: {
      material: 'Katun Batik motif Kawung',
      komponen: 'Karet elastis lembut anti-pusing, jahitan dalam rapi',
      ukuran: 'Diameter ±11–12 cm (estimasi)',
      kemasan: PACKAGING_SATUAN
    },
    shopeeUrl: 'https://shopee.co.id/lokaku.official',
    eduId: 'batik',
    motifKey: 'kawung',
    model3dId: 'scrunchie-batik'
  },
  {
    id: 'scrunchie-batik-mega-mendung',
    name: 'Scrunchie Batik — Mega Mendung Series',
    category: 'Scrunchie',
    fabric: 'Batik',
    fabricTags: ['Batik'],
    series: 'Mega Mendung Series',
    style: 'Modern Heritage',
    badge: 'Favorit Gen-Z',
    price: 18000, // TODO: sesuaikan harga final
    bentoSpan: 'span-5',
    image: kat('Scrunchie Batik – Mega Mendung Series.jpeg'),
    gallery: [
      kat('Scrunchie Batik – Mega Mendung Series.jpeg'),
      kat('Scrunchie Batik - Mega Mendung.jpeg'),
      kat('Batik – Mega Mendung Series(3).jpeg')
    ],
    fabricTexture: kat('Batik – Mega Mendung Series(3).jpeg'),
    fallbackImage: createProductIllustrationSVG({
      kind: 'scrunchie',
      title: 'Scrunchie Batik — Mega Mendung Series',
      subtitle: 'Motif Awan Cirebon • Ringan Seharian',
      primary: '#5E767E',
      secondary: '#862921'
    }),
    fabricTextureFallback: FALLBACK_TEXTURES.batikSlate,
    shortDesc:
      'Scrunchie ikonik bermotif awan Mega Mendung khas Cirebon yang melambangkan keteduhan dan kebijaksanaan, tampil mencolok namun tetap ringan dipakai seharian.',
    fullDesc:
      'Gradasi lengkung awan Mega Mendung dari pesisir Cirebon membawa pesan untuk tetap tenang dan sabar, seteduh awan yang membawa hujan. Dalam scrunchie Lokaku, motif ini tampil berani dan langsung mencuri perhatian, tetapi bobotnya tetap ringan dan karetnya lembut sehingga tidak meninggalkan bekas pada rambut. Pas untuk kamu yang suka gaya heritage modern dengan sentuhan warna yang hidup.',
    specs: {
      material: 'Katun Batik motif Mega Mendung',
      komponen: 'Karet elastis lembut, jahitan dalam rapi',
      ukuran: 'Diameter ±11–12 cm (estimasi)',
      kemasan: PACKAGING_SATUAN
    },
    shopeeUrl: 'https://shopee.co.id/lokaku.official',
    eduId: 'batik',
    motifKey: 'mega-mendung',
    model3dId: 'scrunchie-batik'
  },
  {
    id: 'scrunchie-batik-sogan',
    name: 'Scrunchie Batik — Sogan Series',
    category: 'Scrunchie',
    fabric: 'Batik',
    fabricTags: ['Batik'],
    series: 'Sogan Series',
    style: 'Minimal Local',
    badge: 'Everyday Basic',
    price: 18000, // TODO: sesuaikan harga final
    bentoSpan: 'span-4',
    image: kat('Scrunchie Batik – Sogan Series.jpeg'),
    gallery: [
      kat('Scrunchie Batik – Sogan Series.jpeg'),
      kat('Scrunchie Batik.jpeg'),
      kat('Scrunchie Batik 2.png')
    ],
    fabricTexture: kat('Scrunchie Batik – Sogan Series.jpeg'),
    fallbackImage: createProductIllustrationSVG({
      kind: 'scrunchie',
      title: 'Scrunchie Batik — Sogan Series',
      subtitle: 'Nuansa Cokelat Sogan Keraton • Earth-Tone',
      primary: '#633231',
      secondary: '#947D4D'
    }),
    fabricTextureFallback: FALLBACK_TEXTURES.batikClassic,
    shortDesc:
      'Nuansa hangat cokelat sogan khas keraton Jawa yang mudah dipadukan dengan outfit earth-tone, cocok untuk kuliah, kerja, maupun hangout santai.',
    fullDesc:
      'Warna sogan—cokelat keemasan dari pewarna kayu soga—adalah ciri batik pedalaman Yogyakarta dan Surakarta yang identik dengan ketenangan dan kesahajaan. Scrunchie Sogan Series membawa palet klasik itu ke gaya minimal masa kini: kalem, tidak berlebihan, dan selalu nyambung dengan outfit beige, cokelat, olive, maupun hitam. Pilihan aman untuk dipakai setiap hari tanpa kehilangan sentuhan budaya.',
    specs: {
      material: 'Katun Batik bernuansa sogan',
      komponen: 'Karet elastis lembut, jahitan dalam rapi',
      ukuran: 'Diameter ±11–12 cm (estimasi)',
      kemasan: PACKAGING_SATUAN
    },
    shopeeUrl: 'https://shopee.co.id/lokaku.official',
    eduId: 'batik',
    motifKey: 'sogan',
    model3dId: 'scrunchie-batik'
  },
  {
    id: 'scrunchie-songket-gold-maroon',
    name: 'Scrunchie Songket — Gold Maroon Series',
    category: 'Scrunchie',
    fabric: 'Songket',
    fabricTags: ['Songket'],
    series: 'Gold Maroon Series',
    style: 'Premium Local',
    badge: 'Edisi Elegan',
    price: 22000, // TODO: sesuaikan harga final
    bentoSpan: 'span-4',
    image: kat('Scrunchie Songket – Gold Maroon Series.jpeg'),
    gallery: [
      kat('Scrunchie Songket – Gold Maroon Series.jpeg'),
      kat('Songket – Gold Maroon Series.jpeg')
    ],
    fabricTexture: kat('Songket – Gold Maroon Series.jpeg'),
    fallbackImage: createProductIllustrationSVG({
      kind: 'scrunchie',
      title: 'Scrunchie Songket — Gold Maroon Series',
      subtitle: 'Tenun Songket Maroon • Kilau Benang Emas',
      primary: '#862921',
      secondary: '#947D4D'
    }),
    fabricTextureFallback: FALLBACK_TEXTURES.songketGold,
    shortDesc:
      'Scrunchie bervolume anggun dari tenun Songket maroon berpadu kilau benang emas, menghadirkan sentuhan mewah Nusantara untuk tampilan kasual hingga semi-formal.',
    fullDesc:
      'Perpaduan maroon dan emas adalah warna kebesaran Songket Palembang, terinspirasi motif Lepus dan Bungo Pacik yang melambangkan kemuliaan serta keramahan. Lokaku mengolah kain bertekstur tenun ini menjadi scrunchie bervolume penuh yang tetap lembut di rambut. Kilau benang emasnya membuat tampilan sederhana terasa istimewa—cocok untuk kondangan, wisuda, hingga nongkrong sore.',
    specs: {
      material: 'Kain motif tenun Songket maroon dengan benang emas',
      komponen: 'Karet elastis pipih awet, furing dalam lembut',
      ukuran: 'Diameter ±12 cm, volume medium-full (estimasi)',
      kemasan: PACKAGING_SATUAN
    },
    shopeeUrl: 'https://shopee.co.id/lokaku.official',
    eduId: 'songket',
    motifKey: 'songket-gold-maroon',
    model3dId: 'scrunchie-songket'
  },
  {
    id: 'scrunchie-songket-royal-purple',
    name: 'Scrunchie Songket — Royal Purple Series',
    category: 'Scrunchie',
    fabric: 'Songket',
    fabricTags: ['Songket'],
    series: 'Royal Purple Series',
    style: 'Premium Local',
    badge: 'Bold Pick',
    price: 22000, // TODO: sesuaikan harga final
    bentoSpan: 'span-4',
    image: kat('Scrunchie Songket – Royal Purple Series.jpeg'),
    gallery: [
      kat('Scrunchie Songket – Royal Purple Series.jpeg'),
      kat('Scrunchie Songket.png')
    ],
    fabricTexture: kat('Scrunchie Songket – Royal Purple Series.jpeg'),
    fallbackImage: createProductIllustrationSVG({
      kind: 'scrunchie',
      title: 'Scrunchie Songket — Royal Purple Series',
      subtitle: 'Ungu Anggun • Aksen Motif Tenun Songket',
      primary: '#5A4A60',
      secondary: '#947D4D'
    }),
    fabricTextureFallback: FALLBACK_TEXTURES.songketPlum,
    shortDesc:
      'Perpaduan warna ungu anggun dengan aksen motif tenun Songket yang memberi karakter berani, manis, dan standout bagi pencinta warna bold.',
    fullDesc:
      'Dalam banyak tradisi Nusantara, ungu adalah warna kewibawaan dan keanggunan. Royal Purple Series memadukannya dengan aksen motif tenun Songket sehingga scrunchie ini tampil standout tanpa terlihat norak. Jahitannya rapi dan karetnya lentur, jadi tetap nyaman untuk ikat rambut seharian—pilihan tepat untuk kamu yang percaya diri dengan warna bold.',
    specs: {
      material: 'Kain motif tenun Songket nuansa ungu',
      komponen: 'Karet elastis pipih awet, furing dalam lembut',
      ukuran: 'Diameter ±12 cm, volume medium-full (estimasi)',
      kemasan: PACKAGING_SATUAN
    },
    shopeeUrl: 'https://shopee.co.id/lokaku.official',
    eduId: 'songket',
    motifKey: 'songket-royal',
    model3dId: 'scrunchie-songket'
  },
  {
    id: 'scrunchie-songket-emerald',
    name: 'Scrunchie Songket — Emerald Series',
    category: 'Scrunchie',
    fabric: 'Songket',
    fabricTags: ['Songket'],
    series: 'Emerald Songket Series',
    style: 'Modern Heritage',
    badge: 'Fresh Heritage',
    price: 22000, // TODO: sesuaikan harga final
    bentoSpan: 'span-4',
    image: kat('Scrunchie Songket.png'),
    gallery: [
      kat('Scrunchie Songket.png'),
      kat('Songket – Emerald Songket Series.jpeg'),
      kat('Songket – Emerald Songket Series(1).jpeg')
    ],
    fabricTexture: kat('Songket – Emerald Songket Series.jpeg'),
    fallbackImage: createProductIllustrationSVG({
      kind: 'scrunchie',
      title: 'Scrunchie Songket — Emerald Series',
      subtitle: 'Hijau Zamrud • Pesona Wastra Tradisional',
      primary: '#2F5D50',
      secondary: '#947D4D'
    }),
    fabricTextureFallback: FALLBACK_TEXTURES.songketGold,
    shortDesc:
      'Scrunchie Songket bernuansa hijau zamrud yang segar dan elegan, memancarkan pesona wastra tradisional dalam balutan aksesori rambut modern.',
    fullDesc:
      'Hijau zamrud dalam kain Songket kerap dimaknai sebagai kesuburan, kesejukan, dan harapan yang terus tumbuh. Emerald Series memadukan warna segar itu dengan kilau motif tenun sehingga terlihat elegan sekaligus youthful. Scrunchie ini mudah dipadukan dengan outfit putih, krem, denim, maupun hitam—membawa pesona wastra tradisional ke gaya rambut sehari-hari.',
    specs: {
      material: 'Kain motif tenun Songket nuansa hijau emerald',
      komponen: 'Karet elastis pipih awet, furing dalam lembut',
      ukuran: 'Diameter ±12 cm, volume medium-full (estimasi)',
      kemasan: PACKAGING_SATUAN
    },
    shopeeUrl: 'https://shopee.co.id/lokaku.official',
    eduId: 'songket',
    motifKey: 'songket-emerald',
    model3dId: 'scrunchie-songket'
  },
  {
    id: 'keychain-bunga-nusantara',
    name: 'Keychain Bunga Nusantara',
    category: 'Keychain',
    fabric: 'Batik',
    fabricTags: ['Batik'],
    series: 'Floral Series',
    style: 'Cute & Playful',
    badge: 'Favorit Gen-Z',
    price: 21000, // TODO: sesuaikan harga final
    bentoSpan: 'span-4',
    image: kat('Keychain Bunga.jpeg'),
    gallery: [
      kat('Keychain Bunga.jpeg'),
      kat('Lokaku Floral Bow Keychain Packaging.png')
    ],
    fabricTexture: kat('Keychain Bunga.jpeg'),
    fallbackImage: createProductIllustrationSVG({
      kind: 'flower',
      title: 'Keychain Bunga Nusantara',
      subtitle: 'Kelopak Kain Handmade • Aksen Mutiara • Kait Emas',
      primary: '#862921',
      secondary: '#9F7771'
    }),
    fabricTextureFallback: FALLBACK_TEXTURES.batikClassic,
    shortDesc:
      'Gantungan kunci berbentuk kelopak bunga kain buatan tangan dengan aksen mutiara di tengah dan kait lobster emas, manis sebagai pemanis tas maupun kunci.',
    fullDesc:
      'Setiap kelopak dibentuk dan dijahit satu per satu dari kain Batik pilihan, lalu dipusatkan dengan mutiara kecil yang membuatnya tampak manis dan feminin. Terinspirasi motif bunga dalam Batik seperti Sekar Jagad yang merayakan keindahan keberagaman, keychain ini jadi pemanis tas, pouch, maupun kunci motor. Kait lobster warna emas dan ring putarnya kokoh untuk dipakai harian.',
    specs: {
      material: 'Kain Batik pilihan + mutiara sintetis',
      komponen: 'Kait lobster warna emas + ring gantungan',
      ukuran: 'Diameter bunga ±6–7 cm, panjang total ±11 cm (estimasi)',
      kemasan: PACKAGING_SATUAN
    },
    shopeeUrl: 'https://shopee.co.id/lokaku.official',
    eduId: 'batik',
    motifKey: 'sekar-jagad',
    model3dId: 'keychain-bunga'
  },
  {
    id: 'keychain-floral-bow',
    name: 'Keychain Floral Bow Edition',
    category: 'Keychain',
    fabric: 'Batik',
    fabricTags: ['Batik'],
    series: 'Floral Series',
    style: 'Cute & Playful',
    badge: 'Siap Kado',
    price: 22000, // TODO: sesuaikan harga final
    bentoSpan: 'span-4',
    image: kat('Lokaku Floral Bow Keychain Packaging.png'),
    gallery: [
      kat('Lokaku Floral Bow Keychain Packaging.png'),
      kat('Keychain Bunga.jpeg')
    ],
    fabricTexture: kat('Lokaku Floral Bow Keychain Packaging.png'),
    fallbackImage: createProductIllustrationSVG({
      kind: 'flower',
      title: 'Keychain Floral Bow Edition',
      subtitle: 'Pita Kain Feminin • Backing Card Lokaku + Tag QR',
      primary: '#9F7771',
      secondary: '#862921'
    }),
    fabricTextureFallback: FALLBACK_TEXTURES.batikClassic,
    shortDesc:
      'Gantungan kunci pita kain bergaya feminin lengkap dengan backing card estetik Lokaku dan Tag QR cerita kain Nusantara.',
    fullDesc:
      'Floral Bow Edition memadukan pita kain bergaya feminin dengan detail bunga yang lembut, lalu dipasang rapi pada backing card estetik Lokaku. Di balik kemasannya ada Tag QR yang membawamu ke cerita kain Nusantara, jadi keychain ini bukan sekadar aksesori—tapi juga kado kecil yang punya makna. Cocok untuk hadiah ulang tahun, suvenir acara, maupun self-reward.',
    specs: {
      material: 'Kain Batik pilihan dibentuk pita & bunga',
      komponen: 'Kait lobster warna emas + ring gantungan',
      ukuran: 'Panjang total ±10–12 cm (estimasi)',
      kemasan: 'Backing card estetik Lokaku + Tag QR cerita kain Nusantara (kemasan spesial bila beli min. 2 aksesori)'
    },
    shopeeUrl: 'https://shopee.co.id/lokaku.official',
    eduId: 'batik',
    motifKey: 'sekar-jagad',
    model3dId: 'keychain-bunga'
  },
  {
    id: 'keychain-multifungsi-songket',
    name: 'Keychain Multifungsi Songket',
    category: 'Keychain',
    fabric: 'Songket',
    fabricTags: ['Songket'],
    series: 'Multifungsi',
    style: 'Streetwear Culture',
    badge: 'Multifungsi',
    price: 23000, // TODO: sesuaikan harga final
    bentoSpan: 'span-4',
    image: kat('Keychain Multifungsi Songket.png'),
    gallery: [
      kat('Keychain Multifungsi Songket.png'),
      kat('Songket – Gold Maroon Series.jpeg')
    ],
    fabricTexture: kat('Keychain Multifungsi Songket.png'),
    fallbackImage: createProductIllustrationSVG({
      kind: 'tag',
      title: 'Keychain Multifungsi Songket',
      subtitle: 'Praktis & Kokoh • Tas, Kunci & Barang Kecil',
      primary: '#633231',
      secondary: '#947D4D'
    }),
    fabricTextureFallback: FALLBACK_TEXTURES.songketGold,
    shortDesc:
      'Aksesori gantungan multifungsi berbahan kain Songket yang praktis dan kokoh untuk tas ransel, totebag, kunci, sekaligus tempat penyimpanan barang kecil harian.',
    fullDesc:
      'Dirancang untuk gaya hidup yang serba cepat, keychain ini memadukan tekstur kain Songket dengan bentuk fungsional yang bisa menyimpan barang kecil seperti earphone, koin, atau lip balm. Gantungkan di ransel kampus, totebag, maupun kunci motor—tampilannya tetap streetwear, tapi membawa cerita tenun Nusantara di setiap langkah.',
    specs: {
      material: 'Kain motif tenun Songket dengan lapisan penguat',
      komponen: 'Ring & kait logam kokoh, ruang simpan barang kecil',
      ukuran: 'Estimasi ±8 × 11 cm',
      kemasan: PACKAGING_SATUAN
    },
    shopeeUrl: 'https://shopee.co.id/lokaku.official',
    eduId: 'songket',
    motifKey: 'songket-gold-maroon',
    model3dId: 'keychain-multifungsi'
  },
  {
    id: 'keychain-songket-gold-maroon',
    name: 'Keychain Songket — Gold Maroon',
    category: 'Keychain',
    fabric: 'Songket',
    fabricTags: ['Songket'],
    series: 'Gold Maroon Series',
    style: 'Minimal Local',
    badge: 'Unisex Pick',
    price: 19000, // TODO: sesuaikan harga final
    bentoSpan: 'span-4',
    image: kat('Keychain SongketGold Maroon.jpeg'),
    gallery: [
      kat('Keychain SongketGold Maroon.jpeg'),
      kat('Songket – Gold Maroon Series.jpeg')
    ],
    fabricTexture: kat('Songket – Gold Maroon Series.jpeg'),
    fallbackImage: createProductIllustrationSVG({
      kind: 'tag',
      title: 'Keychain Songket — Gold Maroon',
      subtitle: 'Maroon Keemasan • Ring Logam Kokoh • Unisex',
      primary: '#862921',
      secondary: '#947D4D'
    }),
    fabricTextureFallback: FALLBACK_TEXTURES.songketGold,
    shortDesc:
      'Keychain Songket bernuansa maroon keemasan dengan finishing jahitan rapi dan ring logam kokoh—ringan, unisex, dan penuh karakter budaya Palembang.',
    fullDesc:
      'Warna maroon dan emas adalah identitas klasik Songket Palembang yang melambangkan kemuliaan dan keberanian. Keychain ini mengemasnya dalam bentuk ringkas dan minimalis dengan jahitan tepi yang rapi, sehingga cocok dipakai siapa saja—baik untuk kunci kos, kunci motor, maupun aksen tas kerja.',
    specs: {
      material: 'Kain motif tenun Songket maroon-emas',
      komponen: 'Ring logam kokoh + jahitan tepi rapi',
      ukuran: 'Estimasi ±3 × 12 cm',
      kemasan: PACKAGING_SATUAN
    },
    shopeeUrl: 'https://shopee.co.id/lokaku.official',
    eduId: 'songket',
    motifKey: 'songket-gold-maroon',
    model3dId: 'keychain-multifungsi'
  },
  {
    id: 'keychain-songket-emerald-gold',
    name: 'Keychain Songket — Emerald Gold',
    category: 'Keychain',
    fabric: 'Songket',
    fabricTags: ['Songket'],
    series: 'Emerald Songket Series',
    style: 'Premium Local',
    badge: 'Everyday Charm',
    price: 19000, // TODO: sesuaikan harga final
    bentoSpan: 'span-4',
    image: kat('Keychain Songket Emerald Gold.jpeg'),
    gallery: [
      kat('Keychain Songket Emerald Gold.jpeg'),
      kat('Songket – Emerald Songket Series.jpeg'),
      kat('Songket – Emerald Songket Series(1).jpeg')
    ],
    fabricTexture: kat('Songket – Emerald Songket Series.jpeg'),
    fallbackImage: createProductIllustrationSVG({
      kind: 'tag',
      title: 'Keychain Songket — Emerald Gold',
      subtitle: 'Hijau Emerald • Aksen Benang Emas',
      primary: '#2F5D50',
      secondary: '#947D4D'
    }),
    fabricTextureFallback: FALLBACK_TEXTURES.songketGold,
    shortDesc:
      'Perpaduan warna hijau emerald dan aksen benang emas yang eksklusif, dirancang sebagai everyday charm yang elegan dan mudah dipadukan dengan berbagai warna tas.',
    fullDesc:
      'Hijau emerald yang sejuk bertemu kilau benang emas, menghasilkan keychain yang terasa eksklusif tanpa terlihat berlebihan. Ukurannya ringkas dan ringan, jadi pas sebagai everyday charm di tas berwarna netral maupun cerah. Sentuhan kecil yang membuat barang harianmu punya cerita wastra Nusantara.',
    specs: {
      material: 'Kain motif tenun Songket emerald dengan benang emas',
      komponen: 'Ring logam kokoh + jahitan tepi rapi',
      ukuran: 'Estimasi ±3 × 12 cm',
      kemasan: PACKAGING_SATUAN
    },
    shopeeUrl: 'https://shopee.co.id/lokaku.official',
    eduId: 'songket',
    motifKey: 'songket-emerald',
    model3dId: 'keychain-multifungsi'
  },
  {
    id: 'bundle-lokaku-keychain-set',
    name: 'Lokaku Fabric Keychain Set & Packaging Bundle',
    category: 'Bundle',
    fabric: 'Batik & Songket',
    fabricTags: ['Batik', 'Songket'],
    series: 'Bundle Set',
    style: 'Modern Heritage',
    badge: 'Hemat Bundle',
    price: 45000, // TODO: sesuaikan harga final
    bentoSpan: 'span-12',
    image: kat('Lokaku Fabric Keychain Set.png'),
    gallery: [
      kat('Lokaku Fabric Keychain Set.png'),
      kat('Packaging pembelian minimal 2 aksesories.jpeg')
    ],
    fabricTexture: kat('Lokaku Fabric Keychain Set.png'),
    fallbackImage: createProductIllustrationSVG({
      kind: 'sosbag',
      title: 'Lokaku Fabric Keychain Set & Packaging Bundle',
      subtitle: 'Min. 2 Aksesori / Isi 4–5 pcs • Kemasan Spesial + Tag QR',
      primary: '#862921',
      secondary: '#9F7771'
    }),
    fabricTextureFallback: FALLBACK_TEXTURES.songketGold,
    shortDesc:
      'Paket hemat koleksi aksesori Lokaku (minimal 2 aksesori atau set isi 4–5 pcs) dengan kemasan spesial siap hadiah plus kartu Tag QR edukasi budaya Nusantara.',
    fullDesc:
      'Tidak bisa memilih satu? Ambil paketnya! Bundle ini berisi kombinasi aksesori Batik & Songket Lokaku—mulai dari minimal 2 aksesori hingga set isi 4–5 pcs—yang langsung dikemas spesial dalam SOS Bag Kraft berpita. Setiap paket dilengkapi Hangtag QR Edukasi yang mengajak penerima mengenal cerita kain di balik aksesorinya. Hemat untuk diri sendiri, istimewa untuk hadiah.',
    specs: {
      material: 'Kombinasi aksesori kain Batik & Songket pilihan',
      komponen: 'Isi min. 2 aksesori atau set 4–5 pcs (scrunchie / keychain)',
      ukuran: 'Kemasan SOS Bag Kraft ±15 × 9 × 21 cm (estimasi)',
      kemasan: PACKAGING_BUNDLE
    },
    shopeeUrl: 'https://shopee.co.id/lokaku.official',
    eduId: 'songket',
    motifKey: 'songket-gold-maroon',
    model3dId: 'sosbag'
  }
];

/**
 * Customizer Studio Configuration (#custom-studio)
 */
export const CUSTOMIZER_CONFIG = {
  productTypes: [
    {
      id: 'scrunchie',
      name: 'Scrunchie Wastra',
      unitLabel: '1 pcs Ecer / Custom Banyak',
      baseMin: 18000,
      baseMax: 22000,
      previewKind: 'scrunchie'
    },
    {
      id: 'keychain-flower',
      name: 'Keychain Bunga Mutiara',
      unitLabel: '1 pcs Charm Bunga 6 Kelopak',
      baseMin: 20000,
      baseMax: 24000,
      previewKind: 'flower'
    },
    {
      id: 'keychain-tag',
      name: 'Keychain Everyday Tag',
      unitLabel: '1 pcs Strap Tenun Unisex',
      baseMin: 19000,
      baseMax: 23000,
      previewKind: 'tag'
    },
    {
      id: 'bundle-4-5',
      name: 'Paket Bundling 4–5 pcs',
      unitLabel: 'Bebas Mix Scrunchie & Keychain',
      baseMin: 79000,
      baseMax: 95000,
      previewKind: 'sosbag'
    }
  ],
  fabrics: [
    {
      id: 'batik-klasik',
      name: 'Batik Klasik',
      swatchColor: '#862921',
      desc: 'Nuansa sogan, maroon, & krem hangat bermotif filosofis klasik.',
      priceAdd: 0
    },
    {
      id: 'batik-modern',
      name: 'Batik Modern',
      swatchColor: '#5E767E',
      desc: 'Sentuhan warna slate biru-abu & dusty rose yang segar kontemporer.',
      priceAdd: 1500
    },
    {
      id: 'songket-palembang',
      name: 'Songket Palembang Elegan',
      swatchColor: '#947D4D',
      desc: 'Tenun bertekstur benang emas berkilau mewah khas Sumatera Selatan.',
      priceAdd: 3500
    },
    {
      id: 'mix-batik-songket',
      name: 'Mix Batik + Songket',
      swatchColor: '#5A4A60',
      desc: 'Perpaduan patchwork unik dua wastra Nusantara dalam satu karya.',
      priceAdd: 3000
    }
  ],
  packagingOptions: [
    {
      id: 'opp-satuan',
      name: 'Satuan — Plastik OPP + Backing Card + Tag QR',
      shortLabel: 'OPP Sleeve + Backing Card QR',
      priceAdd: 0
    },
    {
      id: 'sos-kraft-gift',
      name: 'Paket Hadiah — SOS Bag Kraft + Pita + Hangtag QR',
      shortLabel: 'Kraft SOS Bag + Pita Dusty Rose + QR',
      priceAdd: 7000
    }
  ]
};

/**
 * Rich Cultural Encyclopedia Data for Batik & Songket (#edukasi & QR Deep-Links)
 */
export const CULTURAL_DATA = {
  batik: {
    id: 'batik',
    name: 'Kain Batik Nusantara',
    shortName: 'Kain Batik',
    badgeLabel: 'Warisan Budaya Takbenda UNESCO (2 Oktober 2009)',
    heroSubtitle:
      'Seni melukis titik dan garis malam (lilin) di atas helai kain yang merangkum doa, kesabaran, dan pandangan hidup masyarakat Nusantara.',
    cuppaQuote:
      'Tahukah kamu? Kata "Batik" berakar dari kata Jawa "Amba" (menulis/lebar) dan "Titik"! Saat memakai Scrunchie atau Keychain Batik Lokaku, kamu sedang membawa karya seni titik penuh makna!',
    textureImage: 'assets/images/kain-batik.jpg',
    textureFallback: FALLBACK_TEXTURES.batikClassic,
    storyCards: [
      {
        id: 'batik-origin',
        icon: 'map-pin',
        label: 'Asal Daerah',
        title: 'Jejak Keraton hingga Pesisir',
        summary:
          'Berkembang dari Yogyakarta & Surakarta bernuansa soga teduh hingga Pekalongan, Cirebon, dan Lasem yang kaya warna.',
        detail:
          'Batik pedalaman (Yogyakarta dan Surakarta) sarat dengan filosofi kontemplatif dalam palet cokelat soga, krem, dan nila. Sementara Batik pesisir utara Jawa seperti Cirebon, Pekalongan, hingga Madura dan Jambi tumbuh dinamis menyerap akulturasi maritim Nusantara dengan warna merah maroon dan ragam flora yang hidup.'
      },
      {
        id: 'batik-philosophy',
        icon: 'sparkles',
        label: 'Filosofi Motif',
        title: 'Doa Baik yang Dikenakan',
        summary:
          'Setiap lengkung, garis miring, dan titik cecek bukan sekadar dekorasi, melainkan pesan moral dan harapan mulia.',
        detail:
          'Dalam tradisi Nusantara, sehelai kain Batik dipilih berdasarkan doa yang ingin disampaikan—mulai dari keteguhan hati menghadapi tantangan (Parang), kemurnian niat dan manfaat bagi sesama (Kawung), hingga keteduhan jiwa (Mega Mendung).'
      },
      {
        id: 'batik-process',
        icon: 'flame',
        label: 'Proses Pembuatan',
        title: 'Teknik Rintang Warna Malam',
        summary:
          'Menggunakan lilin malam hangat lewat canting tulis maupun cap tembaga untuk menjaga kemurnian pola warna.',
        detail:
          'Ciri khas sejati Batik terletak pada teknik perintangan warna menggunakan malam (lilin lebah & damar). Bagian kain yang ditutup malam akan mempertahankan warna aslinya saat dicelup, lalu malam dilepaskan lewat proses pelorodan hingga menghasilkan motif tajam di kedua sisi kain.'
      },
      {
        id: 'batik-unesco',
        icon: 'award',
        label: 'Fakta Budaya / UNESCO',
        title: 'Pengakuan Dunia Sejak 2009',
        summary:
          'Ditetapkan UNESCO pada 2 Oktober 2009 sebagai Warisan Budaya Takbenda Kemanusiaan asal Indonesia.',
        detail:
          'UNESCO mengukuhkan Batik Indonesia karena keterkaitannya yang erat dengan siklus kehidupan masyarakat serta kekayaan simbolismenya. Lewat Lokaku, generasi muda dapat merayakan Batik setiap hari tanpa harus menunggu acara resmi.'
      }
    ],
    motifs: [
      {
        id: 'kawung',
        name: 'Motif Kawung',
        origin: 'Yogyakarta & Jawa Tengah',
        keywords: ['Kemurnian Hati', 'Keseimbangan', 'Bermanfaat'],
        meaning:
          'Terinspirasi dari buah kolang-kaling (pohon aren) yang tersusun empat penjuru simetris. Melambangkan pengendalian diri, hati yang bersih, dan harapan agar pemakainya bermanfaat dari ujung ke ujung layaknya pohon aren.',
        lokakuNote:
          'Hadir langsung pada Scrunchie Batik — Kawung Series, lengkap dengan foto close-up kain Kawung asli.',
        image: 'assets/images/katalog/Batik – Kawung Series(8).jpeg'
      },
      {
        id: 'parang',
        name: 'Motif Parang',
        origin: 'Mataram (Solo & Yogyakarta)',
        keywords: ['Pantang Menyerah', 'Konsistensi', 'Ketangguhan'],
        meaning:
          'Jalinan garis diagonal berkesinambungan bagaikan ombak samudra yang tak pernah lelah menerjang karang. Mengingatkan generasi muda untuk terus bertumbuh, belajar, dan pantang menyerah.',
        lokakuNote:
          'Garis diagonalnya menginspirasi karakter tegas lini Streetwear Culture Lokaku.'
      },
      {
        id: 'mega-mendung',
        name: 'Mega Mendung',
        origin: 'Cirebon, Jawa Barat',
        keywords: ['Ketenangan', 'Kesabaran', 'Jiwa Teduh'],
        meaning:
          'Tujuh gradasi lengkung awan pembawa hujan kesejukan. Mengajarkan kebijaksanaan untuk tetap tenang, sabar, dan menyejukkan suasana di tengah kesibukan kuliah maupun kerja.',
        lokakuNote:
          'Tampil ikonik pada Scrunchie Batik — Mega Mendung Series bergaya Modern Heritage.',
        image: 'assets/images/katalog/Batik – Mega Mendung Series(3).jpeg'
      },
      {
        id: 'sogan',
        name: 'Batik Sogan',
        origin: 'Keraton Yogyakarta & Surakarta',
        keywords: ['Kesahajaan', 'Ketenangan', 'Membumi'],
        meaning:
          'Sogan merujuk pada warna cokelat keemasan hasil pewarna alami kulit kayu soga yang menjadi ciri batik pedalaman keraton Jawa. Palet hangat ini melambangkan kesahajaan, ketenangan batin, dan sikap rendah hati yang tetap berwibawa.',
        lokakuNote:
          'Menjadi jiwa Scrunchie Batik — Sogan Series yang kalem dan mudah dipadukan dengan outfit earth-tone.',
        image: 'assets/images/katalog/Scrunchie Batik – Sogan Series.jpeg'
      },
      {
        id: 'sekar-jagad',
        name: 'Sekar Jagad',
        origin: 'Jawa Klasik',
        keywords: ['Keberagaman', 'Keindahan', 'Harmoni'],
        meaning:
          'Berasal dari kata "Sekar" (bunga) dan "Jagad" (dunia)—merayakan betapa indahnya perpaduan berbagai motif dan karakter yang bersatu secara harmonis.',
        lokakuNote:
          'Semangat bunga Sekar Jagad hidup dalam Floral Series: Keychain Bunga Nusantara & Keychain Floral Bow Edition.'
      }
    ],
    careGuide: [
      {
        question: 'Bagaimana cara mencuci Scrunchie & Keychain Batik agar tidak luntur?',
        answer:
          'Cuci lembut menggunakan tangan (handwash) dengan air suhu ruang dan sedikit sabun cair lembut, sampo bayi, atau lerak. Hindari merendam lebih dari 5 menit dan jangan digosok dengan sikat kasar.'
      },
      {
        question: 'Bolehkah memakai deterjen pemutih atau mesin pengering?',
        answer:
          'Tidak disarankan. Bahan pemutih dapat merusak serat warna Batik, sedangkan putaran mesin pengering berisiko mengurangi kelenturan karet scrunchie maupun bentuk kelopak bunga keychain.'
      },
      {
        question: 'Bagaimana cara menjemur produk kain Batik yang benar?',
        answer:
          'Cukup tekan perlahan dengan handuk kering untuk menyerap kelebihan air tanpa dipelintir, lalu angin-anginkan di tempat teduh yang tidak terkena sinar matahari terik secara langsung.'
      },
      {
        question: 'Bagaimana merawat pengait emas (Lobster Clasp) & mutiara pada Keychain?',
        answer:
          'Seka bagian logam pengait dengan tisu atau kain kering lembut setelah terkena air hujan atau keringat, lalu simpan di tempat kering agar kilau emasnya tetap awet.'
      }
    ]
  },

  songket: {
    id: 'songket',
    name: 'Kain Songket Nusantara',
    shortName: 'Kain Songket',
    badgeLabel: 'Warisan Budaya Takbenda & Ratu Segala Kain',
    heroSubtitle:
      'Mahakarya tenun tangan Nusantara yang menyungkit helai benang lungsin untuk menyelipkan kilau benang emas dan perak penuh wibawa.',
    cuppaQuote:
      'Tahukah kamu? Kata "Songket" berasal dari kata "Sungkit" atau "Jungkit"—karena penenun mengangkat helai benang satu per satu sebelum menyelipkan benang emas! Mewah banget kan?',
    textureImage: 'assets/images/kain-songket.jpg',
    textureFallback: FALLBACK_TEXTURES.songketGold,
    storyCards: [
      {
        id: 'songket-origin',
        icon: 'compass',
        label: 'Asal Daerah',
        title: 'Kemilau Sriwijaya hingga Minangkabau',
        summary:
          'Tumbuh megah sejak era Kedatuan Sriwijaya di Palembang, Pandai Sikek & Silungkang (Sumbar), hingga Bali dan Lombok.',
        detail:
          'Songket lekat dengan sejarah jalur perdagangan maritim Nusantara sejak zaman Sriwijaya di Sumatera Selatan dan berkembang pesat di Sumatera Barat, Riau, Kalimantan, hingga Bali. Perpaduan warna merah maroon dan benang emas melambangkan keberanian, kemuliaan, dan sambutan hangat.'
      },
      {
        id: 'songket-philosophy',
        icon: 'crown',
        label: 'Filosofi Motif',
        title: 'Kearifan Alam dalam Jalinan Emas',
        summary:
          'Ragam hias flora, pucuk bambu, dan bintang berantai mengajarkan kerendahan hati, pertumbuhan, serta persaudaraan.',
        detail:
          'Pepatah penenun mengajarkan "alam takambang jadi guru"—alam terbentang menjadi guru. Motif tunas bambu, bunga tanjung, dan bintang geometris mengingatkan manusia agar tumbuh memberi manfaat dan menjaga ikatan persaudaraan.'
      },
      {
        id: 'songket-process',
        icon: 'layers',
        label: 'Proses Pembuatan',
        title: 'Seni Menyungkit Helai Benang',
        summary:
          'Menghitung dan menjungkit benang dasar secara presisi untuk menyelipkan benang pakan metalik bertekstur timbul.',
        detail:
          'Berbeda dari kain cetak, keindahan Songket lahir dari struktur tenunan timbul tiga dimensi. Penenun menghitung benang lungsin secara teliti menggunakan bilah lidi/bambu sebelum memasukkan benang emas sehingga motifnya tampak berkilau saat terkena cahaya.'
      },
      {
        id: 'songket-unesco',
        icon: 'gem',
        label: 'Fakta Budaya / UNESCO',
        title: 'Dari Busana Adat ke Gaya Harian',
        summary:
          'Dijuluki "Queen of Fabrics", tradisi Songket diakui sebagai Warisan Budaya Takbenda Indonesia & UNESCO.',
        detail:
          'Dahulu Songket hanya dikenakan pada perhelatan adat agung. Melalui desain Scrunchie berfuring lembut dan Keychain Everyday Tag dari Lokaku, kemewahan Songket kini nyaman dan terjangkau untuk menemani gaya kasual anak muda setiap hari.'
      }
    ],
    motifs: [
      {
        id: 'songket-gold-maroon',
        name: 'Songket Gold Maroon (Lepus / Bungo Pacik)',
        origin: 'Palembang, Sumatera Selatan',
        keywords: ['Kemuliaan', 'Keberanian', 'Keramahan'],
        meaning:
          'Paduan dasar merah maroon dengan sungkitan benang emas adalah wajah klasik Songket Palembang. Ragam Lepus menutup bidang kain dengan emas yang rapat sebagai lambang kemuliaan, sementara Bungo Pacik menghadirkan bunga-bunga kecil yang melambangkan keramahan dan budi pekerti.',
        lokakuNote:
          'Dipakai pada Scrunchie Songket — Gold Maroon Series, Keychain Songket — Gold Maroon, Keychain Multifungsi Songket & Bundle Set.',
        image: 'assets/images/katalog/Songket – Gold Maroon Series.jpeg'
      },
      {
        id: 'songket-emerald',
        name: 'Songket Emerald',
        origin: 'Sumatera & Semenanjung Melayu',
        keywords: ['Kesuburan', 'Kesejukan', 'Harapan'],
        meaning:
          'Warna hijau dalam kain Songket kerap dikaitkan dengan alam yang subur, kesejukan, dan harapan yang terus tumbuh. Kilau benang emas di atas dasar hijau zamrud menciptakan kesan segar namun tetap agung.',
        lokakuNote:
          'Hadir pada Scrunchie Songket — Emerald Series & Keychain Songket — Emerald Gold.',
        image: 'assets/images/katalog/Songket – Emerald Songket Series.jpeg'
      },
      {
        id: 'songket-royal',
        name: 'Songket Royal Purple',
        origin: 'Tradisi Songket Nusantara',
        keywords: ['Kewibawaan', 'Keanggunan', 'Percaya Diri'],
        meaning:
          'Ungu sejak lama diasosiasikan dengan kewibawaan dan keanggunan. Dalam balutan motif tenun Songket, warna ini memberi karakter berani yang tetap halus—simbol kepercayaan diri untuk tampil berbeda.',
        lokakuNote:
          'Menjadi karakter utama Scrunchie Songket — Royal Purple Series bagi pencinta warna bold.',
        image: 'assets/images/katalog/Scrunchie Songket – Royal Purple Series.jpeg'
      },
      {
        id: 'songket-lepus',
        name: 'Songket Lepus',
        origin: 'Palembang, Sumatera Selatan',
        keywords: ['Kemuliaan', 'Dedikasi Penuh', 'Klasik Agung'],
        meaning:
          '"Lepus" berarti menutupi hampir seluruh bidang kain dengan anyaman benang emas geometris yang rapat dan megah. Melambangkan ketuntasan berkarya, kehormatan, dan kualitas terbaik.',
        lokakuNote:
          'Menjadi inspirasi palet Gold Songket (#947D4D) & Maroon (#862921) serta seri Gold Maroon Lokaku.'
      },
      {
        id: 'bungo-pacik',
        name: 'Bungo Pacik',
        origin: 'Sumatera Selatan',
        keywords: ['Keramahan', 'Ketulusan', 'Anggun'],
        meaning:
          'Susunan bunga bintang simetris berpadu benang kapas putih/krem dan emas yang tampak manis tanpa berlebihan. Melambangkan keramahan tutur kata dan keharuman budi pekerti.',
        lokakuNote:
          'Nuansa bunganya tercermin pada Scrunchie Songket — Gold Maroon Series & Bundle Set Lokaku.'
      },
      {
        id: 'pucuk-rebung',
        name: 'Pucuk Rebung',
        origin: 'Palembang & Minangkabau',
        keywords: ['Pertumbuhan Muda', 'Harapan', 'Kokoh'],
        meaning:
          'Melambangkan tunas bambu muda yang tumbuh lurus ke atas dan lentur menghadapi terpaan angin—simbol semangat generasi muda yang adaptif namun tetap berakar kuat pada budayanya.',
        lokakuNote:
          'Semangat tumbuhnya mewakili generasi muda pemakai Keychain Multifungsi Songket.'
      },
      {
        id: 'nago-besaung',
        name: 'Bintang & Nago Besaung',
        origin: 'Warisan Klasik Sumatera',
        keywords: ['Persatuan', 'Keberuntungan', 'Harmoni'],
        meaning:
          'Kisi bintang segi delapan yang saling bertautan harmonis, menyimbolkan sinergi yang saling menguatkan antara pengrajin tradisi dan apresiator muda masa kini.',
        lokakuNote:
          'Diterjemahkan ke tekstur 3D interaktif pada panggung WebGL Lokaku.'
      }
    ],
    careGuide: [
      {
        question: 'Bagaimana cara membersihkan aksesoris berbahan Songket?',
        answer:
          'Gunakan teknik spot-clean: tepuk perlahan area yang kotor menggunakan kain lembap lembut dengan sedikit sabun cair ringan. Hindari menyikat permukaan benang emas agar jalinan tenun tidak terangkat.'
      },
      {
        question: 'Apakah produk Songket boleh diperas kuat atau disetrika panas?',
        answer:
          'Jangan memelintir kain Songket. Bila ingin merapikan lipatan, lapisi bagian atasnya dengan kain katun tipis dan gunakan suhu hangat rendah agar kilau benang metalik tetap terjaga.'
      },
      {
        question: 'Bagaimana agar benang tenun Songket tidak mudah tersangkut?',
        answer:
          'Jauhkan permukaan kain Songket dari perekat velcro kasar, peniti terbuka, atau ujung logam tajam di dalam tas.'
      },
      {
        question: 'Apa tempat penyimpanan terbaik saat tidak dipakai?',
        answer:
          'Simpan kembali di dalam kemasan Plastik OPP bersih atau Kraft SOS Bag Lokaku di tempat kering dan sejuk supaya benang emas serta pengait logam bebas lembap.'
      }
    ]
  }
};

/**
 * Contextual Cuppa Mascot Tips per Scroll Section (Used by js/main.js)
 */
export const CUPPA_SECTION_TIPS = {
  hero: {
    badge: 'Sapa Cuppa',
    message:
      'Halo! Aku Cuppa, sahabat benang bersyal Nusantara. Yuk kenalan sama koleksi Batik & Songket Lokaku!',
    ctaLabel: 'Jelajahi Katalog',
    ctaTarget: '#katalog'
  },
  'showcase-3d': {
    badge: 'Tips 3D Stage',
    message:
      'Coba geser objek 360° di panggung atau klik tombol Scrunchie & SOS Bag untuk lihat detail lipatannya!',
    ctaLabel: 'Mau custom?',
    ctaTarget: '#custom-studio'
  },
  katalog: {
    badge: 'Info Hemat Cuppa',
    message:
      'Beli satuan hemat pakai kemasan OPP + Backing Card Cuppa, atau ambil minimal 2 aksesori untuk kemasan spesial SOS Bag Kraft berpita!',
    ctaLabel: 'Ke Shopee?',
    ctaTarget: 'shopee'
  },
  'custom-studio': {
    badge: 'Studio Custom',
    message:
      'Mau suvenir kepanitiaan, wisuda, atau kado sahabat? Racik gayamu di sini, pesanannya langsung rapi ke WA!',
    ctaLabel: 'Baca cerita Songket?',
    ctaTarget: '#edukasi'
  },
  edukasi: {
    badge: 'Pojok Budaya QR',
    message:
      'Klik keping nama motif seperti Kawung atau Songket Lepus untuk membaca doa baik di balik tiap helai kain!',
    ctaLabel: 'Simulasi QR',
    ctaTarget: 'qr-modal'
  },
  'brand-story': {
    badge: 'Lokal Milikku',
    message:
      'Terima kasih sudah mendukung karya lokal ramah lingkungan! Yuk intip toko resmi Lokaku di Shopee.',
    ctaLabel: 'Belanja di Shopee',
    ctaTarget: 'shopee'
  }
};


/* ==========================================================================
   EXPANDED REGIONAL WASTRA ATLAS & PRODUCT ANATOMY (DEDICATED EDUKASI PAGE)
   12 Authentic Regional Batik & Songket Varieties + Bespoke SVG Pattern Engine
   ========================================================================== */

/**
 * Generates 12 distinct, high-resolution regional Batik & Songket SVG textile artworks
 * inspired by authentic Indonesian regional geometry & palettes.
 */
export function createRegionalPatternSVG(patternId) {
  let defs = '';
  let body = '';

  switch (patternId) {
    case 'batik-jogja-kawung':
      defs = `
        <pattern id="pJogja" width="96" height="96" patternUnits="userSpaceOnUse">
          <rect width="96" height="96" fill="#F6E7D4"/>
          <path d="M0 48 Q24 22 48 48 Q24 74 0 48 Z M48 48 Q72 22 96 48 Q72 74 48 48 Z M48 0 Q74 24 48 48 Q22 24 48 0 Z M48 48 Q74 72 48 96 Q22 72 48 48 Z" fill="#862921"/>
          <path d="M10 48 Q24 35 38 48 Q24 61 10 48 Z M58 48 Q72 35 86 48 Q72 61 58 48 Z M48 10 Q61 24 48 38 Q35 24 48 10 Z M48 58 Q61 72 48 86 Q35 72 48 58 Z" fill="#F6E7D4"/>
          <circle cx="24" cy="48" r="3" fill="#633231"/>
          <circle cx="72" cy="48" r="3" fill="#633231"/>
          <circle cx="48" cy="24" r="3" fill="#633231"/>
          <circle cx="48" cy="72" r="3" fill="#633231"/>
          <circle cx="48" cy="48" r="7" fill="#947D4D"/>
          <circle cx="48" cy="48" r="3" fill="#FFF9F2"/>
          <polygon points="16,16 22,12 20,20" fill="#633231" opacity="0.55"/>
          <polygon points="80,16 74,12 76,20" fill="#633231" opacity="0.55"/>
          <polygon points="16,80 22,84 20,76" fill="#633231" opacity="0.55"/>
          <polygon points="80,80 74,84 76,76" fill="#633231" opacity="0.55"/>
        </pattern>`;
      body = `<rect width="640" height="420" fill="url(#pJogja)"/>`;
      break;

    case 'batik-solo-parang':
      defs = `
        <pattern id="pSolo" width="88" height="88" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)">
          <rect width="88" height="88" fill="#EBD3B3"/>
          <rect y="0" width="88" height="14" fill="#633231"/>
          <polygon points="8,7 14,2 20,7 14,12" fill="#EBD3B3"/>
          <polygon points="30,7 36,2 42,7 36,12" fill="#947D4D"/>
          <polygon points="52,7 58,2 64,7 58,12" fill="#EBD3B3"/>
          <polygon points="74,7 80,2 86,7 80,12" fill="#947D4D"/>
          <path d="M0 24 C16 18, 28 38, 14 50 C0 62, 18 80, 34 74 C46 68, 36 46, 52 36 C68 26, 58 18, 88 24 L88 82 C68 88, 56 68, 44 80 C28 90, 12 78, 0 82 Z" fill="#862921" opacity="0.9"/>
          <path d="M6 34 Q22 44 12 62 M44 34 Q60 44 50 62 M74 36 Q86 46 78 64" stroke="#F8EBD8" stroke-width="2.5" fill="none" stroke-linecap="round"/>
          <circle cx="26" cy="50" r="3" fill="#EBD3B3"/>
          <circle cx="64" cy="52" r="3" fill="#EBD3B3"/>
        </pattern>`;
      body = `<rect width="640" height="420" fill="url(#pSolo)"/>`;
      break;

    case 'batik-cirebon-megamendung':
      defs = `
        <pattern id="pCirebon" width="160" height="110" patternUnits="userSpaceOnUse">
          <rect width="160" height="110" fill="#394E56"/>
          <g transform="translate(8, 12)">
            <path d="M18 68 C4 68 2 48 18 44 C20 24 48 18 62 32 C76 14 110 18 116 40 C134 40 138 68 116 68 Z" fill="#5E767E" stroke="#EBD8C2" stroke-width="1.5"/>
            <path d="M26 63 C16 63 16 49 28 46 C30 31 50 27 62 38 C73 25 98 28 103 44 C117 44 119 63 103 63 Z" fill="#7D98A1"/>
            <path d="M36 58 C28 58 29 49 38 47 C40 37 54 35 62 42 C70 34 88 36 92 46 C101 46 102 58 91 58 Z" fill="#B2C7CE"/>
            <path d="M46 53 L82 53 C86 53 84 45 76 45 C72 39 58 39 54 46 C46 46 43 53 46 53 Z" fill="#FFF7EE"/>
          </g>
          <circle cx="144" cy="24" r="5" fill="#862921"/>
          <circle cx="22" cy="92" r="4" fill="#FFD0D0" opacity="0.65"/>
        </pattern>`;
      body = `<rect width="640" height="420" fill="url(#pCirebon)"/>`;
      break;

    case 'batik-pekalongan-buketan':
      defs = `
        <pattern id="pPekalongan" width="120" height="120" patternUnits="userSpaceOnUse">
          <rect width="120" height="120" fill="#FCF1EA"/>
          <circle cx="20" cy="20" r="12" fill="none" stroke="#B2A092" stroke-width="1" stroke-dasharray="2 3"/>
          <path d="M22 98 Q48 64 92 26" stroke="#675F4F" stroke-width="2.6" fill="none"/>
          <path d="M46 76 Q30 66 36 52 Q50 58 46 76 Z M68 54 Q84 62 90 46 Q74 40 68 54 Z" fill="#675F4F" opacity="0.8"/>
          <g transform="translate(60, 58)">
            <circle cx="0" cy="-16" r="11" fill="#9F7771"/>
            <circle cx="15" cy="-5" r="11" fill="#FFD0D0"/>
            <circle cx="10" cy="13" r="11" fill="#9F7771"/>
            <circle cx="-10" cy="13" r="11" fill="#FFD0D0"/>
            <circle cx="-15" cy="-5" r="11" fill="#862921" opacity="0.85"/>
            <circle cx="0" cy="0" r="8" fill="#FFF9F2" stroke="#947D4D" stroke-width="2"/>
          </g>
          <g transform="translate(96, 94)">
            <circle cx="0" cy="-8" r="6" fill="#862921"/>
            <circle cx="8" cy="0" r="6" fill="#862921"/>
            <circle cx="0" cy="8" r="6" fill="#862921"/>
            <circle cx="-8" cy="0" r="6" fill="#862921"/>
            <circle cx="0" cy="0" r="4" fill="#FFD0D0"/>
          </g>
        </pattern>`;
      body = `<rect width="640" height="420" fill="url(#pPekalongan)"/>`;
      break;

    case 'batik-lasem-tiganegeri':
      defs = `
        <pattern id="pLasem" width="108" height="108" patternUnits="userSpaceOnUse">
          <rect width="108" height="108" fill="#7D221C"/>
          <path d="M0 54 Q27 28 54 54 T108 54 M54 0 Q80 27 54 54 T54 108" stroke="#EBD8C2" stroke-width="1.4" fill="none" opacity="0.55"/>
          <circle cx="54" cy="54" r="28" fill="#5A4A60" stroke="#EBD8C2" stroke-width="2"/>
          <circle cx="54" cy="54" r="18" fill="#947D4D" fill-opacity="0.45" stroke="#FFD0D0" stroke-width="1.4" stroke-dasharray="4 3"/>
          <circle cx="54" cy="54" r="7" fill="#EBD8C2"/>
          <circle cx="16" cy="18" r="4.5" fill="#EBD8C2"/>
          <circle cx="24" cy="14" r="3.5" fill="#FFD0D0"/>
          <circle cx="14" cy="27" r="3.5" fill="#FFD0D0"/>
          <circle cx="90" cy="88" r="4.5" fill="#EBD8C2"/>
          <circle cx="82" cy="92" r="3.5" fill="#FFD0D0"/>
        </pattern>`;
      body = `<rect width="640" height="420" fill="url(#pLasem)"/>`;
      break;

    case 'batik-madura-gentongan':
      defs = `
        <pattern id="pMadura" width="96" height="96" patternUnits="userSpaceOnUse">
          <rect width="96" height="96" fill="#2A1515"/>
          <polygon points="48,4 92,48 48,92 4,48" fill="#862921" stroke="#EBD8C2" stroke-width="2"/>
          <polygon points="48,18 78,48 48,78 18,48" fill="#2A1515" stroke="#947D4D" stroke-width="1.8"/>
          <path d="M32 48 L48 32 L64 48 L48 64 Z" fill="#EBD8C2"/>
          <circle cx="48" cy="48" r="5" fill="#862921"/>
          <path d="M4 12 L18 6 M92 12 L78 6 M4 84 L18 90 M92 84 L78 90" stroke="#FFD0D0" stroke-width="2.2" stroke-linecap="round"/>
        </pattern>`;
      body = `<rect width="640" height="420" fill="url(#pMadura)"/>`;
      break;

    case 'songket-palembang-lepus':
      defs = `
        <pattern id="pPalembang" width="88" height="88" patternUnits="userSpaceOnUse">
          <rect width="88" height="88" fill="#7B211B"/>
          <path d="M0 22 H88 M0 44 H88 M0 66 H88 M22 0 V88 M44 0 V88 M66 0 V88" stroke="#D9B772" stroke-width="0.6" opacity="0.38"/>
          <polygon points="44,4 84,44 44,84 4,44" fill="none" stroke="#E2C383" stroke-width="2.2"/>
          <polygon points="44,14 74,44 44,74 14,44" fill="#947D4D" fill-opacity="0.28" stroke="#FFF4DF" stroke-width="1.2" stroke-dasharray="4 2"/>
          <g transform="translate(44,44)" fill="#E7C888">
            <polygon points="0,-20 5,-6 20,0 5,6 0,20 -5,6 -20,0 -5,-6"/>
            <polygon points="0,-14 4,-4 14,0 4,4 0,14 -4,4 -14,0 -4,-4" transform="rotate(45)" fill="#FFF4DF"/>
            <circle r="4.5" fill="#7B211B"/>
          </g>
          <circle cx="0" cy="0" r="6" fill="#E2C383"/>
          <circle cx="88" cy="0" r="6" fill="#E2C383"/>
          <circle cx="0" cy="88" r="6" fill="#E2C383"/>
          <circle cx="88" cy="88" r="6" fill="#E2C383"/>
        </pattern>`;
      body = `<rect width="640" height="420" fill="url(#pPalembang)"/>`;
      break;

    case 'songket-minang-pucukrebung':
      defs = `
        <pattern id="pMinang" width="96" height="120" patternUnits="userSpaceOnUse">
          <rect width="96" height="120" fill="#2E1617"/>
          <rect y="102" width="96" height="10" fill="#862921"/>
          <polygon points="48,10 88,96 8,96" fill="none" stroke="#DFBE7B" stroke-width="2.4"/>
          <polygon points="48,24 76,88 20,88" fill="#862921" fill-opacity="0.55" stroke="#F7E6C4" stroke-width="1.4" stroke-dasharray="4 3"/>
          <polygon points="48,40 64,80 32,80" fill="#DFBE7B" fill-opacity="0.35" stroke="#DFBE7B" stroke-width="1.6"/>
          <line x1="48" y1="10" x2="48" y2="96" stroke="#F7E6C4" stroke-width="1.5"/>
          <circle cx="48" cy="66" r="5" fill="#FFF7E8"/>
          <circle cx="16" cy="24" r="4" fill="#DFBE7B"/>
          <circle cx="80" cy="24" r="4" fill="#DFBE7B"/>
        </pattern>`;
      body = `<rect width="640" height="420" fill="url(#pMinang)"/>`;
      break;

    case 'songket-lombok-subahnale':
      defs = `
        <pattern id="pLombok" width="104" height="90" patternUnits="userSpaceOnUse">
          <rect width="104" height="90" fill="#4E3B54"/>
          <polygon points="52,4 96,26 96,64 52,86 8,64 8,26" fill="#862921" fill-opacity="0.68" stroke="#E5C687" stroke-width="2.2"/>
          <polygon points="52,15 84,31 84,59 52,75 20,59 20,31" fill="none" stroke="#FFE3DF" stroke-width="1.3"/>
          <g transform="translate(52,45)">
            <polygon points="0,-16 14,0 0,16 -14,0" fill="#E5C687"/>
            <circle r="5" fill="#4E3B54"/>
            <circle cx="-20" cy="0" r="3" fill="#FFF6EA"/>
            <circle cx="20" cy="0" r="3" fill="#FFF6EA"/>
          </g>
        </pattern>`;
      body = `<rect width="640" height="420" fill="url(#pLombok)"/>`;
      break;

    case 'songket-bali-sidemen':
      defs = `
        <pattern id="pBali" width="100" height="100" patternUnits="userSpaceOnUse">
          <rect width="100" height="100" fill="#683848"/>
          <path d="M0 50 H100 M50 0 V100" stroke="#9F7771" stroke-width="1" stroke-dasharray="3 3"/>
          <g transform="translate(50,50)">
            <path d="M0,-36 C12,-22 12,-8 0,0 C-12,-8 -12,-22 0,-36 Z" fill="#E3C17E"/>
            <path d="M0,-36 C12,-22 12,-8 0,0 C-12,-8 -12,-22 0,-36 Z" fill="#FFD0D0" transform="rotate(90)"/>
            <path d="M0,-36 C12,-22 12,-8 0,0 C-12,-8 -12,-22 0,-36 Z" fill="#E3C17E" transform="rotate(180)"/>
            <path d="M0,-36 C12,-22 12,-8 0,0 C-12,-8 -12,-22 0,-36 Z" fill="#FFD0D0" transform="rotate(270)"/>
            <path d="M0,-28 C9,-18 9,-6 0,0 C-9,-6 -9,-18 0,-28 Z" fill="#947D4D" transform="rotate(45)"/>
            <path d="M0,-28 C9,-18 9,-6 0,0 C-9,-6 -9,-18 0,-28 Z" fill="#947D4D" transform="rotate(135)"/>
            <path d="M0,-28 C9,-18 9,-6 0,0 C-9,-6 -9,-18 0,-28 Z" fill="#947D4D" transform="rotate(225)"/>
            <path d="M0,-28 C9,-18 9,-6 0,0 C-9,-6 -9,-18 0,-28 Z" fill="#947D4D" transform="rotate(315)"/>
            <circle r="8" fill="#FFF7EB" stroke="#683848" stroke-width="2"/>
          </g>
        </pattern>`;
      body = `<rect width="640" height="420" fill="url(#pBali)"/>`;
      break;

    case 'songket-sambas-awanberarak':
      defs = `
        <pattern id="pSambas" width="112" height="96" patternUnits="userSpaceOnUse">
          <rect width="112" height="96" fill="#425961"/>
          <path d="M0 16 H112 M0 80 H112" stroke="#E4C482" stroke-width="1.8" stroke-dasharray="6 4"/>
          <polygon points="56,22 96,48 56,74 16,48" fill="#5E767E" stroke="#E4C482" stroke-width="2"/>
          <path d="M36 48 Q46 34 56 48 T76 48" stroke="#FFF8ED" stroke-width="2.6" fill="none"/>
          <circle cx="56" cy="48" r="4" fill="#E4C482"/>
          <polygon points="12,48 20,42 20,54" fill="#FFD0D0"/>
          <polygon points="100,48 92,42 92,54" fill="#FFD0D0"/>
        </pattern>`;
      body = `<rect width="640" height="420" fill="url(#pSambas)"/>`;
      break;

    case 'songket-riau-tampukmanggis':
    default:
      defs = `
        <pattern id="pRiau" width="96" height="96" patternUnits="userSpaceOnUse">
          <rect width="96" height="96" fill="#5F2026"/>
          <polyline points="0,16 16,4 32,16 48,4 64,16 80,4 96,16" fill="none" stroke="#E2C17E" stroke-width="1.8"/>
          <g transform="translate(48,54)">
            <rect x="-22" y="-22" width="44" height="44" rx="10" transform="rotate(45)" fill="none" stroke="#E2C17E" stroke-width="2"/>
            <circle cx="0" cy="-11" r="7" fill="#E2C17E"/>
            <circle cx="11" cy="0" r="7" fill="#E2C17E"/>
            <circle cx="0" cy="11" r="7" fill="#E2C17E"/>
            <circle cx="-11" cy="0" r="7" fill="#E2C17E"/>
            <circle r="7" fill="#FFF7EB"/>
            <circle r="3" fill="#5F2026"/>
          </g>
        </pattern>`;
      body = `<rect width="640" height="420" fill="url(#pRiau)"/>`;
      break;
  }

  return svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" width="640" height="420" viewBox="0 0 640 420">
      <defs>${defs}</defs>
      ${body}
    </svg>
  `);
}

export const WASTRA_REGION_FILTERS = [
  { id: 'all', label: 'Semua Daerah (12)' },
  { id: 'jawa-keraton', label: 'Jawa Keraton (Jogja & Solo)' },
  { id: 'jawa-pesisir', label: 'Jawa Pesisir & Madura' },
  { id: 'sumatera-melayu', label: 'Sumatera & Melayu' },
  { id: 'bali-nusra-kalimantan', label: 'Bali, Lombok & Kalimantan' }
];

export const REGIONAL_WASTRA_VARIETIES = [
  // ================= 6 VARIASI KAIN BATIK DAERAH =================
  {
    id: 'batik-jogja-kawung',
    type: 'batik',
    typeLabel: 'Kain Batik',
    regionCluster: 'jawa-keraton',
    city: 'Yogyakarta',
    province: 'DI Yogyakarta',
    patternName: 'Batik Kawung & Ceplok Kraton',
    badge: 'Klasik Filosofis',
    dominantColors: ['#F6E7D4', '#862921', '#633231'],
    patternSvg: createRegionalPatternSVG('batik-jogja-kawung'),
    visualTrait: 'Susunan empat elips buah aren simetris dengan titik cecek presisi di atas dasar putih-krem bersih.',
    philosophy:
      'Melambangkan kesucian niat, pengendalian diri, dan harapan agar manusia bermanfaat menyeluruh seperti pohon aren dari akar hingga buahnya.',
    craftingMethod: 'Batik Tulis / Cap Tembaga Malam Soga Kraton',
    lokakuApplication:
      'Digunakan pada Scrunchie Batik Sekar Kawung & Keychain Bunga Mutiara karena kontras krem-maroonnya tampak cerah di rambut maupun tas kanvas.',
    pairedProductIds: ['scrunchie-batik-kawung', 'scrunchie-batik-sogan'],
    customizerFabricId: 'batik-klasik'
  },
  {
    id: 'batik-solo-parang',
    type: 'batik',
    typeLabel: 'Kain Batik',
    regionCluster: 'jawa-keraton',
    city: 'Surakarta (Solo)',
    province: 'Jawa Tengah',
    patternName: 'Batik Parang Sogan & Mlinjon',
    badge: 'Simbol Ketangguhan',
    dominantColors: ['#EBD3B3', '#633231', '#947D4D'],
    patternSvg: createRegionalPatternSVG('batik-solo-parang'),
    visualTrait: 'Garis lereng diagonal 45° menyerupai gulungan ombak samudra berpadu warna cokelat soga keemasan hangat.',
    philosophy:
      'Mengajarkan semangat pantang menyerah, kesinambungan perjuangan belajar, dan keteguhan prinsip generasi muda.',
    craftingMethod: 'Batik Cap & Kombinasi Tulis Pewarnaan Soga Hangat',
    lokakuApplication:
      'Menjadi pilihan favorit untuk potongan memanjang pada Keychain Everyday Strap dan Scrunchie bergaya Minimal Local.',
    pairedProductIds: ['scrunchie-batik-sogan', 'keychain-bunga-nusantara'],
    customizerFabricId: 'batik-klasik'
  },
  {
    id: 'batik-cirebon-megamendung',
    type: 'batik',
    typeLabel: 'Kain Batik',
    regionCluster: 'jawa-pesisir',
    city: 'Cirebon',
    province: 'Jawa Barat',
    patternName: 'Batik Mega Mendung Pesisir',
    badge: 'Ikonik Kontemporer',
    dominantColors: ['#394E56', '#5E767E', '#EBD8C2'],
    patternSvg: createRegionalPatternSVG('batik-cirebon-megamendung'),
    visualTrait: 'Lengkung awan berlapis 5–7 gradasi warna biru slate teduh dengan garis kontur tegas.',
    philosophy:
      'Awan mendung yang menyejukkan terik matahari—simbol kebijaksanaan, kesabaran emosi, dan pembawa ketenangan.',
    craftingMethod: 'Batik Pesisir Gradasi Celup Bertingkat',
    lokakuApplication:
      'Sangat digemari pelanggan pria maupun wanita (unisex) untuk Keychain Patchwork Dwi-Wastra dan tas ransel kuliah.',
    pairedProductIds: ['scrunchie-batik-mega-mendung'],
    customizerFabricId: 'batik-modern'
  },
  {
    id: 'batik-pekalongan-buketan',
    type: 'batik',
    typeLabel: 'Kain Batik',
    regionCluster: 'jawa-pesisir',
    city: 'Pekalongan',
    province: 'Jawa Tengah',
    patternName: 'Batik Buketan & Jlamprang',
    badge: 'Kota Kreatif UNESCO',
    dominantColors: ['#FCF1EA', '#9F7771', '#FFD0D0'],
    patternSvg: createRegionalPatternSVG('batik-pekalongan-buketan'),
    visualTrait: 'Rangkaian buket bunga mekar berpadu titik geometris Jlamprang dalam rona dusty rose, pink pastel, dan olive.',
    philosophy:
      'Mencerminkan keceriaan, keterbukaan budaya maritim, serta mekarnya harapan manis di masa muda.',
    craftingMethod: 'Batik Pesisir Kaya Isen-Isen Flora Halus',
    lokakuApplication:
      'Inspirasi utama karakter gaya "Cute & Playful" Lokaku pada Keychain Bunga 6 Kelopak berinti mutiara.',
    pairedProductIds: ['keychain-bunga-nusantara', 'keychain-floral-bow'],
    customizerFabricId: 'batik-modern'
  },
  {
    id: 'batik-lasem-tiganegeri',
    type: 'batik',
    typeLabel: 'Kain Batik',
    regionCluster: 'jawa-pesisir',
    city: 'Lasem, Rembang',
    province: 'Jawa Tengah',
    patternName: 'Batik Tiga Negeri & Latohan',
    badge: 'Harmoni Akulturasi',
    dominantColors: ['#7D221C', '#5A4A60', '#EBD8C2'],
    patternSvg: createRegionalPatternSVG('batik-lasem-tiganegeri'),
    visualTrait: 'Merah maroon pekat khas Lasem ("getih pithik") berpadu ungu plum dan untaian buah latohan (anggur laut).',
    philosophy:
      'Bukti indah kerukunan akulturasi budaya Jawa dan Tionghoa pesisir selama berabad-abad dalam sehelai kain.',
    craftingMethod: 'Pewarnaan Berlapis Merah Lasem, Biru Nila, & Soga',
    lokakuApplication:
      'Memberikan rona maroon mendalam yang menjadi warna identitas utama (--maroon-primary #862921) brand Lokaku.',
    pairedProductIds: ['keychain-floral-bow', 'bundle-lokaku-keychain-set'],
    customizerFabricId: 'batik-klasik'
  },
  {
    id: 'batik-madura-gentongan',
    type: 'batik',
    typeLabel: 'Kain Batik',
    regionCluster: 'jawa-pesisir',
    city: 'Tanjung Bumi, Madura',
    province: 'Jawa Timur',
    patternName: 'Batik Gentongan & Belah Ketupat',
    badge: 'Bold & Ekspresif',
    dominantColors: ['#2A1515', '#862921', '#947D4D'],
    patternSvg: createRegionalPatternSVG('batik-madura-gentongan'),
    visualTrait: 'Tarikan garis tegas berani dengan kontras gelap-terang tinggi antara espresso tua, merah marun, dan krem.',
    philosophy:
      'Melambangkan ketegasan sikap, keberanian merantau, dan karakter jujur apa adanya.',
    craftingMethod: 'Rendam Warna Gentong Gerabah Tradisional',
    lokakuApplication:
      'Cocok untuk lini gaya "Streetwear Culture" Lokaku—tampil standout saat dikaitkan pada celana denim atau tas hitam.',
    pairedProductIds: ['scrunchie-batik-mega-mendung', 'bundle-lokaku-keychain-set'],
    customizerFabricId: 'mix-batik-songket'
  },

  // ================= 6 VARIASI KAIN SONGKET DAERAH =================
  {
    id: 'songket-palembang-lepus',
    type: 'songket',
    typeLabel: 'Kain Songket',
    regionCluster: 'sumatera-melayu',
    city: 'Palembang',
    province: 'Sumatera Selatan',
    patternName: 'Songket Lepus & Bungo Pacik',
    badge: 'Ratu Segala Kain',
    dominantColors: ['#7B211B', '#D9B772', '#FFF4DF'],
    patternSvg: createRegionalPatternSVG('songket-palembang-lepus'),
    visualTrait: 'Permukaan kain merah maroon Sriwijaya yang diselimuti tenunan geometris benang emas rapat dan bunga bintang.',
    philosophy:
      'Melambangkan kemuliaan budi, kejayaan peradaban, serta keramahan tulus dalam menyambut sahabat.',
    craftingMethod: 'Tenun Sungkit Benang Emas & Kapas Pilihan',
    lokakuApplication:
      'Digunakan pada Scrunchie Songket Mahkota Emas (dilengkapi furing dalam lembut) & Paket Gift SOS Bag.',
    pairedProductIds: ['scrunchie-songket-gold-maroon', 'keychain-songket-gold-maroon'],
    customizerFabricId: 'songket-palembang'
  },
  {
    id: 'songket-minang-pucukrebung',
    type: 'songket',
    typeLabel: 'Kain Songket',
    regionCluster: 'sumatera-melayu',
    city: 'Pandai Sikek & Silungkang',
    province: 'Sumatera Barat',
    patternName: 'Songket Pucuk Rebung & Sajamba',
    badge: 'Falsafah Alam Minang',
    dominantColors: ['#2E1617', '#DFBE7B', '#862921'],
    patternSvg: createRegionalPatternSVG('songket-minang-pucukrebung'),
    visualTrait: 'Siluet segitiga bertingkat menyerupai tunas bambu emas yang berdiri tegak di atas dasar hitam-espresso.',
    philosophy:
      '"Berguna sejak muda (rebung) hingga dewasa (bambu)"—simbol anak muda yang tumbuh berdaya guna tanpa melupakan akar adat.',
    craftingMethod: 'Tenun Tangan Panta / Gedogan Benang Makao Emas',
    lokakuApplication:
      'Pola segitiga vertikalnya sangat presisi ketika dibentuk menjadi Keychain Everyday Wastra Tag Lokaku.',
    pairedProductIds: ['keychain-multifungsi-songket', 'scrunchie-songket-emerald'],
    customizerFabricId: 'songket-palembang'
  },
  {
    id: 'songket-riau-tampukmanggis',
    type: 'songket',
    typeLabel: 'Kain Songket',
    regionCluster: 'sumatera-melayu',
    city: 'Pekanbaru & Siak',
    province: 'Riau & Kepulauan Melayu',
    patternName: 'Songket Tampuk Manggis & Siku Keluang',
    badge: 'Simbol Kejujuran',
    dominantColors: ['#5F2026', '#E2C17E', '#FFF7EB'],
    patternSvg: createRegionalPatternSVG('songket-riau-tampukmanggis'),
    visualTrait: 'Medali kelopak tampuk buah manggis di dalam bingkai belah ketupat dengan tepian zig-zag siku keluang.',
    philosophy:
      'Pada buah manggis, jumlah kelopak tampuk di luar selalu sama dengan jumlah isi putih di dalamnya—lambang kejujuran antara ucapan dan hati.',
    craftingMethod: 'Tenun Melayu Benang Emas Berpola Simetris',
    lokakuApplication:
      'Motif medali tengahnya menjadi fokus visual elegan pada potongan tengah strap gantungan kunci & suvenir wisuda.',
    pairedProductIds: ['keychain-songket-emerald-gold', 'scrunchie-songket-royal-purple'],
    customizerFabricId: 'songket-palembang'
  },
  {
    id: 'songket-lombok-subahnale',
    type: 'songket',
    typeLabel: 'Kain Songket',
    regionCluster: 'bali-nusra-kalimantan',
    city: 'Desa Sukarara, Lombok',
    province: 'Nusa Tenggara Barat',
    patternName: 'Songket Subahnale Sasak',
    badge: 'Kriya Penuh Syukur',
    dominantColors: ['#4E3B54', '#862921', '#E5C687'],
    patternSvg: createRegionalPatternSVG('songket-lombok-subahnale'),
    visualTrait: 'Kisi geometris segi enam (heksagonal) padat menyerupai sarang lebah berisi ragam flora dalam warna plum, maroon, dan emas.',
    philosophy:
      'Konon keindahannya membuat penenun berdecak mengucap "Subhanallah" saat kain selesai ditenun—simbol rasa syukur atas ketekunan.',
    craftingMethod: 'Tenun Alat Tradisional Sesek Khas Suku Sasak',
    lokakuApplication:
      'Menginspirasi perpaduan warna Plum Accent (#5A4A60) pada koleksi Patchwork & syal maskot Cuppa!',
    pairedProductIds: ['scrunchie-songket-royal-purple', 'bundle-lokaku-keychain-set'],
    customizerFabricId: 'mix-batik-songket'
  },
  {
    id: 'songket-bali-sidemen',
    type: 'songket',
    typeLabel: 'Kain Songket',
    regionCluster: 'bali-nusra-kalimantan',
    city: 'Sidemen, Karangasem',
    province: 'Bali',
    patternName: 'Songket Sidemen Patra Sari',
    badge: 'Estetika Harmoni Bali',
    dominantColors: ['#683848', '#9F7771', '#E3C17E'],
    patternSvg: createRegionalPatternSVG('songket-bali-sidemen'),
    visualTrait: 'Mandala kelopak teratai delapan penjuru berpadu warna dusty rose, berry plum, dan benang emas hangat.',
    philosophy:
      'Merefleksikan keseimbangan hidup Tri Hita Karana—harmoni antara manusia, sesama, dan keindahan alam semesta.',
    craftingMethod: 'Tenun Cagcag Tradisional Bali dengan Pakan Warna Beragam',
    lokakuApplication:
      'Menghadirkan nuansa feminin anggun untuk kado sahabat pada varian Premium Local & Cute Playful.',
    pairedProductIds: ['scrunchie-songket-emerald', 'bundle-lokaku-keychain-set'],
    customizerFabricId: 'songket-palembang'
  },
  {
    id: 'songket-sambas-awanberarak',
    type: 'songket',
    typeLabel: 'Kain Songket',
    regionCluster: 'bali-nusra-kalimantan',
    city: 'Sambas',
    province: 'Kalimantan Barat',
    patternName: 'Songket Sambas Awan Berarak',
    badge: 'Permata Borneo',
    dominantColors: ['#425961', '#5E767E', '#E4C482'],
    patternSvg: createRegionalPatternSVG('songket-sambas-awanberarak'),
    visualTrait: 'Perpaduan warna biru-hijau sungai (slate) dengan belah ketupat benang emas dan gelombang awan berarak lembut.',
    philosophy:
      'Melambangkan persaudaraan yang teduh, keluwesan beradaptasi di perantauan, dan kemakmuran bersama.',
    craftingMethod: 'Tenun Lungsin Tambahan Tiga Dimensi Khas Sambas',
    lokakuApplication:
      'Memberikan alternatif warna sejuk (cool-tone) bagi pencinta Songket yang menyukai nuansa biru-emas modern.',
    pairedProductIds: ['keychain-songket-emerald-gold', 'keychain-multifungsi-songket'],
    customizerFabricId: 'mix-batik-songket'
  }
];

/**
 * Product Craftsmanship & Material Anatomy (Connecting Wastra Knowledge -> Actual Lokaku Products)
 */
export const PRODUCT_CRAFT_ANATOMY = [
  {
    id: 'anat-scrunchie',
    icon: 'sparkles',
    badge: 'Anatomi Scrunchie Lokaku',
    title: 'Nyaman di Rambut Tanpa Merusak Serat Wastra',
    subtitle: 'Dirancang khusus untuk pemakaian 8+ jam kuliah, kerja, maupun kondangan.',
    points: [
      'Lapisan Luar Kurasi: Potongan kain Batik katun primisima adem atau tenun Songket pilihan dengan rasio kerut 2.4x agar gelombang lipit bervolume penuh.',
      'Rahasia Furing Halus (Varian Songket): Bagian dalam Scrunchie Songket dilapisi kain pelindung lembut agar tekstur benang emas tidak tersangkut di helaian rambut.',
      'Inti Karet Pipih Anti-Pusing: Menggunakan elastic band lebar berkualitas yang mencengkeram mantap dalam 2–3 ikatan tanpa menarik kulit kepala.'
    ],
    ctaText: 'Lihat Koleksi Scrunchie',
    ctaHref: 'index.html#katalog'
  },
  {
    id: 'anat-keychain-flower',
    icon: 'flower-2',
    badge: 'Anatomi Keychain Bunga Mutiara',
    title: 'Konstruksi 6 Kelopak Kokoh & Jahit Kunci Ganda',
    subtitle: 'Bukan sekadar tempelan lem—dibuat tahan guncangan di tas maupun kunci harian.',
    points: [
      'Teknik Lipat Kelopak Presisi: Enam kelopak kain Batik dipilih pada titik motif terbaik lalu diserut melingkar dengan benang nilon ekstra kuat.',
      'Inti Mutiara Jahit Silang: Mutiara putih di pusat bunga dijahit tembus mengunci ke dasar kain (bukan hanya lem bakar) sehingga tidak mudah lepas.',
      'Hardware Lobster Clasp Putar 360°: Kait logam warna emas berkilau yang mudah dipasang ke resleting tas, totebag, pouch, hingga gantungan kunci motor.'
    ],
    ctaText: 'Custom Keychain Bunga',
    ctaHref: 'index.html#custom-studio'
  },
  {
    id: 'anat-keychain-strap',
    icon: 'key-round',
    badge: 'Anatomi Everyday Tag & Patchwork',
    title: 'Tegas, Unisex, & Zero-Waste Artisan Cut',
    subtitle: 'Mengubah setiap sentimeter kain berharga menjadi aksesoris berkarakter.',
    points: [
      'Lapisan Interfacing Dalam: Strap kain Songket & Batik diperkuat lapisan pengeras kain di bagian dalam agar bentuk tag tetap tegak dan tidak mudah kusut.',
      'Pola Zero-Waste Dwi-Wastra: Potongan kain sisa pola Scrunchie dikurasi ulang secara estetis menjadi edisi Layered Patchwork yang tiada duanya.',
      'Jahit Tepi Rapi (Edge-Lock): Menjaga tepi benang tenun Songket tetap rapat dan awet dipakai bertahun-tahun.'
    ],
    ctaText: 'Eksplorasi Mode 3D',
    ctaHref: 'index.html#showcase-3d'
  },
  {
    id: 'anat-packaging-qr',
    icon: 'qr-code',
    badge: 'Ekosistem Kemasan & Tag QR Phygital',
    title: 'Harga Satuan Ramah Pelajar, Paket Kado Siap Berikan',
    subtitle: 'Strategi dua lapis kemasan cerdas yang sama-sama menyertakan edukasi budaya.',
    points: [
      'Satuan Hemat (1–3 pcs): Dikemas bersih dalam Plastik OPP tebal + Die-Cut Backing Card ilustrasi Cuppa + Tag QR Budaya agar harga tetap ramah di kantong.',
      'Paket Hadiah (4–5 pcs): Otomatis dikemas dalam Kraft SOS Bag ramah lingkungan + Pita Satin Dusty Rose + Hangtag Bulat QR + Kartu Cerita Wastra.',
      'Jembatan Digital QR: Sekali pindai dari kemasan langsung mengarahkan pembeli ke halaman Ensiklopedia ini sesuai jenis kain produknya!'
    ],
    ctaText: 'Coba Simulasi Scan QR',
    ctaHref: '#simulasi-qr'
  }
];

/**
 * Technical Comparison Matrix: Batik vs Songket in Lokaku Products
 */
export const WASTRA_COMPARISON_ROWS = [
  {
    aspect: 'Teknik Pembuatan Asli',
    batik: 'Rintang warna menggunakan malam (lilin hangat) lewat canting tulis atau cap tembaga.',
    songket: 'Tenun tangan dengan teknik menyungkit benang dasar untuk menyelipkan benang emas/perak.'
  },
  {
    aspect: 'Karakter & Tekstur Kain',
    batik: 'Permukaan halus, rata, ringan, menyerap keringat, dan motif tampak jelas di kedua sisi.',
    songket: 'Bertekstur timbul 3D pada bagian benang emas, berkilau mewah saat terkena cahaya, lebih berstruktur.'
  },
  {
    aspect: 'Kesan Gaya di Produk Lokaku',
    batik: 'Kasual, manis, artsy, cocok untuk gaya ngampus, ngantor, dan hangout harian.',
    songket: 'Anggun, berkelas, standout untuk acara spesial, kondangan modern, maupun hampers hadiah.'
  },
  {
    aspect: 'Perlakuan Jahit Khusus Tim Lokaku',
    batik: 'Dipotong mengikuti sumbu simetri bunga/kawung agar motif tetap utuh saat berkerut.',
    songket: 'Ditambahkan lapisan furing pelindung dalam & pengunci tepi ekstra agar benang emas tidak terurai.'
  },
  {
    aspect: 'Perawatan Utama',
    batik: 'Cuci celup lembut suhu ruang (handwash singkat), jemur di tempat teduh berangin.',
    songket: 'Cukup spot-clean dengan kain lembap halus tanpa disikat/diperas, simpan di tempat kering.'
  }
];
