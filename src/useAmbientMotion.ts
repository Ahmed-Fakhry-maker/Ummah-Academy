import { useEffect } from "react";

const IDLE_DELAY = 60_000;

// One activity timer for all ornaments; CSS preserves their position while paused.
export function useAmbientMotion(paused: boolean) {
  useEffect(() => {
    const root = document.documentElement;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setTimeout> | undefined;
    let lastActivity = Date.now();

    function sync() {
      clearTimeout(timer);
      const idle = Date.now() - lastActivity >= IDLE_DELAY;
      const running = !paused && !idle && !document.hidden && !reducedMotion.matches;
      root.dataset.ambientMotion = running ? "running" : "paused";
      if (running) timer = setTimeout(sync, IDLE_DELAY - (Date.now() - lastActivity));
    }

    function activity() {
      // Throttle pointer/scroll events without allocating a new timer for each one.
      if (Date.now() - lastActivity < 1000) return;
      lastActivity = Date.now();
      sync();
    }

    function visibility() {
      if (!document.hidden) lastActivity = Date.now();
      sync();
    }

    const events = ["pointermove", "pointerdown", "keydown", "scroll", "touchstart"] as const;
    events.forEach((event) => window.addEventListener(event, activity, { passive: true }));
    document.addEventListener("visibilitychange", visibility);
    reducedMotion.addEventListener("change", sync);
    sync();
    return () => {
      clearTimeout(timer);
      events.forEach((event) => window.removeEventListener(event, activity));
      document.removeEventListener("visibilitychange", visibility);
      reducedMotion.removeEventListener("change", sync);
      delete root.dataset.ambientMotion;
    };
  }, [paused]);
}
