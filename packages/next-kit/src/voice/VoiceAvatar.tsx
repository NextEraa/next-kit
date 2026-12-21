import React, { useEffect, useRef } from "react";
import { Loader2, Mic, Volume2 } from "lucide-react";
import { cn } from "../utils/cn";
import type { VoiceState } from "./useVoiceEngine";

export interface VoiceAvatarProps {
  state: VoiceState;
  /** Normalized 0..1 audio level */
  level?: number;
  size?: number;
  /** Visual style: soft floating cloud blob (desktop) or minimal concentric rings */
  variant?: "cloud" | "rings";
  /** Center icon glyph: microphone or Skydive-style directional pointer */
  glyph?: "mic" | "pointer";
  onClick?: () => void;
  className?: string;
}

/**
 * Soft, monochrome Light/Dark-aware Voice AI Avatar.
 * Strictly bounded inside its canvas with damped smoothing so it never clips or scatters.
 */
export const VoiceAvatar: React.FC<VoiceAvatarProps> = ({
  state,
  level = 0,
  size = 160,
  variant = "cloud",
  glyph = "mic",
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

      const target = targetLevelRef.current;
      const rate = target > smoothLevelRef.current ? 0.16 : 0.08;
      smoothLevelRef.current += (target - smoothLevelRef.current) * rate;
      const lvl = smoothLevelRef.current;
      const st = stateRef.current;

      // Detect active light/dark theme dynamically from DOM
      const rootTheme =
        canvas.closest("[data-nk-theme]")?.getAttribute("data-nk-theme") ??
        document.documentElement.getAttribute("data-nk-theme") ??
        "dark";
      const isLight = rootTheme === "light";

      ctx.clearRect(0, 0, size, size);
      const cx = size / 2;
      const cy = size / 2;
      const maxSafeR = size * 0.44;

      if (variant === "cloud") {
        // Soft frosted scalloped cloud-orb (inspired by modern desktop assistants)
        const baseR = size * 0.31;
        const speed = st === "thinking" ? 1.5 : st === "speaking" ? 1.25 : st === "listening" ? 1.0 : 0.42;
        const lobeAmp = Math.min(maxSafeR - baseR - 2, (st === "idle" ? 3.5 : 5.5) + lvl * (size * 0.055));

        const drawScallop = (radiusOffset: number, phaseOffset: number, lobes: number) => {
          ctx.beginPath();
          const steps = 120;
          for (let i = 0; i <= steps; i++) {
            const theta = (i / steps) * Math.PI * 2;
            const wave =
              Math.sin(theta * lobes + t * speed + phaseOffset) * lobeAmp * 0.72 +
              Math.cos(theta * (lobes - 2) - t * speed * 0.6 + phaseOffset) * lobeAmp * 0.28;
            const r = Math.min(maxSafeR, baseR + radiusOffset + wave);
            const x = cx + Math.cos(theta) * r;
            const y = cy + Math.sin(theta) * r;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.closePath();
        };

        // Outer soft frosted mist cloud
        drawScallop(4 + lvl * 4, 0, 7);
        const outerGrad = ctx.createRadialGradient(
          cx - baseR * 0.3,
          cy - baseR * 0.35,
          baseR * 0.1,
          cx,
          cy,
          maxSafeR
        );
        if (isLight) {
          outerGrad.addColorStop(0, "rgba(235, 241, 250, 0.96)");
          outerGrad.addColorStop(0.6, "rgba(176, 196, 224, 0.85)");
          outerGrad.addColorStop(1, "rgba(130, 152, 188, 0.55)");
        } else {
          outerGrad.addColorStop(0, "rgba(255, 255, 255, 0.28)");
          outerGrad.addColorStop(0.55, "rgba(186, 198, 218, 0.18)");
          outerGrad.addColorStop(1, "rgba(120, 132, 154, 0.08)");
        }
        ctx.fillStyle = outerGrad;
        ctx.fill();

        // Second gentle counter-rotating cloud layer for depth
        drawScallop(0, 1.4, 6);
        const innerGrad = ctx.createRadialGradient(
          cx - baseR * 0.2,
          cy - baseR * 0.2,
          2,
          cx,
          cy,
          baseR + 6
        );
        if (isLight) {
          innerGrad.addColorStop(0, "rgba(255, 255, 255, 0.92)");
          innerGrad.addColorStop(0.65, "rgba(203, 216, 236, 0.88)");
          innerGrad.addColorStop(1, "rgba(154, 174, 206, 0.72)");
        } else {
          innerGrad.addColorStop(0, "rgba(244, 244, 248, 0.26)");
          innerGrad.addColorStop(0.65, "rgba(190, 200, 220, 0.16)");
          innerGrad.addColorStop(1, "rgba(42, 42, 50, 0.55)");
        }
        ctx.fillStyle = innerGrad;
        ctx.fill();
        ctx.lineWidth = 1.25;
        ctx.strokeStyle = isLight ? "rgba(255, 255, 255, 0.75)" : "rgba(255, 255, 255, 0.22)";
        ctx.stroke();
        return;
      }

      // Minimal concentric soft rings mode (also strictly bounded!)
      const coreR = size * 0.23;
      const baseWaveR = size * 0.31;
      const maxAmp = Math.max(4, maxSafeR - baseWaveR - 4);
      const amp = Math.min(maxAmp * 0.85, (st === "idle" ? 2 : 3.5) + lvl * maxAmp * 0.8);
      const speed = st === "thinking" ? 1.5 : st === "speaking" ? 1.25 : 0.95;

      for (let s = 0; s < 5; s++) {
        const frac = s / 4;
        ctx.beginPath();
        for (let i = 0; i <= 96; i++) {
          const theta = (i / 96) * Math.PI * 2;
          const wave = Math.sin(theta * 3 + t * speed + s * 0.6) * amp;
          const r = Math.min(maxSafeR, Math.max(coreR + 3, baseWaveR + (frac - 0.5) * 6 + wave));
          const x = cx + Math.cos(theta) * r;
          const y = cy + Math.sin(theta) * r;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        const alpha = (0.14 + 0.26 * Math.sin(frac * Math.PI)) * (0.75 + lvl * 0.35);
        ctx.strokeStyle = isLight
          ? `rgba(24, 24, 27, ${alpha.toFixed(3)})`
          : `rgba(244, 244, 245, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(cx, cy, coreR * (1 + lvl * 0.05), 0, Math.PI * 2);
      ctx.fillStyle = isLight ? "#ffffff" : "#1c1c21";
      ctx.fill();
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = isLight ? "rgba(24, 24, 27, 0.16)" : "rgba(255, 255, 255, 0.24)";
      ctx.stroke();
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, [size, variant]);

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
          color: "var(--nk-text-primary)",
        }}
      >
        {state === "thinking" ? (
          <Loader2 size={Math.round(size * 0.17)} className="nk-spin" />
        ) : state === "speaking" ? (
          <Volume2 size={Math.round(size * 0.17)} />
        ) : glyph === "pointer" ? (
          <svg
            width={Math.round(size * 0.22)}
            height={Math.round(size * 0.22)}
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M5.2 4.6c-.9-.4-1.8.4-1.5 1.3l3.6 12.1c.3 1 1.7 1.1 2.2.2l2.9-4.7 5.2-1.8c1-.3 1.1-1.7.2-2.1L5.2 4.6z" />
          </svg>
        ) : (
          <Mic size={Math.round(size * 0.17)} />
        )}
      </span>
    </button>
  );
};
