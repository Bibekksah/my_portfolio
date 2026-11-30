(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/AsciiPortrait.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AsciiPortrait",
    ()=>AsciiPortrait
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
// "use client";
// import { useEffect, useRef } from "react";
// import Image from "next/image";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// type AsciiPortraitProps = {
//   alt: string;
//   sizes: string;
//   priority?: boolean;
// };
// const ramp = "  .,:;-=+*#%@01";
// function drawCover(context: CanvasRenderingContext2D, image: HTMLImageElement, width: number, height: number) {
//   const sourceWidth = image.naturalWidth;
//   const sourceHeight = image.naturalHeight;
//   const sourceRatio = sourceWidth / sourceHeight;
//   const targetRatio = width / height;
//   let sx = 0;
//   let sy = 0;
//   let sw = sourceWidth;
//   let sh = sourceHeight;
//   if (sourceRatio > targetRatio) {
//     sw = sourceHeight * targetRatio;
//     sx = (sourceWidth - sw) / 2;
//   } else {
//     sh = sourceWidth / targetRatio;
//     sy = (sourceHeight - sh) * 0.38;
//   }
//   context.drawImage(image, sx, sy, sw, sh, 0, 0, width, height);
// }
// export function AsciiPortrait({ alt, sizes, priority = false }: AsciiPortraitProps) {
//   const wrapperRef = useRef<HTMLDivElement>(null);
//   const imageRef = useRef<HTMLImageElement>(null);
//   const canvasRef = useRef<HTMLCanvasElement>(null);
//   useEffect(() => {
//     const wrapper = wrapperRef.current;
//     const image = imageRef.current;
//     const canvas = canvasRef.current;
//     const context = canvas?.getContext("2d");
//     if (!wrapper || !image || !canvas || !context) return;
//     if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
//     gsap.registerPlugin(ScrollTrigger);
//     const sourceCanvas = document.createElement("canvas");
//     const sourceContext = sourceCanvas.getContext("2d", { willReadFrequently: true });
//     const asciiCanvas = document.createElement("canvas");
//     const asciiContext = asciiCanvas.getContext("2d");
//     const pointerCanvas = document.createElement("canvas");
//     const pointerContext = pointerCanvas.getContext("2d");
//     if (!sourceContext || !asciiContext || !pointerContext) return;
//     let width = 0;
//     let height = 0;
//     let pixelRatio = 1;
//     let progress = 0;
//     let pointerTargetX = -1000;
//     let pointerTargetY = -1000;
//     let pointerX = -1000;
//     let pointerY = -1000;
//     let pointerTargetAlpha = 0;
//     let pointerAlpha = 0;
//     let frameId = 0;
//     let initialized = false;
//     let disposed = false;
//     let lastPixelRatio = 0;
//     const schedule = () => {
//       if (!frameId) frameId = window.requestAnimationFrame(render);
//     };
//     const render = () => {
//       frameId = 0;
//       if (!initialized) return;
//       pointerX += (pointerTargetX - pointerX) * 0.19;
//       pointerY += (pointerTargetY - pointerY) * 0.19;
//       pointerAlpha += (pointerTargetAlpha - pointerAlpha) * 0.16;
//       const pointerMoving = Math.abs(pointerTargetX - pointerX) > 0.6
//         || Math.abs(pointerTargetY - pointerY) > 0.6
//         || Math.abs(pointerTargetAlpha - pointerAlpha) > 0.01;
//       context.setTransform(1, 0, 0, 1, 0, 0);
//       context.clearRect(0, 0, canvas.width, canvas.height);
//       if (progress > 0.001) {
//         context.fillStyle = `rgba(8, 8, 8, ${Math.min(0.52, progress * 0.52)})`;
//         context.fillRect(0, 0, canvas.width, canvas.height);
//         context.globalAlpha = Math.min(0.96, progress * 0.96);
//         context.drawImage(asciiCanvas, 0, 0);
//         context.globalAlpha = 1;
//       }
//       if (pointerAlpha > 0.01 && pointerX > -900) {
//         const x = pointerX * pixelRatio;
//         const y = pointerY * pixelRatio;
//         const radius = Math.min(width, height) * 0.32 * pixelRatio;
//         const shade = context.createRadialGradient(x, y, radius * 0.1, x, y, radius);
//         shade.addColorStop(0, `rgba(8, 8, 8, ${0.34 * pointerAlpha})`);
//         shade.addColorStop(0.72, `rgba(8, 8, 8, ${0.16 * pointerAlpha})`);
//         shade.addColorStop(1, "rgba(8, 8, 8, 0)");
//         context.fillStyle = shade;
//         context.fillRect(0, 0, canvas.width, canvas.height);
//       }
//       if (pointerAlpha > 0.01 && pointerX > -900) {
//         pointerContext.clearRect(0, 0, pointerCanvas.width, pointerCanvas.height);
//         pointerContext.globalCompositeOperation = "source-over";
//         pointerContext.drawImage(asciiCanvas, 0, 0);
//         pointerContext.globalCompositeOperation = "destination-in";
//         const x = pointerX * pixelRatio;
//         const y = pointerY * pixelRatio;
//         const radius = Math.min(width, height) * 0.32 * pixelRatio;
//         const mask = pointerContext.createRadialGradient(x, y, radius * 0.08, x, y, radius);
//         mask.addColorStop(0, "rgba(255, 255, 255, 0.98)");
//         mask.addColorStop(0.7, "rgba(255, 255, 255, 0.62)");
//         mask.addColorStop(1, "rgba(255, 255, 255, 0)");
//         pointerContext.fillStyle = mask;
//         pointerContext.fillRect(0, 0, pointerCanvas.width, pointerCanvas.height);
//         pointerContext.globalCompositeOperation = "source-over";
//         context.globalAlpha = pointerAlpha * (1 - progress * 0.42);
//         context.drawImage(pointerCanvas, 0, 0);
//         context.globalAlpha = 1;
//       }
//       if (pointerMoving) schedule();
//     };
//     const prepare = async () => {
//       if (!image.complete || !image.naturalWidth || !image.naturalHeight) return;
//       try {
//         if (typeof image.decode === "function") await image.decode();
//       } catch {
//         // Leave the source image visible if decoding fails; the canvas is optional.
//         return;
//       }
//       if (disposed || !image.complete || !image.naturalWidth || !image.naturalHeight) return;
//       const bounds = wrapper.getBoundingClientRect();
//       if (!bounds.width || !bounds.height) return;
//       const nextWidth = bounds.width;
//       const nextHeight = bounds.height;
//       const nextPixelRatio = Math.min(window.devicePixelRatio || 1, nextWidth < 480 ? 1.2 : 1.5);
//       if (initialized && nextWidth === width && nextHeight === height && nextPixelRatio === lastPixelRatio) return;
//       width = nextWidth;
//       height = nextHeight;
//       pixelRatio = nextPixelRatio;
//       const pixelWidth = Math.max(1, Math.round(width * pixelRatio));
//       const pixelHeight = Math.max(1, Math.round(height * pixelRatio));
//       try {
//         canvas.width = pixelWidth;
//         canvas.height = pixelHeight;
//         canvas.style.width = `${width}px`;
//         canvas.style.height = `${height}px`;
//         sourceCanvas.width = pixelWidth;
//         sourceCanvas.height = pixelHeight;
//         asciiCanvas.width = pixelWidth;
//         asciiCanvas.height = pixelHeight;
//         pointerCanvas.width = pixelWidth;
//         pointerCanvas.height = pixelHeight;
//         sourceContext.clearRect(0, 0, pixelWidth, pixelHeight);
//         drawCover(sourceContext, image, pixelWidth, pixelHeight);
//         const pixels = sourceContext.getImageData(0, 0, pixelWidth, pixelHeight);
//         for (let index = 0; index < pixels.data.length; index += 4) {
//           const rawLuminance = pixels.data[index] * 0.2126 + pixels.data[index + 1] * 0.7152 + pixels.data[index + 2] * 0.0722;
//           const pixelIndex = index / 4;
//           const grain = ((pixelIndex * 16807 % 2147483647) / 2147483647 - 0.5) * 6;
//           const luminance = Math.round(clamp((rawLuminance - 128) * 1.07 + 128 + grain, 0, 255) * 0.94);
//           pixels.data[index] = luminance;
//           pixels.data[index + 1] = luminance;
//           pixels.data[index + 2] = luminance;
//         }
//         sourceContext.putImageData(pixels, 0, 0);
//         const cellWidth = (width < 480 ? 7.8 : 9.8) * pixelRatio;
//         const cellHeight = (width < 480 ? 10.6 : 13.2) * pixelRatio;
//         const monoFont = getComputedStyle(wrapper).getPropertyValue("--font-mono").trim() || "monospace";
//         asciiContext.clearRect(0, 0, pixelWidth, pixelHeight);
//         asciiContext.font = `${cellHeight * 0.94}px ${monoFont}, monospace`;
//         asciiContext.textBaseline = "top";
//         for (let y = 0; y < pixelHeight; y += cellHeight) {
//           for (let x = 0; x < pixelWidth; x += cellWidth) {
//             const sampleX = Math.min(pixelWidth - 1, Math.round(x + cellWidth * 0.5));
//             const sampleY = Math.min(pixelHeight - 1, Math.round(y + cellHeight * 0.5));
//             const brightness = pixels.data[(sampleY * pixelWidth + sampleX) * 4];
//             const character = ramp[Math.round((brightness / 255) * (ramp.length - 1))];
//             if (character === " ") continue;
//             asciiContext.fillStyle = brightness > 190 ? "rgba(245, 245, 245, 0.88)" : "rgba(197, 194, 187, 0.78)";
//             asciiContext.fillText(character, x, y);
//           }
//         }
//         initialized = true;
//         lastPixelRatio = pixelRatio;
//         schedule();
//       } catch {
//         initialized = false;
//         context.clearRect(0, 0, canvas.width, canvas.height);
//       }
//     };
//     const revealPointer = (clientX: number, clientY: number) => {
//       const bounds = wrapper.getBoundingClientRect();
//       const nextX = clamp(clientX - bounds.left, 0, bounds.width);
//       const nextY = clamp(clientY - bounds.top, 0, bounds.height);
//       if (pointerTargetAlpha === 0) {
//         pointerX = nextX;
//         pointerY = nextY;
//       }
//       pointerTargetX = nextX;
//       pointerTargetY = nextY;
//       pointerTargetAlpha = 1;
//       schedule();
//     };
//     const onPointerMove = (event: PointerEvent) => {
//       if (event.pointerType === "touch") return;
//       revealPointer(event.clientX, event.clientY);
//     };
//     const onMouseMove = (event: MouseEvent) => revealPointer(event.clientX, event.clientY);
//     const onPointerLeave = () => {
//       pointerTargetAlpha = 0;
//       schedule();
//     };
//     const onFocus = () => {
//       pointerTargetX = width / 2;
//       pointerTargetY = height / 2;
//       pointerX = pointerTargetX;
//       pointerY = pointerTargetY;
//       pointerTargetAlpha = 1;
//       schedule();
//     };
//     const onBlur = (event: FocusEvent) => {
//       if (event.relatedTarget && wrapper.contains(event.relatedTarget as Node)) return;
//       pointerTargetAlpha = 0;
//       schedule();
//     };
//     gsap.registerPlugin(ScrollTrigger);
//     const trigger = ScrollTrigger.create({
//       trigger: wrapper.closest(".hero") ?? wrapper,
//       start: "top top",
//       end: "bottom top",
//       onUpdate: (self) => {
//         progress = self.progress;
//         schedule();
//       },
//       onRefresh: (self) => {
//         progress = self.progress;
//         schedule();
//       },
//     });
//     const resizeObserver = new ResizeObserver(prepare);
//     resizeObserver.observe(wrapper);
//     image.addEventListener("load", prepare);
//     wrapper.addEventListener("pointermove", onPointerMove, { passive: true });
//     wrapper.addEventListener("mousemove", onMouseMove, { passive: true });
//     wrapper.addEventListener("pointerleave", onPointerLeave);
//     wrapper.addEventListener("focus", onFocus);
//     wrapper.addEventListener("blur", onBlur, true);
//     if (image.complete) prepare();
//     void document.fonts?.ready.then(prepare);
//     return () => {
//       disposed = true;
//       if (frameId) window.cancelAnimationFrame(frameId);
//       trigger.kill();
//       resizeObserver.disconnect();
//       image.removeEventListener("load", prepare);
//       wrapper.removeEventListener("pointermove", onPointerMove);
//       wrapper.removeEventListener("mousemove", onMouseMove);
//       wrapper.removeEventListener("pointerleave", onPointerLeave);
//       wrapper.removeEventListener("focus", onFocus);
//       wrapper.removeEventListener("blur", onBlur, true);
//       sourceCanvas.width = 0;
//       sourceCanvas.height = 0;
//       asciiCanvas.width = 0;
//       asciiCanvas.height = 0;
//       pointerCanvas.width = 0;
//       pointerCanvas.height = 0;
//     };
//   }, []);
//   return (
//     <div
//       ref={wrapperRef}
//       className="ascii-portrait"
//       role="group"
//       tabIndex={0}
//       aria-label="Interactive portrait. Focus or point to reveal the ASCII treatment; scroll through the hero to transform the image."
//     >
//       <Image
//         ref={imageRef}
//         className="hero-portrait"
//         src="/images/bibek-kumar-sah.webp"
//         alt={alt}
//         fill
//         priority={priority}
//         sizes={sizes}
//       />
//       <canvas ref={canvasRef} className="ascii-portrait-canvas" aria-hidden="true" />
//     </div>
//   );
// }
// function clamp(value: number, min: number, max: number) {
//   return Math.max(min, Math.min(max, value));
// }
"use client";
;
;
;
;
const CHARACTER_RAMP = " .,:;irsXA253hMHGS#9B&@";
const clamp = (value, min, max)=>Math.max(min, Math.min(max, value));
const smoothStep = (value)=>{
    const t = clamp(value, 0, 1);
    return t * t * (3 - 2 * t);
};
function AsciiPortrait({ alt, sizes, priority = false }) {
    _s();
    const wrapperRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const imageRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AsciiPortrait.useEffect": ()=>{
            const wrapper = wrapperRef.current;
            const image = imageRef.current;
            const canvas = canvasRef.current;
            if (!wrapper || !image || !canvas) return;
            const ctx = canvas.getContext("2d");
            if (!ctx) return;
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"]);
            const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
            if (reducedMotion.matches) return;
            // Offscreen canvases.
            const sourceCanvas = document.createElement("canvas");
            const sourceCtx = sourceCanvas.getContext("2d", {
                willReadFrequently: true
            });
            const asciiCanvas = document.createElement("canvas");
            const asciiCtx = asciiCanvas.getContext("2d");
            if (!sourceCtx || !asciiCtx) return;
            // ---------------------------------------
            // STATE
            // ---------------------------------------
            let width = 0;
            let height = 0;
            let pixelRatio = 1;
            let hoverProgress = 0;
            let targetHoverProgress = 0;
            let scrollProgress = 0;
            let targetScrollProgress = 0;
            let frameId = 0;
            let initialized = false;
            let disposed = false;
            let preparing = false;
            // ---------------------------------------
            // ANIMATION SCHEDULER
            // ---------------------------------------
            const scheduleRender = {
                "AsciiPortrait.useEffect.scheduleRender": ()=>{
                    if (!frameId && !disposed) {
                        frameId = requestAnimationFrame(render);
                    }
                }
            }["AsciiPortrait.useEffect.scheduleRender"];
            // ---------------------------------------
            // MAIN RENDER LOOP
            // ---------------------------------------
            const render = {
                "AsciiPortrait.useEffect.render": ()=>{
                    frameId = 0;
                    if (!initialized || disposed) return;
                    // Smooth hover transition.
                    hoverProgress += (targetHoverProgress - hoverProgress) * 0.085;
                    // Smooth scroll transition.
                    scrollProgress += (targetScrollProgress - scrollProgress) * 0.085;
                    if (Math.abs(targetHoverProgress - hoverProgress) < 0.001) {
                        hoverProgress = targetHoverProgress;
                    }
                    if (Math.abs(targetScrollProgress - scrollProgress) < 0.001) {
                        scrollProgress = targetScrollProgress;
                    }
                    // Combine both interaction states.
                    const combinedProgress = clamp(1 - (1 - hoverProgress) * (1 - scrollProgress), 0, 1);
                    const easedProgress = smoothStep(combinedProgress);
                    ctx.clearRect(0, 0, canvas.width, canvas.height);
                    // Draw the complete ASCII portrait.
                    if (easedProgress > 0.001) {
                        ctx.save();
                        ctx.globalAlpha = easedProgress;
                        ctx.drawImage(asciiCanvas, 0, 0, canvas.width, canvas.height);
                        ctx.restore();
                    }
                    // Keep animating until both transitions finish.
                    const hoverMoving = Math.abs(targetHoverProgress - hoverProgress) > 0.001;
                    const scrollMoving = Math.abs(targetScrollProgress - scrollProgress) > 0.001;
                    if (hoverMoving || scrollMoving) {
                        scheduleRender();
                    }
                }
            }["AsciiPortrait.useEffect.render"];
            // ---------------------------------------
            // DRAW IMAGE WITHOUT DISTORTION
            // ---------------------------------------
            const drawCover = {
                "AsciiPortrait.useEffect.drawCover": (context, source, canvasWidth, canvasHeight)=>{
                    const scale = Math.max(canvasWidth / source.naturalWidth, canvasHeight / source.naturalHeight);
                    const drawWidth = source.naturalWidth * scale;
                    const drawHeight = source.naturalHeight * scale;
                    const x = (canvasWidth - drawWidth) / 2;
                    const y = (canvasHeight - drawHeight) * 0.38;
                    context.clearRect(0, 0, canvasWidth, canvasHeight);
                    context.drawImage(source, x, y, drawWidth, drawHeight);
                }
            }["AsciiPortrait.useEffect.drawCover"];
            // ---------------------------------------
            // GENERATE ASCII PORTRAIT
            // ---------------------------------------
            const preparePortrait = {
                "AsciiPortrait.useEffect.preparePortrait": async ()=>{
                    if (preparing || disposed) return;
                    if (!image.complete || !image.naturalWidth) return;
                    preparing = true;
                    try {
                        await image.decode();
                        if (disposed) return;
                        const bounds = wrapper.getBoundingClientRect();
                        if (!bounds.width || !bounds.height) return;
                        width = bounds.width;
                        height = bounds.height;
                        pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
                        const canvasWidth = Math.max(1, Math.round(width * pixelRatio));
                        const canvasHeight = Math.max(1, Math.round(height * pixelRatio));
                        // Set canvas dimensions.
                        canvas.width = canvasWidth;
                        canvas.height = canvasHeight;
                        sourceCanvas.width = canvasWidth;
                        sourceCanvas.height = canvasHeight;
                        asciiCanvas.width = canvasWidth;
                        asciiCanvas.height = canvasHeight;
                        // Draw original photograph.
                        drawCover(sourceCtx, image, canvasWidth, canvasHeight);
                        const imageData = sourceCtx.getImageData(0, 0, canvasWidth, canvasHeight);
                        const pixels = imageData.data;
                        // Convert photograph to grayscale.
                        for(let i = 0; i < pixels.length; i += 4){
                            const r = pixels[i];
                            const g = pixels[i + 1];
                            const b = pixels[i + 2];
                            const brightness = r * 0.2126 + g * 0.7152 + b * 0.0722;
                            const adjusted = clamp((brightness - 128) * 1.2 + 128, 0, 255);
                            pixels[i] = adjusted;
                            pixels[i + 1] = adjusted;
                            pixels[i + 2] = adjusted;
                            pixels[i + 3] = 255;
                        }
                        sourceCtx.putImageData(imageData, 0, 0);
                        // -----------------------------------
                        // ASCII CANVAS
                        // -----------------------------------
                        asciiCtx.clearRect(0, 0, canvasWidth, canvasHeight);
                        // Deep black background.
                        asciiCtx.fillStyle = "#050505";
                        asciiCtx.fillRect(0, 0, canvasWidth, canvasHeight);
                        // Character density.
                        const cellWidth = (width < 480 ? 4.2 : 5.8) * pixelRatio;
                        const cellHeight = (width < 480 ? 6.4 : 8.5) * pixelRatio;
                        const monoFont = getComputedStyle(wrapper).getPropertyValue("--font-mono").trim() || "monospace";
                        asciiCtx.font = `${cellHeight}px ${monoFont}, monospace`;
                        asciiCtx.textBaseline = "top";
                        // Generate characters across the entire image.
                        for(let y = 0; y < canvasHeight; y += cellHeight){
                            for(let x = 0; x < canvasWidth; x += cellWidth){
                                const sampleX = Math.min(canvasWidth - 1, Math.floor(x + cellWidth / 2));
                                const sampleY = Math.min(canvasHeight - 1, Math.floor(y + cellHeight / 2));
                                const index = (sampleY * canvasWidth + sampleX) * 4;
                                const brightness = pixels[index];
                                const characterIndex = Math.round(brightness / 255 * (CHARACTER_RAMP.length - 1));
                                const character = CHARACTER_RAMP[characterIndex];
                                if (brightness < 12 || character === " ") {
                                    continue;
                                }
                                // Ice white and slate grey palette.
                                if (brightness > 205) {
                                    asciiCtx.fillStyle = "#f5f5f5";
                                } else if (brightness > 125) {
                                    asciiCtx.fillStyle = "#c5c2bb";
                                } else {
                                    asciiCtx.fillStyle = "#858a91";
                                }
                                asciiCtx.fillText(character, x, y);
                            }
                        }
                        initialized = true;
                        scheduleRender();
                    } catch (error) {
                        console.error("Unable to generate ASCII portrait:", error);
                    } finally{
                        preparing = false;
                    }
                }
            }["AsciiPortrait.useEffect.preparePortrait"];
            // ---------------------------------------
            // HOVER INTERACTION
            // ---------------------------------------
            const onPointerEnter = {
                "AsciiPortrait.useEffect.onPointerEnter": (event)=>{
                    if (event.pointerType === "touch") return;
                    targetHoverProgress = 1;
                    scheduleRender();
                }
            }["AsciiPortrait.useEffect.onPointerEnter"];
            const onPointerLeave = {
                "AsciiPortrait.useEffect.onPointerLeave": ()=>{
                    targetHoverProgress = 0;
                    scheduleRender();
                }
            }["AsciiPortrait.useEffect.onPointerLeave"];
            // ---------------------------------------
            // SCROLL INTERACTION
            // ---------------------------------------
            const trigger = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].create({
                trigger: wrapper.closest(".hero") ?? wrapper,
                start: "top top",
                end: "bottom top",
                onUpdate: {
                    "AsciiPortrait.useEffect.trigger": (self)=>{
                        targetScrollProgress = self.progress;
                        scheduleRender();
                    }
                }["AsciiPortrait.useEffect.trigger"],
                onRefresh: {
                    "AsciiPortrait.useEffect.trigger": (self)=>{
                        targetScrollProgress = self.progress;
                        scheduleRender();
                    }
                }["AsciiPortrait.useEffect.trigger"]
            });
            // ---------------------------------------
            // RESPONSIVE RESIZING
            // ---------------------------------------
            const resizeObserver = new ResizeObserver({
                "AsciiPortrait.useEffect": ()=>{
                    initialized = false;
                    void preparePortrait();
                }
            }["AsciiPortrait.useEffect"]);
            resizeObserver.observe(wrapper);
            const onImageLoad = {
                "AsciiPortrait.useEffect.onImageLoad": ()=>{
                    initialized = false;
                    void preparePortrait();
                }
            }["AsciiPortrait.useEffect.onImageLoad"];
            image.addEventListener("load", onImageLoad);
            if (image.complete) {
                void preparePortrait();
            }
            // Rebuild after fonts become available.
            void document.fonts.ready.then({
                "AsciiPortrait.useEffect": ()=>{
                    if (!disposed) {
                        initialized = false;
                        void preparePortrait();
                    }
                }
            }["AsciiPortrait.useEffect"]);
            // ---------------------------------------
            // EVENT LISTENERS
            // ---------------------------------------
            wrapper.addEventListener("pointerenter", onPointerEnter, {
                passive: true
            });
            wrapper.addEventListener("pointerleave", onPointerLeave, {
                passive: true
            });
            // ---------------------------------------
            // CLEANUP
            // ---------------------------------------
            return ({
                "AsciiPortrait.useEffect": ()=>{
                    disposed = true;
                    if (frameId) {
                        cancelAnimationFrame(frameId);
                    }
                    trigger.kill();
                    resizeObserver.disconnect();
                    image.removeEventListener("load", onImageLoad);
                    wrapper.removeEventListener("pointerenter", onPointerEnter);
                    wrapper.removeEventListener("pointerleave", onPointerLeave);
                    sourceCanvas.width = 0;
                    sourceCanvas.height = 0;
                    asciiCanvas.width = 0;
                    asciiCanvas.height = 0;
                    canvas.width = 0;
                    canvas.height = 0;
                }
            })["AsciiPortrait.useEffect"];
        }
    }["AsciiPortrait.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: wrapperRef,
        className: "ascii-portrait",
        role: "group",
        "aria-label": "Interactive ASCII portrait",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                ref: imageRef,
                className: "hero-portrait",
                src: "/images/bibek-kumar-sah.webp",
                alt: alt,
                fill: true,
                priority: priority,
                sizes: sizes
            }, void 0, false, {
                fileName: "[project]/src/components/AsciiPortrait.tsx",
                lineNumber: 830,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                ref: canvasRef,
                className: "ascii-portrait-canvas",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/components/AsciiPortrait.tsx",
                lineNumber: 840,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/AsciiPortrait.tsx",
        lineNumber: 824,
        columnNumber: 5
    }, this);
}
_s(AsciiPortrait, "EF28h87M6IF4FhwVHzCXfD49bsc=");
_c = AsciiPortrait;
var _c;
__turbopack_context__.k.register(_c, "AsciiPortrait");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_components_AsciiPortrait_tsx_1z8yfy4cn17z4._.js.map