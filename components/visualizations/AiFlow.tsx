const rows = [
  ["Customer question", "AI chatbot", "Answer or hand-over"],
  ["Phone call", "Voice agent", "Reply or follow-up"],
  ["Business data", "Machine learning", "Forecast or category"],
  ["Image or video", "Computer vision", "Detection or flag"],
];

/** Input, method, result: one line for each of the four AI services. */
export default function AiFlow() {
  return (
    <ul className="space-y-2" aria-label="How each AI service turns an input into a result">
      {rows.map(([input, method, result]) => (
        <li key={method} className="ai-row">
          <span>{input}</span>
          <span aria-hidden="true">→</span>
          <strong>{method}</strong>
          <span aria-hidden="true">→</span>
          <span>{result}</span>
        </li>
      ))}
    </ul>
  );
}
