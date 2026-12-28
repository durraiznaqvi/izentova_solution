/**
 * Layered isometric system: the five stages from infrastructure to
 * intelligence. Pure SVG, so it is sharp at any size and costs no JS.
 */
const layers = ["Connect", "Modernize", "Secure", "Automate", "Intelligence"];

const CX = 214;
const W = 172;
const H = 86;
const T = 16;

export default function HeroSystem() {
  return (
    <svg
      viewBox="0 0 640 540"
      role="img"
      aria-label="Five connected technology layers: connect, modernize, secure, automate and intelligence"
      className="h-auto w-full"
    >
      <defs>
        <radialGradient id="shadow">
          <stop offset="0" stopColor="#104523" stopOpacity=".18" />
          <stop offset="1" stopColor="#104523" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx={CX} cy="500" rx="220" ry="38" fill="url(#shadow)" />

      {layers.map((name, i) => {
        const cy = 408 - i * 60;
        const top = i === layers.length - 1;
        return (
          <g key={name}>
            <path d={`M${CX - W} ${cy} L${CX} ${cy + H} V${cy + H + T} L${CX - W} ${cy + T} Z`} fill={top ? "#165d31" : "#cfe2d5"} />
            <path d={`M${CX + W} ${cy} L${CX} ${cy + H} V${cy + H + T} L${CX + W} ${cy + T} Z`} fill={top ? "#104523" : "#b5d1be"} />
            <path d={`M${CX} ${cy - H} L${CX + W} ${cy} L${CX} ${cy + H} L${CX - W} ${cy} Z`} fill={top ? "#eaf3ed" : "#ffffff"} stroke={top ? "#165d31" : "#a9cdb6"} strokeWidth="1.2" />
            <g transform={`matrix(${W / 2} ${H / 2} ${-W / 2} ${H / 2} ${CX} ${cy})`} fill="none" stroke="#165d31" strokeOpacity={top ? 0.45 : 0.2}>
              <path d="M-.72 -.72H.72V.72H-.72Z" vectorEffect="non-scaling-stroke" />
              <path d="M-.72 0H.72M0 -.72V.72" vectorEffect="non-scaling-stroke" />
            </g>

            <path d={`M${CX + W + 6} ${cy + 8} H430`} stroke="#165d31" strokeWidth="1.2" className="dash" />
            <circle cx="434" cy={cy + 8} r="4" fill="#165d31" />
            <text x="448" y={cy + 3} fill="#165d31" fontSize="13" fontWeight="700" className="max-sm:hidden">
              {String(i + 1).padStart(2, "0")}
            </text>
            <text x="448" y={cy + 24} fill="#171b18" fontWeight="700" className="text-[19px] max-sm:text-[28px]" style={{ fontFamily: "var(--f-head)" }}>
              {name}
            </text>
          </g>
        );
      })}

      {/* brand mark hovering above the top layer */}
      <g className="float">
        <rect x={CX - 70} y="42" width="140" height="122" rx="20" fill="#fff" stroke="#dce8df" />
        <image href="/brand/mark-green.png" x={CX - 54} y="55" width="108" height="96" />
      </g>

      {/* data moving up the stack */}
      <g className="motion-only">
        {[CX - W, CX, CX + W].map((x, i) => {
          const from = i === 1 ? 494 : 408;
          return (
            <circle key={x} r="4.5" cx={x} cy={from} fill="#165d31" opacity="0">
              <animate attributeName="cy" values={`${from};${from - 240}`} dur="3.2s" begin={`${i * 1.1}s`} repeatCount="indefinite" />
              <animate attributeName="opacity" values="0;1;1;0" dur="3.2s" begin={`${i * 1.1}s`} repeatCount="indefinite" />
            </circle>
          );
        })}
      </g>
    </svg>
  );
}
