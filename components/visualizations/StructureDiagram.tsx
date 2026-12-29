/** A building in section, showing where each construction and technical service sits. */
const G = "#165d31";
const D = "#104523";
const P = "#a9cdb6";

const marks = [
  ["1", 150, 96], ["2", 250, 160], ["3", 200, 262], ["4", 98, 160], ["5", 250, 96], ["6", 340, 226],
] as const;
const legend = ["Electrical works", "Plumbing works", "Civil works", "Building finishing", "Technical installation", "Site technical support"];

export default function StructureDiagram() {
  return (
    <figure className="art rounded-[24px] p-5 sm:p-8">
      <svg viewBox="0 0 380 290" role="img" aria-label="Section through a building with the six services numbered" className="h-auto w-full">
        <path d="M45 62 180 18 315 62" fill="none" stroke={D} strokeWidth="6" strokeLinejoin="round" />
        <rect x="62" y="62" width="236" height="178" fill="#fff" stroke={D} strokeWidth="3" />
        <path d="M62 128H298M62 192H298M180 62V240" stroke={D} strokeWidth="3" />
        <path d="M76 76H166V110M166 76H180" fill="none" stroke={G} strokeWidth="2" className="dash" />
        <path d="M282 128V232H214V210" fill="none" stroke={G} strokeWidth="4" />
        <path d="M74 140h40v40H74zM88 140v40M102 140v40" fill="none" stroke={P} strokeWidth="2" />
        <rect x="200" y="76" width="34" height="24" rx="3" fill={P} />
        <path d="M30 240H350M45 240v26h270v-26" fill="none" stroke={D} strokeWidth="3" />
        <path d="M70 266l14-26M120 266l14-26M170 266l14-26M230 266l14-26M280 266l14-26" stroke={P} strokeWidth="2" />
        <path d="M326 240V150M354 240V150M326 180h28M326 210h28M320 150h40" stroke={G} strokeWidth="3" />
        {marks.map(([n, x, y]) => (
          <g key={n}>
            <circle cx={x} cy={y} r="13" fill={G} />
            <text x={x} y={y + 4.5} textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">{n}</text>
          </g>
        ))}
      </svg>
      <figcaption>
        <ol className="mt-5 grid gap-x-6 gap-y-2 text-[13.5px] font-semibold sm:grid-cols-2">
          {legend.map((l, i) => (
            <li key={l}><span className="mr-2 text-[var(--green)]">{i + 1}</span>{l}</li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
