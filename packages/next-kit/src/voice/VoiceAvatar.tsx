import React, { useEffect, useRef } from "react";
import { Loader2, Mic, Volume2 } from "lucide-react";
import { cn } from "../utils/cn";
import type { VoiceState } from "./useVoiceEngine";

export interface VoiceAvatarProps {
  state: VoiceState;
  /** Normalized 0..1 audio level */
  level?: number;
  size?: number;
  /** Optional static brand image override (omit to use live animated morphing orb) */
  logoSrc?: string;
  /** Visual style: live dual-layer glossy NextDive orb ("cloud") or minimal rings ("rings") */
  variant?: "cloud" | "rings";
  /** Center icon glyph ("pointer" matches NextDive logo arrow, or "mic") */
  glyph?: "mic" | "pointer";
  onClick?: () => void;
  className?: string;
}

/**
 * Live 60fps audio-reactive Voice AI Avatar.
 * In default `cloud` mode, renders a living, morphing dual-layer frosted ice-blue
 * 6-lobe glass orb faithful to the NextDive logo — strictly bounded so it never clips.
 */
export const VoiceAvatar: React.FC<VoiceAvatarProps> = ({
  state,
  level = 0,
  size = 160,
  logoSrc,
  variant = "cloud",
  glyph = "pointer",
  onClick,
  className,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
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

      const rootTheme =
        canvas.closest("[data-nk-theme]")?.getAttribute("data-nk-theme") ??
        document.documentElement.getAttribute("data-nk-theme") ??
        "dark";
      const isLight = rootTheme === "light";

      ctx.clearRect(0, 0, size, size);
      const cx = size / 2;
      const cy = size / 2;
      const maxSafeR = size * 0.45;

      // Optional static image mode only when caller explicitly passes logoSrc
      if (logoSrc) {
        const breathe = 1 + (st === "idle" ? Math.sin(t * 1.4) * 0.015 : lvl * 0.065);
        if (logoRef.current) {
          logoRef.current.style.transform = `scale(${breathe.toFixed(4)})`;
        }
        return;
      }

      if (variant === "cloud") {
        // Living, morphing dual-layer 6-lobe frosted glass orb faithful to NextDive logo.png
        const speed =
          st === "thinking" ? 1.7 : st === "speaking" ? 1.35 : st === "listening" ? 1.05 : 0.42;

        // Soft outer luminous bloom
        const glowR = Math.min(size * 0.49, size * (0.39 + lvl * 0.07));
        const glow = ctx.createRadialGradient(cx, cy, size * 0.12, cx, cy, glowR);
        glow.addColorStop(
          0,
          isLight
            ? `rgba(148, 178, 224, ${(0.28 + lvl * 0.18).toFixed(3)})`
            : `rgba(196, 218, 250, ${(0.26 + lvl * 0.22).toFixed(3)})`
        );
        glow.addColorStop(1, "rgba(180, 206, 244, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(cx, cy, glowR, 0, Math.PI * 2);
        ctx.fill();

        const traceLobes = (
          baseR: number,
          lobeDepth: number,
          phase: number,
          wobble: number
        ) => {
          ctx.beginPath();
          const steps = 144;
          for (let i = 0; i <= steps; i++) {
            const theta = (i / steps) * Math.PI * 2;
            const primary = Math.cos(theta * 6 + phase) * lobeDepth;
            const organic = Math.sin(theta * 3 - phase * 0.75) * wobble;
            const r = Math.min(maxSafeR, baseR + primary + organic);
            const x = cx + Math.cos(theta) * r;
            const y = cy + Math.sin(theta) * r;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.closePath();
        };

        const activeScale = 1 + lvl * 0.055;
        const backR = size * 0.345 * activeScale;
        const backLobe = size * (0.042 + lvl * 0.022);
        const backWobble = st === "idle" ? size * 0.004 : size * (0.008 + lvl * 0.016);

        // Layer 1: Back 6-lobe frosted ice-blue glass body (counter-rotating gently)
        traceLobes(backR, backLobe, -t * speed * 0.45 + Math.PI / 6, backWobble);
        const backGrad = ctx.createRadialGradient(
          cx - backR * 0.2,
          cy - backR * 0.25,
          backR * 0.15,
          cx,
          cy,
          backR + backLobe
        );
        backGrad.addColorStop(0, "rgba(218, 232, 252, 0.94)");
        backGrad.addColorStop(0.62, "rgba(164, 189, 224, 0.9)");
        backGrad.addColorStop(1, "rgba(136, 162, 204, 0.86)");
        ctx.fillStyle = backGrad;
        ctx.fill();

        ctx.save();
        ctx.shadowColor = isLight ? "rgba(120, 150, 196, 0.35)" : "rgba(225, 238, 255, 0.75)";
        ctx.shadowBlur = 8 + lvl * 6;
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = "rgba(255, 255, 255, 0.88)";
        ctx.stroke();
        ctx.restore();

        // Layer 2: Front 6-lobe luminous milky-white to ice-blue glass layer
        const frontR = size * 0.312 * activeScale;
        const frontLobe = size * (0.036 + lvl * 0.024);
        const frontWobble = st === "idle" ? size * 0.003 : size * (0.007 + lvl * 0.015);
        traceLobes(frontR, frontLobe, t * speed * 0.6, frontWobble);

        const frontGrad = ctx.createRadialGradient(
          cx - frontR * 0.14,
          cy - frontR * 0.18,
          frontR * 0.08,
          cx,
          cy,
          frontR + frontLobe
        );
        frontGrad.addColorStop(0, "rgba(252, 254, 255, 0.98)");
        frontGrad.addColorStop(0.48, "rgba(226, 238, 254, 0.95)");
        frontGrad.addColorStop(0.84, "rgba(182, 205, 238, 0.92)");
        frontGrad.addColorStop(1, "rgba(154, 180, 218, 0.9)");
        ctx.fillStyle = frontGrad;
        ctx.fill();

        // Crisp glossy specular rim highlight
        ctx.save();
        ctx.shadowColor = "rgba(255, 255, 255, 0.7)";
        ctx.shadowBlur = 5;
        ctx.lineWidth = 1.45;
        ctx.strokeStyle = "rgba(255, 255, 255, 0.92)";
        ctx.stroke();
        ctx.restore();

        return;
      }

      // Minimal monochrome concentric rings mode (strictly bounded)
      const coreR = size * 0.24;
      const baseWaveR = size * 0.32;
      const maxAmp = Math.max(4, maxSafeR - baseWaveR - 4);
      const amp = Math.min(maxAmp * 0.85, (st === "idle" ? 2 : 3.5) + lvl * maxAmp * 0.78);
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
  }, [size, logoSrc, variant]);

  const glyphColor = variant === "cloud" ? "#0d0d10" : "var(--nk-text-primary)";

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
      {logoSrc ? (
        <img
          ref={logoRef}
          src={logoSrc}
          alt=""
          aria-hidden="true"
          draggable={false}
          style={{
            position: "absolute",
            width: Math.round(size * 0.78),
            height: Math.round(size * 0.78),
            objectFit: "contain",
            pointerEvents: "none",
          }}
        />
      ) : (
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            color: glyphColor,
            transform: `scale(${(1 + Math.min(0.12, level * 0.1)).toFixed(3)})`,
            transition: "transform 110ms ease-out",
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
              <path d="M5.4 4.4c-1-.4-1.9.5-1.5 1.5l4.1 12.1c.4 1.1 1.9 1.2 2.4.2l2.6-4.7 4.9-1.9c1.1-.4 1.1-1.9.1-2.4L5.4 4.4z" />
            </svg>
          ) : (
            <Mic size={Math.round(size * 0.17)} />
          )}
        </span>
      )}
    </button>
  );
};
