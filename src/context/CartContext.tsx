import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import type { ReactNode } from "react";
import { products } from "../data/products";

export type CartItem = {
  productId: string;
  quantite: number;
};

export type CartContextValue = {
  items: CartItem[];
  ajouter: (id: string) => void;
  retirer: (id: string) => void;
  vider: () => void;
  totalDemo: number;
};

const CartContext = createContext<CartContextValue | null>(null);

function produitExiste(id: string): boolean {
  return products.some((produit) => produit.id === id);
}

function prixDe(id: string): number {
  const produit = products.find((item) => item.id === id);
  return produit ? produit.prixDemo : 0;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const ajouter = useCallback((id: string) => {
    if (!produitExiste(id)) {
      return;
    }
    setItems((courants) => {
      const existant = courants.find((item) => item.productId === id);
      if (!existant) {
        return [...courants, { productId: id, quantite: 1 }];
      }
      return courants.map((item) =>
        item.productId === id
          ? { ...item, quantite: item.quantite + 1 }
          : item,
      );
    });
  }, []);

  const retirer = useCallback((id: string) => {
    if (!produitExiste(id)) {
      return;
    }
    setItems((courants) =>
      courants
        .map((item) =>
          item.productId === id
            ? { ...item, quantite: item.quantite - 1 }
            : item,
        )
        .filter((item) => item.quantite > 0),
    );
  }, []);

  const vider = useCallback(() => {
    setItems([]);
  }, []);

  const totalDemo = useMemo(
    () =>
      items.reduce(
        (total, item) => total + prixDe(item.productId) * item.quantite,
        0,
      ),
    [items],
  );

  const valeur = useMemo<CartContextValue>(
    () => ({ items, ajouter, retirer, vider, totalDemo }),
    [items, ajouter, retirer, vider, totalDemo],
  );

  return <CartContext.Provider value={valeur}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const contexte = useContext(CartContext);
  if (!contexte) {
    throw new Error("useCart doit être utilisé dans un CartProvider.");
  }
  return contexte;
}
