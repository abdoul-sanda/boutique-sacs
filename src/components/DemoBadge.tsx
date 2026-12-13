import { formaterPrixDemo } from "../data/products";

export function PrixDemo({ prixDemo }: { prixDemo: number }) {
  return (
    <p className="price-demo">
      <span>{formaterPrixDemo(prixDemo)}</span>
    </p>
  );
}
