/** Titre en deux voix, reprises du site d'origine : contour fin, puis écriture manuscrite. */
export function Title({ outline, hand, className = "" }: { outline: string; hand: string; className?: string }) {
  return (
    <h2 className={`pb-title ${className}`}>
      <span className="pb-outline block">{outline.toUpperCase()}</span>{" "}
      <span className="pb-hand block">{hand}</span>
    </h2>
  );
}
