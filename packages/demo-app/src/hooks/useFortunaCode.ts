const GLYPHS = ['◈', '⬡', '△', '◇', '◎', '◉', '⬢', '⟁'];

export const generateFortunaCode = (): string => {
  const glyph = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const code = Array.from({ length: 6 }, () =>
    chars[Math.floor(Math.random() * chars.length)]
  ).join('');
  return `${glyph}${code.slice(0, 3)}-${code.slice(3)}`;
};
