import { useEffect, useRef } from "react";

const lines = ["10100110110010101", "00101101001101010", "11001000110101011", "01011100101010010"];

export function MatrixRain() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const surface = canvas.current;
    if (!surface) return;
    const context = surface.getContext("2d");
    if (!context) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let elapsed = 0;

    function paint() {
      if (!context) return;
      context.clearRect(0, 0, width, height);
      const spacing = width < 600 ? 13 : 19;
      const period = height + 360;
      const columns = Math.ceil(width / spacing);
      context.textAlign = "center";
      for (let column = 0; column < columns; column++) {
        const x = (column + .5) * spacing;
        const depth = ((column * 23) % 17) / 17;
        const strata = Math.abs(x / width - .67);
        const leadingY = ((column * 113 + 73 + elapsed * (17 + depth * 37)) % period) - 36;
        const length = 9 + (column * 7) % 16;
        const step = 11 + depth * 7;
        const line = lines[column % lines.length];
        context.font = `600 ${Math.round(9 + depth * 7)}px ui-monospace, monospace`;
        for (let digit = 0; digit < length; digit++) {
          const y = leadingY - digit * step;
          if (y < 0 || y > height + step) continue;
          const brightness = (1 - digit / length) ** 1.7 * (.22 + depth * .49) * (1 - strata * .6);
          context.globalAlpha = brightness;
          context.fillStyle = digit === 0 ? "#b0ffd1" : "#27fa7b";
          context.shadowColor = "#1fff62";
          context.shadowBlur = digit < 2 ? 11 : 0;
          context.fillText(line[(digit + column) % line.length], x, y);
        }
      }
      context.globalAlpha = 1;
    }

    function resize() {
      if (!surface || !context) return;
      width = surface.clientWidth;
      height = surface.clientHeight;
      const density = Math.min(window.devicePixelRatio || 1, 2);
      surface.width = Math.round(width * density);
      surface.height = Math.round(height * density);
      context.setTransform(density, 0, 0, density, 0, 0);
      paint();
    }

    function animate(now: number) {
      if (last && now - last < 33) {
        frame = requestAnimationFrame(animate);
        return;
      }
      elapsed += last ? Math.min((now - last) / 1000, .1) : 0;
      last = now;
      paint();
      frame = requestAnimationFrame(animate);
    }

    function syncMotion() {
      cancelAnimationFrame(frame);
      last = 0;
      if (motion.matches || document.hidden) paint();
      else frame = requestAnimationFrame(animate);
    }

    const observer = new ResizeObserver(resize);
    observer.observe(surface);
    motion.addEventListener("change", syncMotion);
    document.addEventListener("visibilitychange", syncMotion);
    resize();
    syncMotion();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      motion.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", syncMotion);
    };
  }, []);

  return <canvas className="concept-rain" ref={canvas} aria-hidden="true" />;
}
