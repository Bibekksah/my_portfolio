import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type PortraitPointer = { x: number; y: number };

const characterRamp = " .,:;irsXA253hMHGS#9B&@";
const sampleScale = 3;
const asciiBackground = "#050505";

type Glyph = { character: string; color: string; variation: number };
type GlyphGrid = {
  rows: (Glyph | null)[][];
  cellWidth: number;
  cellHeight: number;
};

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function easeProgress(value: number) {
  return value * value * (3 - 2 * value);
}

function approach(value: number, target: number, rate: number) {
  const next = value + (target - value) * rate;
  return Math.abs(next - target) < 0.005 ? target : next;
}

function drawCover(context: CanvasRenderingContext2D, image: HTMLImageElement, width: number, height: number) {
  const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
  const drawWidth = image.naturalWidth * scale;
  const drawHeight = image.naturalHeight * scale;
  context.drawImage(image, (width - drawWidth) / 2, (height - drawHeight) * 0.38, drawWidth, drawHeight);
}

function drawScatteredGrid(
  context: CanvasRenderingContext2D,
  { rows, cellWidth, cellHeight }: GlyphGrid,
  center: PortraitPointer,
  radius: number,
  strength: number,
) {
  const firstRow = Math.max(0, Math.floor((center.y - radius) / cellHeight));
  const lastRow = Math.min(rows.length - 1, Math.floor((center.y + radius) / cellHeight));
  const firstColumn = Math.max(0, Math.floor((center.x - radius) / cellWidth));

  context.fillStyle = asciiBackground;
  context.fillRect(0, 0, radius * 2, radius * 2);

  for (let row = firstRow; row <= lastRow; row += 1) {
    const glyphs = rows[row];
    const lastColumn = Math.min(glyphs.length - 1, Math.floor((center.x + radius) / cellWidth));
    const dy = (row + 0.5) * cellHeight - center.y;

    for (let column = firstColumn; column <= lastColumn; column += 1) {
      const glyph = glyphs[column];
      if (!glyph) continue;

      const dx = (column + 0.5) * cellWidth - center.x;
      const distance = Math.hypot(dx, dy) / radius;
      if (distance >= 1) continue;

      const scatter = radius * 0.72 * strength * (1 - distance) * (0.5 + glyph.variation);
      const direction = Math.atan2(dy, dx) + (glyph.variation - 0.5) * strength;
      const x = radius + dx + Math.cos(direction) * scatter;
      const y = radius + dy + Math.sin(direction) * scatter;

      context.fillStyle = glyph.color;
      context.fillText(glyph.character, x - cellWidth / 2, y - cellHeight / 2);
    }
  }
}

