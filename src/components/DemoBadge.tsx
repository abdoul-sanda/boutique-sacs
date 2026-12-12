import { formaterPrixDemo } from "../data/products";

export function DemoBadge() {
  return <span className="badge-demo">Démo</span>;
}

export function PrixDemo({ prixDemo }: { prixDemo: number }) {
  return (
    <p className="price-demo">
      <DemoBadge />
      <span>{formaterPrixDemo(prixDemo)}</span>
      <span>Prix démo indicatif</span>
    </p>
  );
}
