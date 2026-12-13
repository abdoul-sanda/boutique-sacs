import { useEffect, useState } from "react";

/**
 * Révélation au scroll : retourne une ref à poser sur l'élément observé et un
 * booléen `visible` passé à true dès qu'il entre dans le viewport.
 *
 * La ref est un callback : l'observateur est branché quand l'élément monte
 * réellement dans le DOM, y compris s'il apparaît après le premier rendu
 * (état vide du panier, contenu conditionnel).
 *
 * Si l'utilisateur préfère un mouvement réduit (prefers-reduced-motion) ou si
 * IntersectionObserver n'est pas disponible, l'élément est visible d'emblée :
 * aucun mouvement n'est joué.
 */
export function useReveal<T extends HTMLElement>() {
  const [element, setElement] = useState<T | null>(null);
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    if (!element) {
      return;
    }

    const mouvementReduit = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (mouvementReduit || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observateur = new IntersectionObserver(
      (entrees) => {
        for (const entree of entrees) {
          if (entree.isIntersecting) {
            setVisible(true);
            observateur.disconnect();
          }
        }
      },
      { threshold: 0, rootMargin: "0px 0px -5% 0px" },
    );

    observateur.observe(element);
    return () => observateur.disconnect();
  }, [element]);

  return { ref: setElement, visible };
}
