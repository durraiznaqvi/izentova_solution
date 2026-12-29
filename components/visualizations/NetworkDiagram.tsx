/** Line diagram of linked sites, shown where 3D cannot run. */
const C = "#165d31";
const PALE = "#a9cdb6";

export default function NetworkDiagram() {
  const n = [[40, 60], [140, 30], [230, 90], [90, 150], [200, 190], [290, 140], [60, 230]];
  const e = [[0, 1], [1, 2], [0, 3], [3, 4], [2, 5], [3, 6], [1, 4], [4, 5]];
  return (
    <svg viewBox="0 0 320 260" aria-hidden="true" className="h-full w-full">
      {e.map(([a, b], i) => (
        <line key={i} x1={n[a][0]} y1={n[a][1]} x2={n[b][0]} y2={n[b][1]} stroke={C} strokeOpacity=".5" className={i % 2 ? "dash" : undefined} />
      ))}
      {n.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 7 : 4} fill={i % 3 === 0 ? C : PALE} />
      ))}
    </svg>
  );
}
