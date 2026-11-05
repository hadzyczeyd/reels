import {continueRender, delayRender, staticFile} from 'remotion';
import faces from './fonts.json';

// Fonts are bundled in public/fonts (one file per unicode subset, so č ć ž š đ and Arabic all work).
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
  serif: '"EB Garamond", Georgia, serif',
  sans: 'Montserrat, system-ui, sans-serif',
  ar: '"Amiri Quran", serif',
};

// kuran-rijecporijec.com palette: cream paper, gold, ink
export const C = {
  bg: '#F6F4EF',
  paper: '#FFFDF8',
  ink: '#262420',
  muted: '#6F6A5F',
  gold: '#B8912E',
  goldDeep: '#8E6C1C',
  goldSoft: '#EFE5CC',
  line: 'rgba(184,145,46,0.35)',
  shadow: '0 2px 6px rgba(80,60,20,0.06), 0 20px 50px rgba(80,60,20,0.12)',
};

// grammar colours, exactly as in the app's legend
export const G = {
  glagol: '#2E7D46',
  imenica: '#3B78B0',
  vlastita: '#1F7A8C',
  pridjev: '#7B4FA6',
  clan: '#8A7F6E',
  zamjenica: '#56708A',
  prijedlog: '#B5502F',
  veznik: '#3D4F9E',
  negacija: '#C33A2E',
  upitna: '#C85374',
  uslovna: '#C97A1F',
  namjera: '#9C8526',
  pokazna: '#A67C3D',
  dozivna: '#5B7F2E',
  ostale: '#A64B85',
};
