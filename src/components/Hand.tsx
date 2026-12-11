/** A handwritten-style note with a curved dashed arrow pointing down toward the next control. */
export function Hand({ text }: { text: string }) {
  return (
    <span className="hand">
      {text}
      <svg viewBox="0 0 58 34" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
        <path d="M4 4c18 2 34 10 40 24" strokeDasharray="4 5" />
        <path d="M36 24l8 6 3-10" />
      </svg>
    </span>
  );
}
