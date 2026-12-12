"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { Fragment, useEffect, useState } from "react";

const AnimationOrchestrator = dynamic(
  () => import("./AnimationOrchestrator").then((module) => module.AnimationOrchestrator),
  { ssr: false },
);
const ParticleBackground = dynamic(
  () => import("./ParticleBackground").then((module) => module.ParticleBackground),
  { ssr: false },
);

export function DeferredEffects() {
  const pathname = usePathname();
  const [ready, setReady] = useState(false);
  const [allowMotion, setAllowMotion] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const updateMotion = () => setAllowMotion(motion.matches);
    let idle = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const schedule = () => {
      if ("requestIdleCallback" in window) {
        idle = window.requestIdleCallback(() => setReady(true), { timeout: 1000 });
      } else {
        timer = globalThis.setTimeout(() => setReady(true), 250);
      }
    };

    updateMotion();
    motion.addEventListener("change", updateMotion);
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      motion.removeEventListener("change", updateMotion);
      window.removeEventListener("load", schedule);
      if (idle) window.cancelIdleCallback(idle);
      globalThis.clearTimeout(timer);
    };
  }, []);

  if (!ready) return null;

  return (
    <Fragment key={pathname}>
      <ParticleBackground />
      {allowMotion && <AnimationOrchestrator />}
    </Fragment>
  );
}
