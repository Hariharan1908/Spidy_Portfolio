export default function WebBg({ opacity = 0.06, corner = 'top-right', size = 500 }) {
  const isRight = corner.includes('right');
  const isBottom = corner.includes('bottom');
  const cx = size / 2, cy = size / 2;
  const rings = [60, 120, 180, 240, 300, 360, 420];
  const spokes = 12;

  const spokeLines = Array.from({ length: spokes }, (_, i) => {
    const angle = (i / spokes) * Math.PI * 2;
    return `M ${cx} ${cy} L ${cx + Math.cos(angle) * rings[rings.length - 1]} ${cy + Math.sin(angle) * rings[rings.length - 1]}`;
  });

  const ringPaths = rings.map(r => {
    const pts = Array.from({ length: spokes }, (_, i) => {
      const a = (i / spokes) * Math.PI * 2;
      return `${i === 0 ? 'M' : 'L'} ${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r}`;
    });
    return pts.join(' ') + ' Z';
  });

  return (
    <svg
      width={size} height={size}
      style={{
        position: 'absolute',
        [isBottom ? 'bottom' : 'top']: -size * 0.25,
        [isRight ? 'right' : 'left']: -size * 0.25,
        opacity,
        pointerEvents: 'none',
      }}
      viewBox={`0 0 ${size} ${size}`}
    >
      {spokeLines.map((d, i) => <path key={i} d={d} stroke="#E62429" strokeWidth="0.8" fill="none" />)}
      {ringPaths.map((d, i) => <path key={i} d={d} stroke="#E62429" strokeWidth="0.6" fill="none" />)}
    </svg>
  );
}
