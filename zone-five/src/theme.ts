import {continueRender, delayRender, staticFile} from 'remotion';
import faces from './fonts.json';

// Geist + Geist Mono, as on z-one.dev (bundled locally, latin + latin-ext)
if (typeof document !== 'undefined') {
  const h = delayRender('fonts');
  Promise.all(
    (faces as {family: string; style: string; weight: string; file: string; range: string}[]).map((f) =>
      new FontFace(f.family, `url(${staticFile(f.file)}) format('woff2')`, {style: f.style, weight: f.weight, unicodeRange: f.range})
        .load()
        .then((ff) => (document.fonts as any).add(ff))
        .catch(() => null)
    )
  ).then(() => continueRender(h));
}

export const F = {
  sans: 'Geist, Inter, system-ui, sans-serif',
  mono: '"Geist Mono", ui-monospace, monospace',
};

// z-one.dev palette: near-black, quiet greys, pink only as an accent
export const C = {
  mag: '#FF4FA3',
  magHi: '#FF7BBC',
  magDeep: '#C2306F',
  magSoft: 'rgba(255,79,163,0.14)',
  magTint: 'rgba(255,79,163,0.10)',
  red: '#E5484D',
  green: '#3FBF86',
  amber: '#D9A03A',
  blue: '#5C98E6',
};

export type Pal = {dk: boolean; bg: string; grid: string; card: string; card2: string; border: string; ink: string; ink2: string; muted: string; faint: string; chip: string; shadow: string};

export const DARK: Pal = {
  dk: true,
  bg: '#0B0C0D',
  grid: 'rgba(255,255,255,0.035)',
  card: '#111315',
  card2: '#16181A',
  border: 'rgba(255,255,255,0.08)',
  ink: '#EDEDEB',
  ink2: '#C9CACB',
  muted: '#7D8186',
  faint: '#3A3D41',
  chip: '#1C1F22',
  shadow: '0 2px 6px rgba(0,0,0,0.4), 0 30px 80px rgba(0,0,0,0.6)',
};
export const LIGHT: Pal = DARK;
export const pal = (_dk: boolean) => DARK;
export const W = 1080;
export const H = 1920;
