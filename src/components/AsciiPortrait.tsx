"use client";

import { useEffect, useRef } from "react";
import type { animateAsciiPortrait, PortraitPointer } from "./animate-ascii-portrait";

const imagePath = "/images/bibek-kumar-sah";
const portraitSizes = "(max-width: 480px) 132px, (max-width: 760px) 145px, (max-width: 900px) 39vw, 430px";

export function AsciiPortrait({ alt }: { alt: string }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const image = imageRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !image || !canvas) return;

    const frame = wrapper.closest<HTMLElement>(".portrait-frame") ?? wrapper;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let effect: ReturnType<typeof animateAsciiPortrait>;
    let pointer: PortraitPointer | undefined;
    let loading = false;
    let unavailable = false;
    let disposed = false;

    const start = async () => {
      if (!motion.matches || effect || loading || unavailable || (!pointer && window.scrollY === 0)) return;
      loading = true;

      try {
        const { animateAsciiPortrait } = await import("./animate-ascii-portrait");
        if (!disposed && motion.matches && (pointer || window.scrollY > 0)) {
          effect = animateAsciiPortrait(wrapper, image, canvas);
          effect?.setPointer(pointer);
          unavailable = !effect;
        }
      } catch {
        unavailable = true;
      } finally {
        loading = false;
      }
    };

    const onScroll = () => { void start(); };
    const onPointer = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pointer = { x: event.clientX, y: event.clientY };
      if (effect) effect.setPointer(pointer);
      else void start();
    };
    const clearPointer = () => {
      pointer = undefined;
      effect?.setPointer(undefined);
    };
    const onMotionChange = () => {
      if (motion.matches) void start();
      else {
        effect?.dispose();
        effect = undefined;
      }
    };

    frame.addEventListener("pointerenter", onPointer, { passive: true });
    frame.addEventListener("pointermove", onPointer, { passive: true });
    frame.addEventListener("pointerleave", clearPointer);
    frame.addEventListener("pointercancel", clearPointer);
    window.addEventListener("scroll", onScroll, { passive: true });
    motion.addEventListener("change", onMotionChange);
    void start();

    return () => {
      disposed = true;
      effect?.dispose();
      frame.removeEventListener("pointerenter", onPointer);
      frame.removeEventListener("pointermove", onPointer);
      frame.removeEventListener("pointerleave", clearPointer);
      frame.removeEventListener("pointercancel", clearPointer);
      window.removeEventListener("scroll", onScroll);
      motion.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <div ref={wrapperRef} className="ascii-portrait">
      {/* The portrait has static Worker-friendly WebP variants and native responsive sources. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imageRef}
        className="hero-portrait"
        src={`${imagePath}-480.webp`}
        srcSet={`${imagePath}-240.webp 240w, ${imagePath}-480.webp 480w, ${imagePath}-960.webp 960w`}
        sizes={portraitSizes}
        width={480}
        height={640}
        alt={alt}
        fetchPriority="high"
      />
      <canvas ref={canvasRef} className="ascii-portrait-canvas" aria-hidden="true" />
    </div>
  );
}
