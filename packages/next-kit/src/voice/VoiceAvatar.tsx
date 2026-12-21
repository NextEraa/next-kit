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
 * Soft, damped orbital voice orb — strictly bounded inside its canvas so it
 * never clips or scatters even at peak microphone volume.
 */
export const VoiceAvatar: React.FC<VoiceAvatarProps> = ({
  state,
  level = 0,
  size = 188,
  onClick,
  className,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const targetLevelRef = useRef(level);
  const smoothLevelRef = useRef(0);
  const stateRef = useRef(state);
  targetLevelRef.current = Math.max(0, Math.min(1, level));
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

      // Smooth exponential damping prevents jarring jumps / scattering when speaking
      const target = targetLevelRef.current;
      const rate = target > smoothLevelRef.current ? 0.16 : 0.08;
      smoothLevelRef.current += (target - smoothLevelRef.current) * rate;
      const lvl = smoothLevelRef.current;
      const st = stateRef.current;

      ctx.clearRect(0, 0, size, size);
      const cx = size / 2;
      const cy = size / 2;

      // Strict safe geometry budget: outer stroke NEVER exceeds maxSafeR (45% of size)
      const maxSafeR = size * 0.45;
      const coreR = size * 0.235;
      const baseWaveR = size * 0.315;
      const maxAllowedWaveAmp = Math.max(4, maxSafeR - baseWaveR - 5);

      // Soft ambient lavender bloom
      const haloR = Math.min(size * 0.48, baseWaveR + 14 + lvl * 12);
      const halo = ctx.createRadialGradient(cx, cy, coreR * 0.3, cx, cy, haloR);
      halo.addColorStop(0, `rgba(139, 92, 246, ${(0.22 + lvl * 0.14).toFixed(3)})`);
      halo.addColorStop(0.55, `rgba(139, 92, 246, ${(0.08 + lvl * 0.05).toFixed(3)})`);
      halo.addColorStop(1, "rgba(27, 24, 44, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, haloR, 0, Math.PI * 2);
      ctx.fill();

      // Delicate, soft tonal violet orbital waves (bounded & silk-smooth)
      const strands = 7;
      const speed =
        st === "thinking" ? 1.55 : st === "speaking" ? 1.35 : st === "listening" ? 1.05 : 0.45;
      const rawAmp =
        st === "idle"
          ? 2.2 + lvl * 3.5
          : 3.5 + lvl * (maxAllowedWaveAmp * 0.82);
      const amp = Math.min(maxAllowedWaveAmp * 0.85, rawAmp);

      for (let s = 0; s < strands; s++) {
        const frac = s / (strands - 1);
        const phase = t * speed + s * 0.48;
        const rSpread = (frac - 0.5) * 8;

        ctx.beginPath();
        const steps = 96;
        for (let i = 0; i <= steps; i++) {
          const theta = (i / steps) * Math.PI * 2;
          const wave =
            Math.sin(theta * 3 + phase) * amp * 0.65 +
            Math.cos(theta * 2 - phase * 0.65) * amp * 0.35;
          // Hard safety clamp so ribbons remain gracefully inside bounds
          const r = Math.min(maxSafeR, Math.max(coreR + 4, baseWaveR + rSpread + wave));
          const x = cx + Math.cos(theta) * r;
          const y = cy + Math.sin(theta) * r;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();

        const alpha = (0.14 + 0.34 * Math.sin(frac * Math.PI)) * (0.75 + lvl * 0.35);
        ctx.strokeStyle =
          s % 2 === 0
            ? `rgba(196, 181, 253, ${Math.min(0.58, alpha).toFixed(3)})`
            : `rgba(139, 92, 246, ${Math.min(0.65, alpha + 0.08).toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }

      // Soft matte core disc
      const breatheR = coreR * (1 + lvl * 0.05);
      const coreGrad = ctx.createRadialGradient(
        cx - breatheR * 0.25,
        cy - breatheR * 0.25,
        2,
        cx,
        cy,
        breatheR
      );
      coreGrad.addColorStop(0, "#2b2547");
      coreGrad.addColorStop(1, "#19152b");

      ctx.beginPath();
      ctx.arc(cx, cy, breatheR, 0, Math.PI * 2);
      ctx.fillStyle = coreGrad;
      ctx.fill();

      const ringGrad = ctx.createLinearGradient(
        cx - breatheR,
        cy - breatheR,
        cx + breatheR,
        cy + breatheR
      );
      ringGrad.addColorStop(0, "rgba(196, 181, 253, 0.55)");
      ringGrad.addColorStop(0.5, "rgba(139, 92, 246, 0.85)");
      ringGrad.addColorStop(1, "rgba(167, 139, 250, 0.45)");
      ctx.lineWidth = 1.6;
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
        borderRadius: "9999px",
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
          color: "#E9E5FF",
        }}
      >
        {state === "thinking" ? (
          <Loader2 size={Math.round(size * 0.16)} className="nk-spin" />
        ) : state === "speaking" ? (
          <Volume2 size={Math.round(size * 0.16)} />
        ) : (
          <Mic size={Math.round(size * 0.16)} />
        )}
      </span>
    </button>
  );
};
