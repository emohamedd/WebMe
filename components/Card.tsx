/* A Jacquard card. Each column is one character of the text, written as its 8 bits. */
export function Card({ text, cols = 9, className = "" }: { text: string; cols?: number; className?: string }) {
  const n = Math.max(cols, text.length), p = 10, o = ((n - text.length) * p) / 2, w = n * p + 34, h = 8 * p + 12;
  const hole = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0z`;
  let d = `M3 0H${w - 3}L${w} 3V${h - 3}L${w - 3} ${h}H3L0 ${h - 3}V3z`;
  d += hole(9, h / 2, 3.6) + hole(w - 9, h / 2, 3.6);
  [...text].forEach((c, i) => {
    const bits = c.charCodeAt(0).toString(2).padStart(8, "0");
    [...bits].forEach((b, j) => { if (b === "1") d += hole(22 + o + i * p, 11 + j * p, 3.2); });
  });
  return (
    <svg className={`card ${className}`} viewBox={`0 0 ${w} ${h}`} aria-hidden="true" focusable="false">
      <path d={d} fillRule="evenodd" fill="currentColor" />
    </svg>
  );
}
