/** Titre sur deux lignes, en Anton : haut, étroit, plein. */
export function Title({ first, second, className = "" }: { first: string; second: string; className?: string }) {
  return (
    <h2 className={`pb-display pb-title ${className}`}>
      <span className="block">{first}</span>{" "}
      <span className="block">{second}</span>
    </h2>
  );
}
