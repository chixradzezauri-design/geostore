import { normalizeStorefrontVisualDesign } from './storefrontVisualDesign.js';

// Approved CHROMA palette. Lime is a surface/accent decoration, never
// light-colored body text on white. Keep the old theme's defaults untouched.
export const CHROMA_COLORS = Object.freeze({
  indigo: '#242D74', canvas: '#F7F6F2', lime: '#D9ED93',
  ink: '#191B25', lavender: '#E7E8F5', white: '#FFFFFF',
  muted: '#55586C', line: '#D8DAE5'
});
const c = CHROMA_COLORS;
export const CHROMA_THEME = Object.freeze({
  canvas: c.canvas, surface: c.white, surfaceSoft: c.lavender,
  ink: c.ink, muted: c.muted, line: c.line, accent: c.indigo,
  accentDark: c.indigo, buttonBackground: c.indigo, buttonText: c.white,
  heroText: c.ink
});
export const CHROMA_TYPOGRAPHY = Object.freeze({
  fontFamily: 'manrope', headingFontFamily: 'manrope', baseFontSize: 14, headingScale: 1
});
export const CHROMA_LAYOUT = Object.freeze({
  contentWidth: 1440, sectionGap: 24, heroHeight: 420, categoryCardHeight: 148,
  categoryColumns: 5, productColumns: 5, heroContentWidth: 48, bannerHeight: 220,
  productImageRatio: 1, cardRadius: 12, buttonRadius: 8
});
const VIEWPORT_LAYOUT = Object.freeze({
  tablet: Object.freeze({ sectionGap: 20, heroHeight: 380, categoryCardHeight: 130,
    categoryColumns: 4, productColumns: 3, heroContentWidth: 52 }),
  mobile: Object.freeze({ sectionGap: 16, heroHeight: 320, categoryCardHeight: 110,
    categoryColumns: 2, productColumns: 2, heroContentWidth: 65, productImageRatio: 1 })
});

// A strict opt-in scope; unknown or string flags cannot activate the theme.
export function chromaStorefrontScope(design, activeTab = 'store') {
  return activeTab !== 'admin' && design?.ultra3d2026 !== true && design?.chroma2026 === true ? 'chroma' : undefined;
}

// Pure draft transformer, used by the owner-only template editor. Retain the
// existing Signature compatibility flag,
// content, section order, images, custom sections and granular overrides.
export function buildChromaDraft(raw) {
  const design = normalizeStorefrontVisualDesign(raw);
  const responsive = Object.fromEntries(['tablet', 'mobile'].map(viewport => [
    viewport, {
      ...design.responsive[viewport],
      theme: {}, typography: {}, layout: { ...VIEWPORT_LAYOUT[viewport] }
    }
  ]));
  return normalizeStorefrontVisualDesign({
    ...design, ultra3d2026: false, luxury3d2026: false, chroma2026: true, theme: { ...CHROMA_THEME }, typography: { ...CHROMA_TYPOGRAPHY },
    layout: { ...CHROMA_LAYOUT }, responsive
  });
}
