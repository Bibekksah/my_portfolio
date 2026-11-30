(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/AnimationOrchestrator.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AnimationOrchestrator",
    ()=>AnimationOrchestrator
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lenis$2f$dist$2f$lenis$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lenis/dist/lenis.mjs [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
function AnimationOrchestrator() {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AnimationOrchestrator.useEffect": ()=>{
            const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            if (reducedMotion) return;
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"]);
            const context = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].context({
                "AnimationOrchestrator.useEffect.context": ()=>{
                    const hero = document.querySelector(".hero");
                    if (hero) {
                        const intro = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline({
                            defaults: {
                                ease: "power3.out"
                            }
                        });
                        intro.fromTo(".hero-monogram", {
                            opacity: 0,
                            y: 8,
                            scale: 0.86
                        }, {
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            duration: 0.55
                        }).fromTo(".hero-rule", {
                            scaleX: 0
                        }, {
                            scaleX: 1,
                            duration: 0.5,
                            transformOrigin: "left center"
                        }, "-=0.26").fromTo(".hero-kicker", {
                            opacity: 0,
                            y: 8
                        }, {
                            opacity: 1,
                            y: 0,
                            duration: 0.48
                        }, "-=0.2").fromTo(".hero-title-line > span", {
                            yPercent: 112
                        }, {
                            yPercent: 0,
                            duration: 0.95,
                            stagger: 0.12,
                            ease: "power3.inOut"
                        }, "-=0.1").fromTo(".hero-intro, .hero-actions, .hero-socials", {
                            opacity: 0,
                            y: 13
                        }, {
                            opacity: 1,
                            y: 0,
                            duration: 0.58,
                            stagger: 0.12
                        }, "-=0.48").fromTo(".hero-portrait-wrap", {
                            clipPath: "inset(100% 0 0 0)"
                        }, {
                            clipPath: "inset(0% 0 0 0)",
                            duration: 1.15,
                            ease: "power3.inOut"
                        }, "-=1.02").fromTo(".scroll-cue", {
                            opacity: 0,
                            y: 8
                        }, {
                            opacity: 1,
                            y: 0,
                            duration: 0.45
                        }, "-=0.3");
                    }
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.toArray(".section-heading").forEach({
                        "AnimationOrchestrator.useEffect.context": (element)=>{
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].fromTo(element, {
                                clipPath: "inset(0 0 100% 0)"
                            }, {
                                clipPath: "inset(0 0 0% 0)",
                                duration: 0.9,
                                ease: "power3.inOut",
                                scrollTrigger: {
                                    trigger: element,
                                    start: "top 86%",
                                    once: true
                                }
                            });
                        }
                    }["AnimationOrchestrator.useEffect.context"]);
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.toArray("[data-reveal]").filter({
                        "AnimationOrchestrator.useEffect.context": (element)=>!element.classList.contains("section-heading") && !element.closest(".hero")
                    }["AnimationOrchestrator.useEffect.context"]).forEach({
                        "AnimationOrchestrator.useEffect.context": (element)=>{
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].fromTo(element, {
                                opacity: 0,
                                y: 14
                            }, {
                                opacity: 1,
                                y: 0,
                                duration: 0.78,
                                ease: "power2.out",
                                scrollTrigger: {
                                    trigger: element,
                                    start: "top 88%",
                                    once: true
                                }
                            });
                        }
                    }["AnimationOrchestrator.useEffect.context"]);
                }
            }["AnimationOrchestrator.useEffect.context"], document.body);
            let lenis;
            let ticker;
            if (window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)").matches) {
                lenis = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lenis$2f$dist$2f$lenis$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]({
                    autoRaf: false,
                    smoothWheel: true,
                    anchors: true
                });
                lenis.on("scroll", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].update);
                ticker = ({
                    "AnimationOrchestrator.useEffect": (time)=>lenis?.raf(time * 1000)
                })["AnimationOrchestrator.useEffect"];
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].ticker.add(ticker);
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].ticker.lagSmoothing(0);
            }
            return ({
                "AnimationOrchestrator.useEffect": ()=>{
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].globalTimeline.resume();
                    if (ticker) __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].ticker.remove(ticker);
                    lenis?.destroy();
                    context.revert();
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].refresh();
                    if (ticker) __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].ticker.lagSmoothing(500, 33);
                }
            })["AnimationOrchestrator.useEffect"];
        }
    }["AnimationOrchestrator.useEffect"], []);
    return null;
}
_s(AnimationOrchestrator, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = AnimationOrchestrator;
var _c;
__turbopack_context__.k.register(_c, "AnimationOrchestrator");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/Header.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Header",
    ()=>Header
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2d$dom$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react-dom/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers3$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/layers.js [app-client] (ecmascript) <export default as Layers3>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/moon.js [app-client] (ecmascript) <export default as Moon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$route$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Route$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/route.js [app-client] (ecmascript) <export default as Route>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/send.js [app-client] (ecmascript) <export default as Send>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sun.js [app-client] (ecmascript) <export default as Sun>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2d$round$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__UserRound$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/user-round.js [app-client] (ecmascript) <export default as UserRound>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wrench$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Wrench$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/wrench.js [app-client] (ecmascript) <export default as Wrench>");
;
var _s = __turbopack_context__.k.signature();
// "use client";
// import { useEffect, useState, type MouseEvent } from "react";
// import { flushSync } from "react-dom";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
// const links = [
//   { href: "/#about", label: "About", section: "about" },
//   { href: "/#work", label: "Work", section: "work" },
//   { href: "/#skills", label: "Toolkit", section: "skills" },
//   { href: "/#journey", label: "Journey", section: "journey" },
// ];
// type Theme = "dark" | "light";
// export function Header() {
//   const [open, setOpen] = useState(false);
//   const [activeSection, setActiveSection] = useState("about");
//   const [theme, setTheme] = useState<Theme>("dark");
//   const pathname = usePathname();
//   useEffect(() => {
//     try {
//       const savedTheme = window.localStorage.getItem("portfolio-color-mode");
//       const initialTheme: Theme = savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark";
//       setTheme(initialTheme);
//       document.documentElement.dataset.theme = initialTheme;
//       document.documentElement.style.colorScheme = initialTheme;
//     } catch {
//       document.documentElement.dataset.theme = "dark";
//     }
//   }, []);
//   useEffect(() => {
//     if (pathname !== "/") return;
//     const sections = ["about", "work", "skills", "journey", "contact"]
//       .map((id) => document.getElementById(id))
//       .filter((section): section is HTMLElement => section !== null);
//     if (!sections.length) return;
//     const observer = new IntersectionObserver(
//       (entries) => {
//         const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
//         if (visible[0]) setActiveSection(visible[0].target.id);
//       },
//       { rootMargin: "-22% 0px -62% 0px", threshold: [0, 0.15, 0.35, 0.65] },
//     );
//     sections.forEach((section) => observer.observe(section));
//     return () => observer.disconnect();
//   }, [pathname]);
//   const toggleTheme = (event: MouseEvent<HTMLButtonElement>) => {
//     const nextTheme: Theme = theme === "dark" ? "light" : "dark";
//     const root = document.documentElement;
//     const toggleBounds = event.currentTarget.getBoundingClientRect();
//     const originX = event.clientX || toggleBounds.left + toggleBounds.width / 2;
//     const originY = event.clientY || toggleBounds.top + toggleBounds.height / 2;
//     root.style.setProperty("--theme-x", `${originX}px`);
//     root.style.setProperty("--theme-y", `${originY}px`);
//     const applyTheme = () => {
//       flushSync(() => setTheme(nextTheme));
//       root.dataset.theme = nextTheme;
//       root.style.colorScheme = nextTheme;
//     };
//     const viewTransitionDocument = document as Document & {
//       startViewTransition?: (update: () => void) => unknown;
//     };
//     const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
//     if (!reduceMotion && typeof viewTransitionDocument.startViewTransition === "function") {
//       viewTransitionDocument.startViewTransition(applyTheme);
//     } else {
//       applyTheme();
//     }
//     try {
//       window.localStorage.setItem("portfolio-color-mode", nextTheme);
//     } catch {
//       // Keep the selected theme for this visit if storage is unavailable.
//     }
//   };
//   return (
//     <header className={`site-header${open ? " is-menu-open" : ""}`}>
//       <div className="header-inner page-shell">
//         <Link className="wordmark" href="/" aria-label="Bibek Kumar Sah, home" onClick={() => setOpen(false)}>
//           <span className="wordmark-mark" aria-hidden="true">b.</span>
//           <span className="wordmark-copy"><strong>BIBEK SAH</strong><small>AI / SYSTEMS</small></span>
//         </Link>
//         <button
//           className="menu-toggle"
//           type="button"
//           aria-label={open ? "Close navigation" : "Open navigation"}
//           aria-expanded={open}
//           aria-controls="primary-navigation"
//           onClick={() => setOpen((value) => !value)}
//         >
//           {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
//         </button>
//         <nav id="primary-navigation" className={`primary-navigation${open ? " is-open" : ""}`} aria-label="Main navigation">
//           {links.map((link) => (
//             <Link
//               key={link.href}
//               href={link.href}
//               aria-current={pathname === "/" && activeSection === link.section ? "location" : undefined}
//               onClick={() => setOpen(false)}
//             >
//               {link.label}
//             </Link>
//           ))}
//           <Link href="/#contact" aria-current={pathname === "/" && activeSection === "contact" ? "location" : undefined} onClick={() => setOpen(false)}>
//             Contact
//           </Link>
//         </nav>
//         <button
//           className={`theme-toggle${theme === "light" ? " is-light" : ""}`}
//           type="button"
//           onClick={toggleTheme}
//           aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
//           aria-pressed={theme === "light"}
//         >
//           {theme === "dark" ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />}
//           <span>{theme === "dark" ? "Light" : "Dark"}</span>
//           <span className="theme-switch-track" aria-hidden="true"><i /></span>
//         </button>
//         <Link className="header-cta" href="/#contact" onClick={() => setOpen(false)}>
//           Let’s talk <ArrowUpRight size={15} aria-hidden="true" />
//         </Link>
//       </div>
//     </header>
//   );
// }
"use client";
;
;
;
;
;
const links = [
    {
        href: "/#about",
        label: "About",
        section: "about",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2d$round$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__UserRound$3e$__["UserRound"]
    },
    {
        href: "/#work",
        label: "Work",
        section: "work",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers3$3e$__["Layers3"]
    },
    {
        href: "/#skills",
        label: "Toolkit",
        section: "skills",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wrench$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Wrench$3e$__["Wrench"]
    },
    {
        href: "/#journey",
        label: "Journey",
        section: "journey",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$route$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Route$3e$__["Route"]
    }
];
function Header() {
    _s();
    const [activeSection, setActiveSection] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("about");
    const [theme, setTheme] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("dark");
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    // ---------------------------------------
    // THEME INITIALIZATION
    // ---------------------------------------
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Header.useEffect": ()=>{
            try {
                const savedTheme = window.localStorage.getItem("portfolio-color-mode");
                const initialTheme = savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark";
                setTheme(initialTheme);
                document.documentElement.dataset.theme = initialTheme;
                document.documentElement.style.colorScheme = initialTheme;
            } catch  {
                document.documentElement.dataset.theme = "dark";
            }
        }
    }["Header.useEffect"], []);
    // ---------------------------------------
    // ACTIVE SECTION DETECTION
    // ---------------------------------------
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Header.useEffect": ()=>{
            if (pathname !== "/") return;
            const sections = [
                "about",
                "work",
                "skills",
                "journey",
                "contact"
            ].map({
                "Header.useEffect.sections": (id)=>document.getElementById(id)
            }["Header.useEffect.sections"]).filter({
                "Header.useEffect.sections": (section)=>section !== null
            }["Header.useEffect.sections"]);
            if (!sections.length) return;
            let animationFrame = null;
            const updateActiveSection = {
                "Header.useEffect.updateActiveSection": ()=>{
                    const activationLine = window.innerHeight * 0.36;
                    let nextSection = sections[0].id;
                    for (const section of sections){
                        if (section.getBoundingClientRect().top > activationLine) break;
                        nextSection = section.id;
                    }
                    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
                        nextSection = sections[sections.length - 1].id;
                    }
                    setActiveSection({
                        "Header.useEffect.updateActiveSection": (current)=>current === nextSection ? current : nextSection
                    }["Header.useEffect.updateActiveSection"]);
                }
            }["Header.useEffect.updateActiveSection"];
            const scheduleUpdate = {
                "Header.useEffect.scheduleUpdate": ()=>{
                    if (animationFrame !== null) return;
                    animationFrame = window.requestAnimationFrame({
                        "Header.useEffect.scheduleUpdate": ()=>{
                            animationFrame = null;
                            updateActiveSection();
                        }
                    }["Header.useEffect.scheduleUpdate"]);
                }
            }["Header.useEffect.scheduleUpdate"];
            window.addEventListener("scroll", scheduleUpdate, {
                passive: true
            });
            window.addEventListener("resize", scheduleUpdate);
            scheduleUpdate();
            return ({
                "Header.useEffect": ()=>{
                    window.removeEventListener("scroll", scheduleUpdate);
                    window.removeEventListener("resize", scheduleUpdate);
                    if (animationFrame !== null) window.cancelAnimationFrame(animationFrame);
                }
            })["Header.useEffect"];
        }
    }["Header.useEffect"], [
        pathname
    ]);
    // ---------------------------------------
    // THEME TRANSITION
    // ---------------------------------------
    const toggleTheme = (event)=>{
        const nextTheme = theme === "dark" ? "light" : "dark";
        const root = document.documentElement;
        const bounds = event.currentTarget.getBoundingClientRect();
        const originX = event.clientX || bounds.left + bounds.width / 2;
        const originY = event.clientY || bounds.top + bounds.height / 2;
        root.style.setProperty("--theme-x", `${originX}px`);
        root.style.setProperty("--theme-y", `${originY}px`);
        const applyTheme = ()=>{
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2d$dom$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["flushSync"])(()=>setTheme(nextTheme));
            root.dataset.theme = nextTheme;
            root.style.colorScheme = nextTheme;
        };
        const transitionDocument = document;
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!reduceMotion && typeof transitionDocument.startViewTransition === "function") {
            transitionDocument.startViewTransition(applyTheme);
        } else {
            applyTheme();
        }
        try {
            window.localStorage.setItem("portfolio-color-mode", nextTheme);
        } catch  {
        // Theme remains active for this session.
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "site-header side-nav",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "header-inner side-nav__inner",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    className: "wordmark",
                    href: "/",
                    "aria-label": "Bibek Kumar Sah, home",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "wordmark-mark",
                        "aria-hidden": "true",
                        children: "b."
                    }, void 0, false, {
                        fileName: "[project]/src/components/Header.tsx",
                        lineNumber: 318,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/Header.tsx",
                    lineNumber: 317,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                    className: "side-nav__links",
                    "aria-label": "Main navigation",
                    children: [
                        links.map(({ href, label, section, icon: Icon })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: href,
                                className: pathname === "/" && activeSection === section ? "active" : "",
                                "aria-current": pathname === "/" && activeSection === section ? "location" : undefined,
                                "aria-label": label,
                                title: label,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                    size: 18,
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Header.tsx",
                                    lineNumber: 331,
                                    columnNumber: 15
                                }, this)
                            }, href, false, {
                                fileName: "[project]/src/components/Header.tsx",
                                lineNumber: 323,
                                columnNumber: 13
                            }, this)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/#contact",
                            className: pathname === "/" && activeSection === "contact" ? "active" : "",
                            "aria-current": pathname === "/" && activeSection === "contact" ? "location" : undefined,
                            "aria-label": "Contact",
                            title: "Contact",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__["Send"], {
                                size: 18,
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Header.tsx",
                                lineNumber: 341,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/Header.tsx",
                            lineNumber: 334,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/Header.tsx",
                    lineNumber: 321,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    className: `theme-toggle${theme === "light" ? " is-light" : ""}`,
                    type: "button",
                    onClick: toggleTheme,
                    "aria-label": `Switch to ${theme === "dark" ? "light" : "dark"} mode`,
                    "aria-pressed": theme === "light",
                    title: `Switch to ${theme === "dark" ? "light" : "dark"} mode`,
                    children: theme === "dark" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__["Sun"], {
                        size: 17,
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/components/Header.tsx",
                        lineNumber: 353,
                        columnNumber: 31
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__["Moon"], {
                        size: 17,
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/components/Header.tsx",
                        lineNumber: 353,
                        columnNumber: 70
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/Header.tsx",
                    lineNumber: 345,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/Header.tsx",
            lineNumber: 316,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/Header.tsx",
        lineNumber: 315,
        columnNumber: 5
    }, this);
}
_s(Header, "4mAE10JSDVcJEtwo5tOxJagvZB4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c = Header;
var _c;
__turbopack_context__.k.register(_c, "Header");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ParticleBackground.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ParticleBackground",
    ()=>ParticleBackground
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
const profiles = {
    hero: {
        density: 1,
        opacity: 0.76,
        reach: 126
    },
    about: {
        density: 0.72,
        opacity: 0.48,
        reach: 100
    },
    projects: {
        density: 0.62,
        opacity: 0.36,
        reach: 94
    },
    skills: {
        density: 0.55,
        opacity: 0.4,
        reach: 90
    },
    contact: {
        density: 0.48,
        opacity: 0.4,
        reach: 92
    },
    quiet: {
        density: 0.38,
        opacity: 0.25,
        reach: 84
    }
};
const clamp = (value, min, max)=>Math.max(min, Math.min(max, value));
function ParticleBackground() {
    _s();
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ParticleBackground.useEffect": ()=>{
            const canvas = canvasRef.current;
            const context = canvas?.getContext("2d");
            if (!canvas || !context) return;
            const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            const lowPower = (navigator.hardwareConcurrency || 8) <= 2;
            const staticMode = reducedMotion || lowPower;
            let width = 0;
            let height = 0;
            let pixelRatio = 1;
            let particles = [];
            let scene = "hero";
            let sceneDensity = profiles.hero.density;
            let sceneOpacity = profiles.hero.opacity;
            let sceneReach = profiles.hero.reach;
            let pointerX = -1000;
            let pointerY = -1000;
            let pointerActive = false;
            let frameId = 0;
            let previousFrame = 0;
            let particleColor = "197, 255, 108";
            let highlightColor = "242, 244, 237";
            const frameInterval = window.innerWidth < 700 ? 42 : 34;
            const updateColors = {
                "ParticleBackground.useEffect.updateColors": ()=>{
                    const styles = getComputedStyle(document.documentElement);
                    particleColor = styles.getPropertyValue("--particle-rgb").trim() || particleColor;
                    highlightColor = styles.getPropertyValue("--particle-highlight-rgb").trim() || highlightColor;
                }
            }["ParticleBackground.useEffect.updateColors"];
            updateColors();
            const draw = {
                "ParticleBackground.useEffect.draw": (time)=>{
                    frameId = 0;
                    if (document.visibilityState === "hidden") return;
                    if (!staticMode && time - previousFrame < frameInterval) {
                        frameId = window.requestAnimationFrame(draw);
                        return;
                    }
                    const delta = previousFrame ? Math.min((time - previousFrame) / 16.67, 2) : 1;
                    previousFrame = time;
                    const target = profiles[scene];
                    if (staticMode) {
                        sceneDensity = target.density;
                        sceneOpacity = target.opacity;
                        sceneReach = target.reach;
                    } else {
                        sceneDensity += (target.density - sceneDensity) * 0.035;
                        sceneOpacity += (target.opacity - sceneOpacity) * 0.035;
                        sceneReach += (target.reach - sceneReach) * 0.035;
                    }
                    context.clearRect(0, 0, canvas.width, canvas.height);
                    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
                    const visibleCount = Math.max(14, Math.round(particles.length * sceneDensity));
                    for(let index = 0; index < visibleCount; index += 1){
                        const particle = particles[index];
                        if (!staticMode) {
                            particle.vx += Math.sin(time * 0.00032 + particle.phase) * 0.0012 * delta;
                            particle.vy += Math.cos(time * 0.00029 + particle.phase) * 0.0011 * delta;
                            if (pointerActive) {
                                const dx = particle.x - pointerX;
                                const dy = particle.y - pointerY;
                                const distance = Math.hypot(dx, dy);
                                const influence = Math.max(0, 1 - distance / 148) * 0.024 * particle.z;
                                if (distance > 1 && influence > 0) {
                                    particle.vx += dx / distance * influence * delta;
                                    particle.vy += dy / distance * influence * delta;
                                }
                            }
                            particle.vx = clamp(particle.vx, -0.26, 0.26);
                            particle.vy = clamp(particle.vy, -0.26, 0.26);
                            particle.x += particle.vx * delta * (0.42 + particle.z * 0.72);
                            particle.y += particle.vy * delta * (0.42 + particle.z * 0.72);
                            if (particle.x < -5) particle.x = width + 5;
                            if (particle.x > width + 5) particle.x = -5;
                            if (particle.y < -5) particle.y = height + 5;
                            if (particle.y > height + 5) particle.y = -5;
                        }
                    }
                    const reach = sceneReach;
                    const cellColumns = Math.max(1, Math.ceil(width / reach));
                    const grid = new Map();
                    for(let index = 0; index < visibleCount; index += 1){
                        const particle = particles[index];
                        const cellX = Math.floor(particle.x / reach);
                        const cellY = Math.floor(particle.y / reach);
                        const key = cellY * cellColumns + cellX;
                        const items = grid.get(key);
                        if (items) items.push(index);
                        else grid.set(key, [
                            index
                        ]);
                    }
                    for(let index = 0; index < visibleCount; index += 1){
                        const particle = particles[index];
                        const cellX = Math.floor(particle.x / reach);
                        const cellY = Math.floor(particle.y / reach);
                        for(let offsetY = -1; offsetY <= 1; offsetY += 1){
                            for(let offsetX = -1; offsetX <= 1; offsetX += 1){
                                const key = (cellY + offsetY) * cellColumns + cellX + offsetX;
                                const neighbors = grid.get(key);
                                if (!neighbors) continue;
                                for (const neighborIndex of neighbors){
                                    if (neighborIndex <= index) continue;
                                    const neighbor = particles[neighborIndex];
                                    const distance = Math.hypot(particle.x - neighbor.x, particle.y - neighbor.y);
                                    const limit = reach * (0.62 + Math.min(particle.z, neighbor.z) * 0.38);
                                    if (distance >= limit) continue;
                                    const alpha = ((1 - distance / limit) * 0.14 * Math.min(particle.z, neighbor.z) * sceneOpacity).toFixed(3);
                                    context.beginPath();
                                    context.moveTo(particle.x, particle.y);
                                    context.lineTo(neighbor.x, neighbor.y);
                                    context.lineWidth = 0.45 + Math.min(particle.z, neighbor.z) * 0.38;
                                    context.strokeStyle = `rgba(${particleColor}, ${alpha})`;
                                    context.stroke();
                                }
                            }
                        }
                    }
                    for(let index = 0; index < visibleCount; index += 1){
                        const particle = particles[index];
                        const radius = 0.42 + particle.z * 1.18;
                        const brightPoint = index % 13 === 0;
                        context.beginPath();
                        context.arc(particle.x, particle.y, radius, 0, Math.PI * 2);
                        context.fillStyle = brightPoint ? `rgba(${highlightColor}, ${(0.28 + particle.z * 0.55) * sceneOpacity})` : `rgba(${particleColor}, ${(0.14 + particle.z * 0.38) * sceneOpacity})`;
                        context.fill();
                    }
                    if (!staticMode) frameId = window.requestAnimationFrame(draw);
                }
            }["ParticleBackground.useEffect.draw"];
            const scheduleDraw = {
                "ParticleBackground.useEffect.scheduleDraw": ()=>{
                    if (!frameId && document.visibilityState !== "hidden") {
                        frameId = window.requestAnimationFrame(draw);
                    }
                }
            }["ParticleBackground.useEffect.scheduleDraw"];
            const resize = {
                "ParticleBackground.useEffect.resize": ()=>{
                    width = window.innerWidth;
                    height = window.innerHeight;
                    pixelRatio = Math.min(window.devicePixelRatio || 1, width < 700 ? 1.15 : 1.45);
                    canvas.width = Math.round(width * pixelRatio);
                    canvas.height = Math.round(height * pixelRatio);
                    canvas.style.width = `${width}px`;
                    canvas.style.height = `${height}px`;
                    const area = width * height;
                    const targetCount = width < 700 ? clamp(Math.round(area / 7000), 32, 56) : clamp(Math.round(area / 5200), 100, 205);
                    const count = staticMode ? Math.min(targetCount, width < 700 ? 34 : 64) : targetCount;
                    particles = Array.from({
                        length: count
                    }, {
                        "ParticleBackground.useEffect.resize": ()=>({
                                x: Math.random() * width,
                                y: Math.random() * height,
                                z: 0.18 + Math.random() * 0.82,
                                vx: (Math.random() - 0.5) * 0.16,
                                vy: (Math.random() - 0.5) * 0.16,
                                phase: Math.random() * Math.PI * 2
                            })
                    }["ParticleBackground.useEffect.resize"]);
                    previousFrame = 0;
                    scheduleDraw();
                }
            }["ParticleBackground.useEffect.resize"];
            const onPointerMove = {
                "ParticleBackground.useEffect.onPointerMove": (event)=>{
                    if (staticMode || event.pointerType === "touch") return;
                    pointerX = event.clientX;
                    pointerY = event.clientY;
                    pointerActive = true;
                }
            }["ParticleBackground.useEffect.onPointerMove"];
            const onPointerLeave = {
                "ParticleBackground.useEffect.onPointerLeave": ()=>{
                    pointerActive = false;
                }
            }["ParticleBackground.useEffect.onPointerLeave"];
            const onVisibility = {
                "ParticleBackground.useEffect.onVisibility": ()=>{
                    if (document.visibilityState === "hidden" && frameId) {
                        window.cancelAnimationFrame(frameId);
                        frameId = 0;
                    } else {
                        previousFrame = 0;
                        scheduleDraw();
                    }
                }
            }["ParticleBackground.useEffect.onVisibility"];
            const themeObserver = new MutationObserver({
                "ParticleBackground.useEffect": ()=>{
                    updateColors();
                    previousFrame = 0;
                    scheduleDraw();
                }
            }["ParticleBackground.useEffect"]);
            themeObserver.observe(document.documentElement, {
                attributes: true,
                attributeFilter: [
                    "data-theme"
                ]
            });
            const sectionObserver = new IntersectionObserver({
                "ParticleBackground.useEffect": (entries)=>{
                    const visible = entries.filter({
                        "ParticleBackground.useEffect.visible": (entry)=>entry.isIntersecting
                    }["ParticleBackground.useEffect.visible"]).sort({
                        "ParticleBackground.useEffect.visible": (a, b)=>b.intersectionRatio - a.intersectionRatio
                    }["ParticleBackground.useEffect.visible"]);
                    const nextScene = visible[0]?.target.getAttribute("data-particle-scene");
                    if (nextScene && nextScene in profiles) {
                        scene = nextScene;
                        if (staticMode) scheduleDraw();
                    }
                }
            }["ParticleBackground.useEffect"], {
                rootMargin: "-18% 0px -46% 0px",
                threshold: [
                    0,
                    0.15,
                    0.35,
                    0.65
                ]
            });
            document.querySelectorAll("[data-particle-scene]").forEach({
                "ParticleBackground.useEffect": (section)=>sectionObserver.observe(section)
            }["ParticleBackground.useEffect"]);
            window.addEventListener("resize", resize, {
                passive: true
            });
            window.addEventListener("pointermove", onPointerMove, {
                passive: true
            });
            window.addEventListener("pointerleave", onPointerLeave);
            document.addEventListener("visibilitychange", onVisibility);
            resize();
            return ({
                "ParticleBackground.useEffect": ()=>{
                    if (frameId) window.cancelAnimationFrame(frameId);
                    sectionObserver.disconnect();
                    themeObserver.disconnect();
                    window.removeEventListener("resize", resize);
                    window.removeEventListener("pointermove", onPointerMove);
                    window.removeEventListener("pointerleave", onPointerLeave);
                    document.removeEventListener("visibilitychange", onVisibility);
                }
            })["ParticleBackground.useEffect"];
        }
    }["ParticleBackground.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
        ref: canvasRef,
        className: "particle-background",
        "aria-hidden": "true"
    }, void 0, false, {
        fileName: "[project]/src/components/ParticleBackground.tsx",
        lineNumber: 245,
        columnNumber: 10
    }, this);
}
_s(ParticleBackground, "UJgi7ynoup7eqypjnwyX/s32POg=");
_c = ParticleBackground;
var _c;
__turbopack_context__.k.register(_c, "ParticleBackground");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_components_0yjgntfxbn_-b._.js.map