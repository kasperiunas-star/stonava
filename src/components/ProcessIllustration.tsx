/**
 * "Kaip dirbame" artwork — STONAVA architecture assets v1.7 (`design/architecture-v1.7/`):
 * four stages of one conceptual house (floor plan → foundations → structural frame → completed house),
 * transparent vector, used as-is (not redrawn). Purely decorative: empty alt, hidden from assistive tech.
 */
export function ProcessIllustration() {
  return (
    <img
      className="process-art"
      src="/stonava/process/construction-sequence.svg"
      width={1306}
      height={250}
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      draggable={false}
    />
  );
}