export function animateAsciiPortrait(wrapper: HTMLDivElement, image: HTMLImageElement, canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d");
  const sample = document.createElement("canvas");
  const sampleContext = sample.getContext("2d", { willReadFrequently: true });
  const ascii = document.createElement("canvas");
  const asciiContext = ascii.getContext("2d");
  const spot = document.createElement("canvas");
  const spotContext = spot.getContext("2d");
  if (!context || !sampleContext || !asciiContext || !spotContext) return;

  gsap.registerPlugin(ScrollTrigger);

  let frameId = 0;
  let disposed = false;
  let grid: GlyphGrid | undefined;
  let spotMask: CanvasGradient;
  let preparedSource = "";
  let pointer: PortraitPointer | undefined;
  let hoverTarget = 0;
  let hoverProgress = 0;
  let scatterProgress = 0;
  let lastPointerMove = -Infinity;
  let scrollTarget = 0;
  let scrollProgress = 0;

  const scheduleRender = () => {
    if (!frameId && !disposed) frameId = requestAnimationFrame(render);
  };

  const render = (time: number) => {
    frameId = 0;
    if (!grid || disposed) return;

    hoverProgress = approach(hoverProgress, hoverTarget, 0.24);
    scrollProgress = approach(scrollProgress, scrollTarget, 0.18);
    const scrollOpacity = easeProgress(scrollProgress);
    const scatterTarget = hoverTarget > 0 && time - lastPointerMove < 110 ? 1 : 0;
    scatterProgress = approach(scatterProgress, scatterTarget, scatterTarget ? 0.34 : 0.12);

    context.clearRect(0, 0, canvas.width, canvas.height);

    if (scrollOpacity > 0) {
      context.globalAlpha = scrollOpacity;
      context.drawImage(ascii, 0, 0);
    }

    if (pointer && hoverProgress > 0) {
      const bounds = wrapper.getBoundingClientRect();
      const x = Math.round((pointer.x - bounds.left) * canvas.width / bounds.width);
      const y = Math.round((pointer.y - bounds.top) * canvas.height / bounds.height);
      const radius = spot.width / 2;
      const left = x - radius;
      const top = y - radius;

      drawScatteredGrid(spotContext, grid, { x, y }, radius, scatterProgress);
      spotContext.globalCompositeOperation = "destination-in";
      spotContext.fillStyle = spotMask;
      spotContext.fillRect(0, 0, spot.width, spot.height);
      spotContext.globalCompositeOperation = "source-over";

      context.globalAlpha = easeProgress(hoverProgress);
      context.drawImage(spot, left, top);
    }

    context.globalAlpha = 1;
    if (hoverProgress !== hoverTarget || scrollProgress !== scrollTarget || scatterProgress > 0) {
      scheduleRender();
    }
  };

  const preparePortrait = async () => {
    if (!image.complete || !image.naturalWidth) return;

    try {
      await image.decode();
    } catch {
      return;
    }

    if (disposed) return;
    const { width, height } = wrapper.getBoundingClientRect();
    if (!width || !height) return;

    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    const canvasWidth = Math.max(1, Math.round(width * pixelRatio));
    const canvasHeight = Math.max(1, Math.round(height * pixelRatio));
    if (grid && canvas.width === canvasWidth && canvas.height === canvasHeight && preparedSource === image.currentSrc) return;

    canvas.width = ascii.width = canvasWidth;
    canvas.height = ascii.height = canvasHeight;
    sample.width = Math.ceil(canvasWidth / sampleScale);
    sample.height = Math.ceil(canvasHeight / sampleScale);
    drawCover(sampleContext, image, sample.width, sample.height);

    const pixels = sampleContext.getImageData(0, 0, sample.width, sample.height).data;
    const cellWidth = (width < 480 ? 4.2 : 5.8) * pixelRatio;
    const cellHeight = (width < 480 ? 6.4 : 8.5) * pixelRatio;
    const monoFont = getComputedStyle(wrapper).getPropertyValue("--font-mono").trim() || "monospace";

    const font = `${cellHeight}px ${monoFont}, monospace`;
    const rows: GlyphGrid["rows"] = [];
    asciiContext.fillStyle = asciiBackground;
    asciiContext.fillRect(0, 0, canvasWidth, canvasHeight);
    asciiContext.font = font;
    asciiContext.textBaseline = "top";

    for (let row = 0; row * cellHeight < canvasHeight; row += 1) {
      const y = row * cellHeight;
      const sampleY = Math.min(sample.height - 1, Math.floor((y + cellHeight / 2) / sampleScale));
      const glyphs: (Glyph | null)[] = [];

      for (let column = 0; column * cellWidth < canvasWidth; column += 1) {
        const x = column * cellWidth;
        const sampleX = Math.min(sample.width - 1, Math.floor((x + cellWidth / 2) / sampleScale));
        const index = (sampleY * sample.width + sampleX) * 4;
        const luminance = pixels[index] * 0.2126 + pixels[index + 1] * 0.7152 + pixels[index + 2] * 0.0722;
        const brightness = clamp((luminance - 128) * 1.2 + 128, 0, 255);
        const character = characterRamp[Math.round(brightness / 255 * (characterRamp.length - 1))];
        if (brightness < 12 || character === " ") {
          glyphs.push(null);
          continue;
        }

        const color = brightness > 205 ? "#f5f5f5" : brightness > 125 ? "#c5c2bb" : "#858a91";
        // Vary the scatter by cell so each glyph keeps the same trajectory between frames.
        const variation = ((row * 37 + column * 97 + row * column * 11) % 101) / 100;
        glyphs.push({ character, color, variation });
        asciiContext.fillStyle = color;
        asciiContext.fillText(character, x, y);
      }

      rows.push(glyphs);
    }

    const radius = Math.round(clamp(Math.min(width, height) * 0.21, 24, 84) * pixelRatio);
    spot.width = spot.height = radius * 2;
    spotContext.font = font;
    spotContext.textBaseline = "top";
    spotMask = spotContext.createRadialGradient(radius, radius, radius * 0.65, radius, radius, radius);
    spotMask.addColorStop(0, "#fff");
    spotMask.addColorStop(1, "rgb(255 255 255 / 0)");

    if (!grid && hoverTarget > 0) lastPointerMove = performance.now();
    grid = { rows, cellWidth, cellHeight };
    preparedSource = image.currentSrc;
    scheduleRender();
  };

  const updateScroll = ({ progress }: ScrollTrigger) => {
    scrollTarget = progress;
    scheduleRender();
  };

  const trigger = ScrollTrigger.create({
    trigger: wrapper.closest(".hero") ?? wrapper,
    start: "top top-=12",
    end: () => `+=${clamp(wrapper.clientHeight * 0.36, 72, 220)}`,
    onUpdate: updateScroll,
    onRefresh: updateScroll,
  });

  const onImageChange = () => { void preparePortrait(); };
  const resizeObserver = new ResizeObserver(onImageChange);
  resizeObserver.observe(wrapper);
  image.addEventListener("load", onImageChange);
  onImageChange();

  return {
    setPointer(position: PortraitPointer | undefined) {
      if (position) {
        if (!hoverTarget || position.x !== pointer?.x || position.y !== pointer?.y) {
          lastPointerMove = performance.now();
        }
        pointer = position;
      }
      hoverTarget = position ? 1 : 0;
      scheduleRender();
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frameId);
      trigger.kill();
      resizeObserver.disconnect();
      image.removeEventListener("load", onImageChange);
      for (const buffer of [sample, ascii, spot]) buffer.width = buffer.height = 0;
      context.clearRect(0, 0, canvas.width, canvas.height);
    },
  };
}
