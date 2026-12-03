import { useEffect } from "react";

// Inactivity does not stop motion; visibility and the visitor's preferences do.
export function useAmbientMotion(paused: boolean) {
  useEffect(() => {
    const root = document.documentElement;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    function sync() {
      const running = !paused && !document.hidden && !reducedMotion.matches;
      root.dataset.ambientMotion = running ? "running" : "paused";
    }

    document.addEventListener("visibilitychange", sync);
    reducedMotion.addEventListener("change", sync);
    sync();
    return () => {
      document.removeEventListener("visibilitychange", sync);
      reducedMotion.removeEventListener("change", sync);
      delete root.dataset.ambientMotion;
    };
  }, [paused]);
}
