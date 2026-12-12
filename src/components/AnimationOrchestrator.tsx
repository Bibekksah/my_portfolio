"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function AnimationOrchestrator() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const hero = document.querySelector(".hero");
      if (hero && hero.getBoundingClientRect().top >= -1) {
        gsap.timeline({ defaults: { ease: "power3.out" } })
          .from(".hero-rule", { scaleX: 0.35, transformOrigin: "left center", duration: 0.55 })
          .from(".hero-monogram", { scale: 0.92, duration: 0.4 }, "<");
      }

      const isBelowFold = (element: HTMLElement) =>
        element.getBoundingClientRect().top >= window.innerHeight;

      gsap.utils.toArray<HTMLElement>(".section-heading")
        .filter(isBelowFold)
        .forEach((element) => {
          gsap.from(element, {
            clipPath: "inset(0 0 100% 0)",
            duration: 0.9,
            ease: "power3.inOut",
            scrollTrigger: { trigger: element, start: "top 90%", once: true },
          });
        });

      gsap.utils.toArray<HTMLElement>("[data-reveal]:not(.section-heading)")
        .filter((element) => !element.closest(".hero") && isBelowFold(element))
        .forEach((element) => {
          gsap.from(element, {
            opacity: 0,
            y: 14,
            duration: 0.78,
            ease: "power2.out",
<<<<<<< HEAD
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
          },
        );
      });

<<<<<<< HEAD
<<<<<<< HEAD
=======
      gsap.utils.toArray<HTMLElement>(".about-portrait-frame").forEach((element) => {
        gsap.fromTo(
          element,
          { clipPath: "inset(100% 0 0 0)" },
          {
            clipPath: "inset(0% 0 0 0)",
            duration: 1.35,
            delay: 0.12,
            ease: "power3.inOut",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
          },
        );
        });
>>>>>>> 24b6454d (this is for testing portfolio)
=======
>>>>>>> 7fd6dc2b (This is my portfolio)
=======
            scrollTrigger: { trigger: element, start: "top 92%", once: true },
          });
        });
>>>>>>> a4238c80 (updating SEO performance)
    }, document.body);

    const desktop = window.matchMedia("(min-width: 768px)");
    let stopLenis: (() => void) | undefined;
    let disposed = false;

    const updateLenis = async () => {
      stopLenis?.();
      stopLenis = undefined;
      if (!desktop.matches) return;

      const { default: Lenis } = await import("lenis");
      if (disposed || !desktop.matches || stopLenis) return;

      const lenis = new Lenis({ autoRaf: false, smoothWheel: true, anchors: true });
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);

      stopLenis = () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    };

    const startLenis = () => {
      void updateLenis().catch(() => {
        // Native scrolling continues if the optional Lenis chunk fails to load.
      });
    };
    desktop.addEventListener("change", startLenis);
    startLenis();

    return () => {
      disposed = true;
      desktop.removeEventListener("change", startLenis);
      stopLenis?.();
      context.revert();
    };
  }, []);

  return null;
}
