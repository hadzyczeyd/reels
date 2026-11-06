import {continueRender, delayRender, staticFile} from 'remotion';
import faces from './fonts.json';

// Fonts bundled in public/fonts (latin + latin-ext, so č ć ž š đ render correctly).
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

// Akademija Ibn Usejmin: Playfair Display headings, Inter text
export const F = {
  serif: '"Playfair Display", Georgia, serif',
  sans: 'Inter, system-ui, sans-serif',
};

// brand colours from akademijaibnusejmin.ba: deep wine/plum, gold, cream
export const C = {
  night: '#1E070C',
  wine: '#3A1222',
  plum: '#5A2340',
  btn: '#5E2236',
  gold: '#C49A4C',
  goldLight: '#E6CC8A',
  goldDeep: '#9A7833',
  cream: '#FBF0E6',
  paper: '#FFF8F1',
  ink: '#2A2422',
  muted: '#7A6A63',
  creamMuted: 'rgba(251,240,230,0.72)',
  line: 'rgba(196,154,76,0.45)',
  green: '#3E8E5A',
  red: '#B5402F',
  shadow: '0 30px 80px rgba(0,0,0,0.45), 0 8px 24px rgba(0,0,0,0.3)',
};
