import {continueRender, delayRender, staticFile} from 'remotion';

// Fonts are bundled in public/fonts (variable woff2), so rendering never depends on Google Fonts.
const loadLocal = (family: string, file: string, weight: string) => {
  if (typeof document === 'undefined') return;
  const h = delayRender(`font ${family}`);
  const face = new FontFace(family, `url(${staticFile(file)}) format('woff2')`, {weight});
  face
    .load()
    .then((f) => {
      (document.fonts as any).add(f);
      continueRender(h);
    })
    .catch(() => continueRender(h));
};
loadLocal('InterLocal', 'fonts/inter.woff2', '100 900');
loadLocal('JBMonoLocal', 'fonts/jbmono.woff2', '100 800');

export const F = {
  sans: 'InterLocal, Inter, system-ui, sans-serif',
  mono: 'JBMonoLocal, "JetBrains Mono", monospace',
};

// z-one.dev: magenta on near-black, with light "paper" scenes in between
export const C = {
  mag: '#E23FD0',
  magHi: '#FF6BEA',
  magDeep: '#A8189A',
  magSoft: '#F9D9F4',
  magTint: 'rgba(226,63,208,0.16)',
  red: '#E5283C',
  green: '#2FBF71',
  amber: '#F5A524',
};

export type Pal = {
  dk: boolean;
  bg: string;
  grid: string;
  card: string;
  card2: string;
  border: string;
  ink: string;
  ink2: string;
  muted: string;
  faint: string;
  chip: string;
  shadow: string;
};

export const DARK: Pal = {
  dk: true,
  bg: '#0C0A0D',
  grid: 'rgba(255,255,255,0.035)',
  card: '#18141A',
  card2: '#211C24',
  border: 'rgba(255,255,255,0.09)',
  ink: '#F6F1F7',
  ink2: '#D6CFD9',
  muted: '#8D8491',
  faint: '#544D57',
  chip: '#2A2430',
  shadow: '0 2px 4px rgba(0,0,0,0.4), 0 20px 60px rgba(0,0,0,0.55), 0 0 80px rgba(226,63,208,0.10)',
};

export const LIGHT: Pal = {
  dk: false,
  bg: '#F3F2F3',
  grid: 'rgba(20,10,20,0.045)',
  card: '#FFFFFF',
  card2: '#F7F5F7',
  border: 'rgba(20,10,20,0.08)',
  ink: '#18121A',
  ink2: '#3E3640',
  muted: '#8F8792',
  faint: '#C9C3CB',
  chip: '#F1EDF1',
  shadow: '0 1px 2px rgba(20,10,20,0.05), 0 14px 40px rgba(60,20,60,0.10), 0 40px 100px rgba(60,20,60,0.12)',
};

export const pal = (dk: boolean) => (dk ? DARK : LIGHT);

export const W = 1080;
export const H = 1920;
