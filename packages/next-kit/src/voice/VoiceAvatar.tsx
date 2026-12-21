import React, { useEffect, useRef } from "react";
import { Loader2, Mic, Volume2 } from "lucide-react";
import { cn } from "../utils/cn";
import type { VoiceState } from "./useVoiceEngine";

export interface VoiceAvatarProps {
  state: VoiceState;
  /** Normalized 0..1 audio level */
  level?: number;
  size?: number;
  onClick?: () => void;
  className?: string;
}

/**
 * Audio-reactive multi-strand orbital ribbon avatar inspired by NextDive voice visuals.
 */
export const VoiceAvatar: React.FC<VoiceAvatarProps> = ({
  state,
  level = 0,
  size = 188,
  onClick,
  className,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const levelRef = useRef(level);
  const stateRef = useRef(state);
  levelRef.current = level;
  stateRef.current = state;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    let rafId = 0;
    const render = (now: number) => {
      rafId = window.requestAnimationFrame(render);
      const t = now / 1000;
      const lvl = levelRef.current;
      const st = stateRef.current;

      ctx.clearRect(0, 0, size, size);
      const cx = size / 2;
      const cy = size / 2;
      const baseR = size * 0.31;

      // Ambient halo
      const halo = ctx.createRadialGradient(cx, cy, baseR * 0.4, cx, cy, size * 0.49);
      halo.addColorStop(0, st === "speaking" ? "rgba(34, 211, 238, 0.34)" : "rgba(139, 92, 246, 0.38)");
      halo.addColorStop(0.65, "rgba(139, 92, 246, 0.12)");
      halo.addColorStop(1, "rgba(27, 24, 44, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, size * 0.49, 0, Math.PI * 2);
      ctx.fill();

      // Multi-strand orbital audio ribbons
      const strands = 12;
      const speed = st === "thinking" ? 2.6 : st === "speaking" ? 2.0 : st === "listening" ? 1.5 : 0.65;
      const amp = st === "idle" ? 4 + lvl * 6 : 7 + lvl * 20;

      for (let s = 0; s < strands; s++) {
        const frac = s / (strands - 1);
        const phase = t * speed + s * 0.34;
        const lobes = st === "thinking" ? 5 : 4;
        const rOffset = (frac - 0.5) * 14;

        ctx.beginPath();
        const steps = 96;
        for (let i = 0; i <= steps; i++) {
          const theta = (i / steps) * Math.PI * 2;
          const wave =
            Math.sin(theta * lobes + phase) * amp * (0.55 + 0.45 * Math.sin(frac * Math.PI)) +
            Math.cos(theta * 3 - phase * 0.7) * (amp * 0.42);
          const r = baseR + 14 + rOffset + wave;
          const x = cx + Math.cos(theta) * r;
          const y = cy + Math.sin(theta) * r;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();

        const alpha = 0.16 + 0.46 * Math.sin(frac * Math.PI);
        ctx.strokeStyle =
          s % 2 === 0
            ? `rgba(56, 189, 248, ${alpha.toFixed(3)})`
            : `rgba(167, 139, 250, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.15;
        ctx.stroke();
      }

      // Inner luminous ring
      const ringGrad = ctx.createLinearGradient(cx - baseR, cy - baseR, cx + baseR, cy + baseR);
      ringGrad.addColorStop(0, "#38BDF8");
      ringGrad.addColorStop(0.5, "#8B5CF6");
      ringGrad.addColorStop(1, "#E879F9");
      ctx.beginPath();
      ctx.arc(cx, cy, baseR * (0.86 + lvl * 0.08), 0, Math.PI * 2);
      ctx.fillStyle = "rgba(21, 18, 38, 0.92)";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = ringGrad;
      ctx.stroke();
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, [size]);

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Voice AI Avatar (${state})`}
      className={cn("nk-voice-avatar", className)}
      style={{
        position: "relative",
        width: size,
        height: size,
        padding: 0,
        border: 0,
        background: "transparent",
        cursor: onClick ? "pointer" : "default",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <canvas ref={canvasRef} style={{ width: size, height: size, display: "block" }} />
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#E0E7FF",
          filter: "drop-shadow(0 0 10px rgba(56, 189, 248, 0.7))",
        }}
      >
        {state === "thinking" ? (
          <Loader2 size={Math.round(size * 0.19)} className="nk-spin" />
        ) : state === "speaking" ? (
          <Volume2 size={Math.round(size * 0.19)} />
        ) : (
          <Mic size={Math.round(size * 0.19)} />
        )}
      </span>
    </button>
  );
};
