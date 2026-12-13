import { useEffect, useRef, useState } from "react";

/**
 * Révélation au scroll : retourne une ref à poser sur l'élément observé et un
 * booléen `visible` passé à true dès qu'il entre dans le viewport.
 *
 * Si l'utilisateur préfère un mouvement réduit (prefers-reduced-motion) ou si
 * IntersectionObserver n'est pas disponible, l'élément est visible d'emblée :
 * aucun mouvement n'est joué.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    const element = ref.current;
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
      { threshold: 0.15, rootMargin: "0px 0px -5% 0px" },
    );

    observateur.observe(element);
    return () => observateur.disconnect();
  }, []);

  return { ref, visible };
}
