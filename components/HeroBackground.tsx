"use client";
import { useEffect, useRef } from "react";
import Galaxy from "@/components/Galaxy";
import { useWebGPU } from "@/components/useWebGPU";

type Star = { x: number; y: number; z: number; layer: number; tw: number; ox: number; oy: number };

function StarField() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!, host = c.parentElement!, ctx = c.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const LAYERS = 4, REPEL = 140;
    let w = 0, h = 0, raf = 0, last = performance.now(), t = 0, mx = -9999, my = -9999, boost = 0;
    let stars: Star[] = [];
    const make = (z = Math.random()): Star => ({ x: (Math.random() - 0.5) * 2, y: (Math.random() - 0.5) * 2, z: Math.max(z, 0.08), layer: Math.floor(Math.random() * LAYERS), tw: Math.random() * 6.28, ox: 0, oy: 0 });
    const resize = () => {
      const r = host.getBoundingClientRect(), d = window.devicePixelRatio || 1;
      w = r.width; h = r.height; c.width = w * d; c.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0);
      stars = Array.from({ length: Math.min(420, Math.round((w * h) / 5500)) }, () => make());
    };
    const proj = (s: Star, z: number) => ({ x: w / 2 + (s.x / z) * w * 0.3, y: h / 2 + (s.y / z) * h * 0.3 });
    const frame = (now: number) => {
      const dt = Math.min(now - last, 50); last = now; t += dt / 1000;
      boost -= (boost * dt) / 500; if (boost < 0.01) boost = 0;
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        if (!reduce) s.z -= (0.05 + s.layer * 0.04) * (1 + boost) * (dt / 1000);
        let p = proj(s, s.z);
        if (s.z < 0.08 || p.x < -50 || p.x > w + 50 || p.y < -50 || p.y > h + 50) { Object.assign(s, make(1)); p = proj(s, s.z); }
        const dx = p.x - mx, dy = p.y - my, dist = Math.hypot(dx, dy);
        const tx = dist < REPEL && dist > 0 ? (dx / dist) * (1 - dist / REPEL) * 60 : 0;
        const ty = dist < REPEL && dist > 0 ? (dy / dist) * (1 - dist / REPEL) * 60 : 0;
        s.ox += (tx - s.ox) * 0.1; s.oy += (ty - s.oy) * 0.1;
        const x = p.x + s.ox, y = p.y + s.oy;
        const prev = proj(s, s.z * (1 + 0.05 * (1 + boost * 4)));
        const near = 1 - s.z, alpha = Math.min(1, near * 1.4) * (0.7 + 0.3 * Math.sin(t * 3 + s.tw));
        ctx.strokeStyle = `rgba(${s.layer % 2 ? "186,230,253" : "165,180,252"},${alpha})`;
        ctx.lineWidth = 0.5 + near * 1.8 + s.layer * 0.15; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(prev.x + s.ox, prev.y + s.oy); ctx.lineTo(x, y); ctx.stroke();
      }
      if (!reduce) raf = requestAnimationFrame(frame);
    };
    const pos = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      mx = inside ? e.clientX - r.left : -9999; my = inside ? e.clientY - r.top : -9999;
      return inside;
    };
    const down = (e: PointerEvent) => { if (pos(e)) boost = 6; };
    resize(); raf = requestAnimationFrame(frame);
    const ro = new ResizeObserver(resize); ro.observe(host);
    window.addEventListener("pointermove", pos); window.addEventListener("pointerdown", down);
    return () => {
      cancelAnimationFrame(raf); ro.disconnect();
      window.removeEventListener("pointermove", pos); window.removeEventListener("pointerdown", down);
    };
  }, []);
  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden />;
}

export default function HeroBackground() {
  const gpu = useWebGPU();
  if (gpu === null) return <div className="absolute inset-0" />;
  if (gpu) {
    return (
      <div className="absolute inset-0">
        <Galaxy density={1} glowIntensity={0.3} flareIntensity={1} starSpeed={0.5} mouseRepulsion clickWarp starColors={[]} hueShift={140}
          saturation={0} starSize={1} twinkleIntensity={0.3} speed={1} rotationSpeed={0.1} layers={4} direction="forward" repulsionStrength={2}
          mouseInteraction intro lightMode={false} />
      </div>
    );
  }
  return <div className="absolute inset-0 overflow-hidden"><StarField /></div>;
}