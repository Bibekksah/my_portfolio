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

//# sourceMappingURL=src_components_0ijxvt67ql6cr._.js.map