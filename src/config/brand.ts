import original from '../../docs/design/assets/aph.svg?raw';

// La fuente tiene 216 intervalos por vuelta. SMIL interpola entre las
// muestras de ambos trazados. Conservar los extremos evita saltos al repetir.
export const mark = original.replace(/values="([^"]+)"/g, (attribute: string, value: string) => {
  const frames = value.split(';');
  if (frames.length !== 217) return attribute;
  const compact = frames
    .filter((_, index) => index % 3 === 0)
    .map((frame) => frame.replace(/-?\d+\.\d+/g, (part) => String(Math.round(Number(part) * 10) / 10)));
  return 'values="' + compact.join(';') + '"';
});
