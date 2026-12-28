import type { Solution } from "@/data/solutions";

/** Line diagrams drawn for pale surfaces. */
const C = "#165d31";
const V = "#4f9a6b";
const PALE = "#a9cdb6";

function Network() {
  const n = [[40, 60], [140, 30], [230, 90], [90, 150], [200, 190], [290, 140], [60, 230]];
  const e = [[0, 1], [1, 2], [0, 3], [3, 4], [2, 5], [3, 6], [1, 4], [4, 5]];
  return (
    <>
      {e.map(([a, b], i) => (
        <line key={i} x1={n[a][0]} y1={n[a][1]} x2={n[b][0]} y2={n[b][1]} stroke={C} strokeOpacity=".5" className={i % 2 ? "dash" : undefined} />
      ))}
      {n.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 7 : 4} fill={i % 3 === 0 ? C : PALE} />
      ))}
    </>
  );
}

function Neural() {
  const layers = [
    { x: 40, ys: [60, 105, 150, 195] },
    { x: 160, ys: [40, 85, 130, 175, 220] },
    { x: 280, ys: [80, 130, 180] },
  ];
  return (
    <>
      {layers.slice(1).map((l, k) =>
        layers[k].ys.map((y0) =>
          l.ys.map((y1) => (
            <line key={`${k}-${y0}-${y1}`} x1={layers[k].x} y1={y0} x2={l.x} y2={y1} stroke={k ? C : V} strokeOpacity=".3" />
          ))
        )
      )}
      {layers.map((l) => l.ys.map((y) => <circle key={`${l.x}-${y}`} cx={l.x} cy={y} r="5" fill={l.x === 160 ? C : PALE} />))}
    </>
  );
}

function Infrastructure() {
  return (
    <>
      {[36, 92, 148, 204].map((y, i) => (
        <g key={y}>
          <path d={`M46 ${y} H262 L274 ${y + 12} V${y + 36} H58 L46 ${y + 24} Z`} fill="#fff" stroke={C} strokeOpacity=".55" />
          <circle cx="70" cy={y + 18} r="4" fill={i % 2 ? V : C} />
          <path d={`M90 ${y + 18} H190`} stroke={PALE} strokeWidth="3" />
          {i < 3 && <path d={`M160 ${y + 36} V${y + 56}`} stroke={C} className="dash" />}
        </g>
      ))}
    </>
  );
}

function Security() {
  return (
    <>
      {[115, 85, 55].map((r) => (
        <circle key={r} cx="160" cy="130" r={r} fill="none" stroke={C} strokeOpacity=".35" />
      ))}
      <circle cx="160" cy="130" r="100" fill="none" stroke={V} className="dash" />
      <path d="M160 92 L192 106 V138 C192 158 178 174 160 182 C142 174 128 158 128 138 V106 Z" fill="#fff" stroke={C} strokeWidth="2" />
      <path d="M147 135 L157 145 L175 124" fill="none" stroke={C} strokeWidth="3" />
    </>
  );
}

function Strategy() {
  const p = [[40, 210], [100, 150], [160, 170], [220, 100], [284, 48]];
  return (
    <>
      {[60, 110, 160, 210].map((y) => (
        <line key={y} x1="30" y1={y} x2="300" y2={y} stroke={PALE} strokeOpacity=".5" />
      ))}
      <path d={p.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ")} fill="none" stroke={C} strokeWidth="2.5" />
      {p.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === 4 ? 8 : 5} fill={i === 4 ? C : PALE} />
      ))}
    </>
  );
}

const map: Record<Solution["visual"], () => React.ReactElement> = {
  network: Network,
  neural: Neural,
  infrastructure: Infrastructure,
  security: Security,
  strategy: Strategy,
};

export default function SolutionDiagram({ type }: { type: Solution["visual"] }) {
  const Diagram = map[type];
  return (
    <svg viewBox="0 0 320 260" className="h-full w-full" aria-hidden="true">
      <Diagram />
    </svg>
  );
}
