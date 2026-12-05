// Generates public/og.png (the link-preview image for LinkedIn, X, WhatsApp).
// Run: node scripts/make-og.mjs
import sharp from 'sharp';

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#0E1A2B"/>
  <rect x="80" y="80" width="56" height="56" rx="10" fill="#EDF1EF"/>
  <text x="108" y="117" text-anchor="middle" font-family="Consolas, monospace" font-size="22" font-weight="700" fill="#0E1A2B">MH</text>
  <text x="156" y="118" font-family="Segoe UI, sans-serif" font-size="30" font-weight="600" fill="#EDF1EF">Mark Hailes</text>
  <text x="80" y="300" font-family="Segoe UI, sans-serif" font-size="78" font-weight="700" fill="#EDF1EF">Technology is easy.</text>
  <text x="80" y="390" font-family="Segoe UI, sans-serif" font-size="78" font-weight="700" fill="#45B88D">Governance is hard.</text>
  <text x="80" y="520" font-family="Consolas, monospace" font-size="24" fill="#9BABB4" letter-spacing="2">DATA GOVERNANCE  /  DBA RESEARCH  /  RIYADH</text>
  <rect x="80" y="550" width="120" height="4" fill="#E8A23C"/>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile(new URL('../public/og.png', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1'));
console.log('public/og.png written');
